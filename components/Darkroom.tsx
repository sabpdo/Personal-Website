"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { featured, stripPhotos, type Project } from "@/lib/content";
import { Arrow } from "@/components/Drawings";

type View = "room" | "prints" | "projects" | "enlarger";
const VIEWS: Record<View, { pos: [number, number, number]; tgt: [number, number, number]; label: string }> = {
  room: { pos: [0, 2.1, 7.6], tgt: [0, 1.55, 0], label: "Room" },
  prints: { pos: [-2.1, 2.45, 0.7], tgt: [-2.15, 2.65, -2.05], label: "Prints" },
  projects: { pos: [2.0, 2.1, 0.9], tgt: [2.0, 2.05, -2.3], label: "Projects" },
  enlarger: { pos: [-1.85, 1.8, 2.0], tgt: [-3.45, 1.35, -0.15], label: "Enlarger" },
};

function paperTexture(title: string, sub: string, dark = false, landscape = false) {
  const c = document.createElement("canvas"); c.width = landscape ? 640 : 512; c.height = landscape ? 512 : 640;
  const x = c.getContext("2d")!;
  x.fillStyle = dark ? "#1d2420" : "#f3ead9"; x.fillRect(0, 0, c.width, c.height);
  x.strokeStyle = dark ? "#c8b48a" : "#31513f"; x.lineWidth = 3; x.strokeRect(28, 28, c.width - 56, c.height - 56);
  x.strokeStyle = dark ? "rgba(200,180,138,.55)" : "rgba(49,81,63,.5)"; x.lineWidth = 2;
  x.beginPath(); x.arc(c.width / 2, landscape ? 165 : 220, 72, 0, Math.PI * 2); x.stroke();
  x.beginPath(); x.moveTo(c.width / 2 - 136, landscape ? 265 : 330); x.lineTo(c.width / 2 + 136, landscape ? 265 : 330); x.stroke();
  x.beginPath(); x.moveTo(c.width / 2 - 96, landscape ? 290 : 358); x.lineTo(c.width / 2 + 96, landscape ? 290 : 358); x.stroke();
  x.fillStyle = dark ? "#f3ead9" : "#1d2b22"; x.textAlign = "center";
  x.font = "500 44px Georgia, serif";
  const words = title.split(" "); const lines: string[] = []; let line = "";
  for (const w of words) { if ((line + " " + w).trim().length > 16) { lines.push(line.trim()); line = w; } else line += " " + w; }
  if (line.trim()) lines.push(line.trim());
  lines.slice(0, 3).forEach((l, i) => x.fillText(l, c.width / 2, (landscape ? 355 : 445) + i * 50));
  x.font = "600 19px Arial"; x.fillStyle = dark ? "#c8b48a" : "#7a6a4f";
  x.fillText(sub.toUpperCase(), c.width / 2, (landscape ? 355 : 445) + lines.length * 50 + 12);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

function signTexture(text: string) {
  const c = document.createElement("canvas"); c.width = 640; c.height = 160;
  const x = c.getContext("2d")!;
  x.fillStyle = "#f3ead9"; x.fillRect(0, 0, c.width, c.height);
  x.strokeStyle = "#31513f"; x.lineWidth = 4; x.strokeRect(14, 14, c.width - 28, c.height - 28);
  x.fillStyle = "#1d2b22"; x.textAlign = "center"; x.textBaseline = "middle";
  x.font = "500 64px Georgia, serif";
  x.fillText(text, c.width / 2, c.height / 2 + 2);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export default function Darkroom({ onResume }: { onResume: () => void }) {
  const onResumeRef = useRef(onResume);
  onResumeRef.current = onResume;
  const mountRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<View>("room");
  const audioRef = useRef<{ ctx: AudioContext; gain: GainNode } | null>(null);
  const [view, setView] = useState<View>("room");
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState<Project | null>(null);
  const [sound, setSound] = useState(false);

  useEffect(() => { viewRef.current = view; }, [view]);

  useEffect(() => {
    const mount = mountRef.current; if (!mount) return;
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 700 ? 1.25 : 1.6));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%;touch-action:none;cursor:grab";

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x14100d);
    scene.fog = new THREE.Fog(0x14100d, 9, 18);
    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 60);
    camera.position.set(...VIEWS.room.pos);

    const mat = (color: number, rough = 0.9, metal = 0) =>
      new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
    const box = (w: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0) => {
      const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
      o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; scene.add(o); return o;
    };

    // Room shell
    const wall = mat(0x2a211a), wallSide = mat(0x241b15), floorM = mat(0x1c1510, 0.95);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(11, 9), floorM);
    floor.rotation.x = -Math.PI / 2; floor.position.z = 1; floor.receiveShadow = true; scene.add(floor);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(11, 4.6), wall);
    back.position.set(0, 2.3, -2.4); back.receiveShadow = true; scene.add(back);
    for (const s of [-1, 1]) {
      const side = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.6), wallSide);
      side.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2;
      side.position.set(s * 5.2, 2.3, 1); side.receiveShadow = true; scene.add(side);
    }
    // floor boards
    for (let i = -5; i <= 5; i++) box(0.035, 0.012, 8.6, mat(0x0f0b08), i * 0.95, 0.006, 1);

    // Light: warm key + red safelight
    scene.add(new THREE.AmbientLight(0xffe2bd, 0.35));
    const key = new THREE.PointLight(0xffd9a3, 55, 14, 1.9);
    key.position.set(0.5, 3.9, 2.6); key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024); scene.add(key);
    const safe = new THREE.PointLight(0xff2a18, 20, 8, 1.8);
    safe.position.set(-4.4, 3.5, 0.6); scene.add(safe);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 20, 16),
      new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff2010, emissiveIntensity: 3.2 }));
    bulb.position.copy(safe.position); scene.add(bulb);
    box(0.03, 0.75, 0.03, mat(0x0d0d0d), -4.4, 3.95, 0.6);
    const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.3, 28, 1, true), mat(0x1d2b22, 0.6, 0.25));
    lampShade.position.set(0.5, 4.02, 2.6); scene.add(lampShade);

    const hotspots: THREE.Object3D[] = [];
    const tag = (o: THREE.Object3D, data: Record<string, unknown>) => { o.userData = { ...o.userData, ...data }; hotspots.push(o); };

    // Drying line with real photo prints (left/center back wall)
    const sway: THREE.Object3D[] = [];
    const lineMat = mat(0x8a7a5f, 0.6, 0.4);
    const line = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 4.5, 6), lineMat);
    line.rotation.z = Math.PI / 2; line.position.set(-2.15, 3.28, -2.05); scene.add(line);
    const loader = new THREE.TextureLoader(); loader.setCrossOrigin("anonymous");
    stripPhotos.slice(0, 6).forEach((p, i) => {
      const g = new THREE.Group();
      const x = -4.05 + i * 0.76; g.position.set(x, 3.28, -2.05);
      const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.78),
        new THREE.MeshStandardMaterial({ map: paperTexture(p.caption, p.location), roughness: 0.92, side: THREE.DoubleSide }));
      paper.position.y = -0.43; paper.castShadow = true; g.add(paper);
      loader.load(p.src.replace("w_1200,h_1200", "w_600,h_600").replace(",enc_avif,quality_auto", ""), (t) => {
        t.colorSpace = THREE.SRGBColorSpace;
        (paper.material as THREE.MeshStandardMaterial).map = t;
        (paper.material as THREE.MeshStandardMaterial).needsUpdate = true;
      }, undefined, () => { /* paper caption stays */ });
      for (const dx of [-0.22, 0.22]) {
        const pin = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.1, 0.035), mat(0xb08d57, 0.7));
        pin.position.set(dx, -0.03, 0); g.add(pin);
      }
      g.rotation.y = (i % 2 ? -1 : 1) * 0.05;
      scene.add(g); sway.push(g); tag(paper, { href: p.href, label: p.caption });
    });

    // Project prints on right wall
    featured.forEach((p, i) => {
      const x = 1.15 + (i % 2) * 1.75, y = i < 2 ? 2.72 : 1.42;
      const card = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 1.12),
        new THREE.MeshStandardMaterial({ map: paperTexture(p.name, p.tags.slice(0, 2).join(" · "), i % 2 === 1, true), roughness: 0.88 }));
      card.position.set(x, y, -2.32); card.castShadow = true; scene.add(card);
      const frame = box(1.5, 1.2, 0.035, mat(0x120d09, 0.55), x, y, -2.37);
      frame.castShadow = false;
      tag(card, { project: p, label: p.name });
    });

    // In-scene signs
    const photosSign = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.325),
      new THREE.MeshStandardMaterial({ map: signTexture("Photos"), roughness: 0.9 }));
    photosSign.position.set(-2.15, 2.02, -2.32); scene.add(photosSign);
    tag(photosSign, { href: "https://sabrina-photography.vercel.app", label: "Photos" });
    const projectsSign = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.325),
      new THREE.MeshStandardMaterial({ map: signTexture("Projects"), roughness: 0.9 }));
    projectsSign.position.set(2.02, 3.66, -2.32); scene.add(projectsSign);
    tag(projectsSign, { view: "projects", label: "Projects" });

    // Enlarger bench (left)
    const wood = mat(0x4a3421, 0.85), darkMetal = mat(0x1a1a1c, 0.45, 0.65);
    box(2.1, 0.09, 1.05, wood, -3.25, 0.92, -0.15);
    for (const [dx, dz] of [[-0.95, -0.42], [0.95, -0.42], [-0.95, 0.42], [0.95, 0.42]])
      box(0.08, 0.9, 0.08, darkMetal, -3.25 + dx, 0.45, -0.15 + dz);
    box(0.72, 0.05, 0.85, darkMetal, -3.55, 0.99, -0.15); // baseboard
    const easel = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.66),
      new THREE.MeshStandardMaterial({ color: 0xfff3d6, emissive: 0xffdf9e, emissiveIntensity: 0.85, roughness: 0.9 }));
    easel.rotation.x = -Math.PI / 2; easel.position.set(-3.55, 1.025, -0.15); scene.add(easel);
    box(0.07, 1.35, 0.07, darkMetal, -3.88, 1.68, -0.15); // column
    box(0.5, 0.34, 0.55, darkMetal, -3.62, 2.18, -0.15); // head
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.1, 0.22, 20), mat(0x2c2c30, 0.35, 0.7));
    lens.position.set(-3.55, 1.9, -0.15); scene.add(lens);
    const beam = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.82, 24, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xffe9bb, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide }));
    beam.position.set(-3.55, 1.45, -0.15); scene.add(beam);
    tag(easel, { href: "https://sabrina-photography.vercel.app", label: "Photos" });
    // trays
    [-2.75, -2.35].forEach((x, i) => {
      box(0.34, 0.055, 0.46, mat(i ? 0x3a3f42 : 0x59331f, 0.6), x, 0.995, -0.15);
      const liquid = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.42),
        new THREE.MeshStandardMaterial({ color: i ? 0x20262a : 0x2a160c, roughness: 0.15, metalness: 0.1 }));
      liquid.rotation.x = -Math.PI / 2; liquid.position.set(x, 1.025, -0.15); scene.add(liquid);
    });

    // Light table with resume (center-right foreground)
    box(1.9, 0.09, 1.05, wood, 1.65, 0.88, 0.55);
    for (const [dx, dz] of [[-0.85, -0.42], [0.85, -0.42], [-0.85, 0.42], [0.85, 0.42]])
      box(0.08, 0.86, 0.08, darkMetal, 1.65 + dx, 0.43, 0.55 + dz);
    const lightTop = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 0.82),
      new THREE.MeshStandardMaterial({ color: 0xf7ecd2, emissive: 0xffeec4, emissiveIntensity: 0.75, roughness: 0.85 }));
    lightTop.rotation.x = -Math.PI / 2; lightTop.position.set(1.65, 0.93, 0.55); scene.add(lightTop);
    const resumePaper = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.74),
      new THREE.MeshStandardMaterial({ map: paperTexture("Resume", "Sabrina Do"), roughness: 0.92 }));
    resumePaper.rotation.x = -Math.PI / 2; resumePaper.rotation.z = 0.1;
    resumePaper.position.set(1.45, 0.945, 0.55); scene.add(resumePaper);
    tag(resumePaper, { action: "resume", label: "Resume" });
    // contact sheets beside it
    stripPhotos.slice(6, 9).forEach((p, i) => {
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.44),
        new THREE.MeshStandardMaterial({ map: paperTexture(p.caption, p.location), roughness: 0.92 }));
      s.rotation.x = -Math.PI / 2; s.rotation.z = -0.16 + i * 0.14;
      s.position.set(2.18 + (i % 2) * 0.16, 0.94 + i * 0.004, 0.32 + i * 0.24); scene.add(s);
      tag(s, { href: p.href, label: p.caption });
    });

    // Camera rig: drag orbit + wheel zoom + preset tween
    const target = new THREE.Vector3(...VIEWS.room.tgt);
    const goalPos = new THREE.Vector3(...VIEWS.room.pos);
    const goalTgt = new THREE.Vector3(...VIEWS.room.tgt);
    let theta = 0, phi = 0, dist = 7.6, dragging = false, moved = 0, px = 0, py = 0;
    let lastView: View = "room";
    const el = renderer.domElement;
    const down = (e: PointerEvent) => { dragging = true; moved = 0; px = e.clientX; py = e.clientY; el.setPointerCapture(e.pointerId); el.style.cursor = "grabbing"; };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - px, dy = e.clientY - py; px = e.clientX; py = e.clientY;
      moved += Math.abs(dx) + Math.abs(dy);
      theta = THREE.MathUtils.clamp(theta - dx * 0.0032, -0.62, 0.62);
      phi = THREE.MathUtils.clamp(phi - dy * 0.0022, -0.28, 0.34);
    };
    const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2();
    const pick = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      return ray.intersectObjects(hotspots, false)[0]?.object;
    };
    const up = (e: PointerEvent) => {
      dragging = false; el.style.cursor = "grab";
      if (moved > 6) return;
      const hit = pick(e); if (!hit) return;
      if (hit.userData.project) setOpen(hit.userData.project as Project);
      else if (hit.userData.action === "resume") onResumeRef.current();
      else if (hit.userData.view) setView(hit.userData.view as View);
      else if (hit.userData.href) window.open(hit.userData.href as string, "_blank");
    };
    const wheel = (e: WheelEvent) => { e.preventDefault(); dist = THREE.MathUtils.clamp(dist + e.deltaY * 0.004, 3.2, 8.6); };
    const hover = (e: PointerEvent) => { if (!dragging) el.style.cursor = pick(e) ? "pointer" : "grab"; };
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move);
    el.addEventListener("pointermove", hover); el.addEventListener("pointerup", up);
    el.addEventListener("wheel", wheel, { passive: false });

    const resize = () => {
      const w = mount.clientWidth, h = mount.clientHeight;
      renderer.setSize(w, h); camera.aspect = w / h; camera.fov = camera.aspect < 0.8 ? 72 : camera.aspect < 1.2 ? 58 : 46; camera.updateProjectionMatrix();
    };
    resize(); const ro = new ResizeObserver(resize); ro.observe(mount);

    const start = performance.now(); let raf = 0, visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(mount);
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      const t = (performance.now() - start) / 1000;
      if (viewRef.current !== lastView) {
        lastView = viewRef.current;
        goalPos.set(...VIEWS[lastView].pos); goalTgt.set(...VIEWS[lastView].tgt);
        theta = 0; phi = 0; dist = goalPos.distanceTo(goalTgt);
      }
      target.lerp(goalTgt, 0.045);
      const base = goalPos.clone().sub(goalTgt);
      const sph = new THREE.Spherical().setFromVector3(base);
      sph.theta += theta; sph.phi = THREE.MathUtils.clamp(sph.phi + phi, 0.7, 1.75); sph.radius = dist;
      const desired = target.clone().add(new THREE.Vector3().setFromSpherical(sph));
      camera.position.lerp(desired, dragging ? 0.35 : 0.05);
      camera.lookAt(target);
      sway.forEach((g, i) => { g.rotation.x = Math.sin(t * 0.7 + i * 1.3) * 0.035; });
      safe.intensity = 19 + Math.sin(t * 2.1) * 1.4;
      renderer.render(scene, camera);
      if (!ready) setReady(true);
    };
    tick();
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move);
      el.removeEventListener("pointermove", hover); el.removeEventListener("pointerup", up);
      el.removeEventListener("wheel", wheel);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) { o.geometry.dispose(); const m = o.material as THREE.MeshStandardMaterial; m.map?.dispose(); m.dispose(); }
      });
      renderer.dispose(); mount.removeChild(el);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleSound = () => {
    if (!audioRef.current) {
      const ctx = new AudioContext();
      const gain = ctx.createGain(); gain.gain.value = 0;
      const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = buf.getChannelData(0); let last = 0;
      for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3; }
      const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const filter = ctx.createBiquadFilter(); filter.type = "lowpass"; filter.frequency.value = 320;
      src.connect(filter).connect(gain).connect(ctx.destination); src.start();
      audioRef.current = { ctx, gain };
    }
    const { ctx, gain } = audioRef.current;
    void ctx.resume();
    gain.gain.linearRampToValueAtTime(sound ? 0 : 0.035, ctx.currentTime + 0.6);
    setSound(!sound);
  };

  return (
    <div className="darkroom">
      <div ref={mountRef} className="darkroom-canvas" role="img"
        aria-label="3D darkroom. Drag to look around. Project prints open project details, hanging photographs and the Photos sign open the photography site, and the resume on the light table opens the resume." />
      {!ready && <div className="darkroom-loading"><span>Darkroom</span><i /></div>}
      <div className="darkroom-bar">
        <div className="darkroom-views" role="group" aria-label="Camera views">
          {(Object.keys(VIEWS) as View[]).map((v) => (
            <button key={v} type="button" className={view === v ? "is-on" : ""} onClick={() => setView(v)}>{VIEWS[v].label}</button>
          ))}
        </div>
        <button type="button" className={`darkroom-sound${sound ? " is-on" : ""}`} onClick={toggleSound} aria-pressed={sound}>
          Sound {sound ? "on" : "off"}
        </button>
      </div>
      {open && (
        <div className="detail-backdrop" onClick={() => setOpen(null)}>
          <div className="detail-modal darkroom-detail" role="dialog" aria-modal="true" aria-label={open.name}
            onClick={(e) => e.stopPropagation()}>
            <button type="button" className="detail-close" onClick={() => setOpen(null)} aria-label="Close">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4 L16 16 M16 4 L4 16" /></svg>
            </button>
            <header className="detail-head">
              <p className="eyebrow">{open.tags.join(" · ")}</p>
              <h2>{open.name}</h2>
              <p className="detail-desc">{open.description}</p>
              <div className="detail-links">
                {open.live && <a className="btn btn-solid btn-small" href={open.live} target="_blank" rel="noreferrer">Visit <Arrow /></a>}
                {open.github && <a className="btn btn-line btn-small" href={open.github} target="_blank" rel="noreferrer">GitHub</a>}
                {open.note && <span className="row-note">{open.note}</span>}
              </div>
            </header>
          </div>
        </div>
      )}
    </div>
  );
}
