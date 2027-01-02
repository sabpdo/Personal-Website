"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { featured, profile, stripPhotos, type Project } from "@/lib/content";
import ResumeContent from "@/components/ResumeContent";
import { Arrow } from "@/components/Drawings";
import { track } from "@vercel/analytics";

type View = "room" | "prints" | "projects" | "resume" | "about" | "running";
const VIEWS: Record<View, { pos: [number, number, number]; tgt: [number, number, number]; label: string }> = {
  room: { pos: [0, 2.0, 7.5], tgt: [0, 1.9, -1.2], label: "Room" },
  prints: { pos: [-3.55, 2.5, 1.1], tgt: [-3.8, 2.65, -2.1], label: "Prints" },
  projects: { pos: [0, 2.25, 2.6], tgt: [0, 2.2, -2.35], label: "Projects" },
  resume: { pos: [0, 2.1, 0.9], tgt: [0, 2.1, -2.35], label: "Resume" },
  about: { pos: [2.92, 2.05, 1.05], tgt: [3.18, 2.02, -2.35], label: "About" },
  running: { pos: [2.45, 2.25, 0.55], tgt: [5.08, 2.2, 0.55], label: "Running" },
};

type Detail = { title: string; desc: string; live?: string; github?: string; note?: string; img?: string; lists?: { heading: string; items: string[] }[] };

function canvasTex(w: number, h: number, draw: (x: CanvasRenderingContext2D) => void) {
  // Supersample 2x so paper/resume text stays sharp at phone pixel ratios.
  const c = document.createElement("canvas"); c.width = w * 2; c.height = h * 2;
  const ctx = c.getContext("2d")!; ctx.scale(2, 2);
  draw(ctx);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

function paperTexture(title: string, sub: string, dark = false) {
  return canvasTex(640, 512, (x) => {
    x.fillStyle = dark ? "#1d2420" : "#f3ead9"; x.fillRect(0, 0, 640, 512);
    x.strokeStyle = dark ? "#c8b48a" : "#31513f"; x.lineWidth = 3; x.strokeRect(26, 26, 588, 460);
    x.strokeStyle = dark ? "rgba(200,180,138,.55)" : "rgba(49,81,63,.5)"; x.lineWidth = 2;
    x.beginPath(); x.arc(320, 170, 66, 0, Math.PI * 2); x.stroke();
    x.beginPath(); x.moveTo(190, 262); x.lineTo(450, 262); x.stroke();
    x.beginPath(); x.moveTo(230, 288); x.lineTo(410, 288); x.stroke();
    x.fillStyle = dark ? "#f3ead9" : "#1d2b22"; x.textAlign = "center";
    x.font = "500 52px Georgia, serif"; x.fillText(title, 320, 372);
    x.font = "600 20px Arial"; x.fillStyle = dark ? "#c8b48a" : "#7a6a4f";
    x.fillText(sub.toUpperCase(), 320, 420);
  });
}

// The resume sheet pinned center-wall: name, Meta and MIT readable at first view.
function resumeWallTexture() {
  return canvasTex(768, 1024, (x) => {
    x.fillStyle = "#f6efdd"; x.fillRect(0, 0, 768, 1024);
    x.strokeStyle = "rgba(49,81,63,.65)"; x.lineWidth = 3; x.strokeRect(30, 30, 708, 964);
    x.strokeStyle = "rgba(176,58,38,.55)"; x.lineWidth = 2;
    x.beginPath(); x.moveTo(74, 30); x.lineTo(74, 994); x.stroke();
    x.beginPath(); x.moveTo(694, 30); x.lineTo(694, 994); x.stroke();
    x.fillStyle = "#1d2b22"; x.textAlign = "center";
    x.font = "600 21px Arial"; x.fillStyle = "#7a6a4f";
    x.fillText("R E S U M E", 384, 108);
    x.fillStyle = "#1d2b22"; x.font = "500 92px Georgia, serif";
    x.fillText("Sabrina Do", 384, 212);
    x.font = "500 43px Georgia, serif"; x.fillStyle = "#31513f";
    x.font = "500 38px Georgia, serif"; x.fillText("Software Engineer at Instagram (Meta)", 384, 282);
    x.font = "400 38px Georgia, serif"; x.fillStyle = "#4c5548";
    x.fillText("MIT Computer Science, 2026", 384, 342);
    x.fillText("New York", 384, 392);
    x.strokeStyle = "#b08d57"; x.lineWidth = 3;
    x.beginPath(); x.moveTo(150, 428); x.lineTo(618, 428); x.stroke();
    x.save(); x.translate(384, 428); x.rotate(Math.PI / 4);
    x.fillStyle = "#b08d57"; x.fillRect(-8, -8, 16, 16); x.restore();
    const rows: [string, string][] = [
      ["Instagram (Meta)", "Software Engineer"],
      ["Instagram", "Software Engineering Intern"],
      ["NASA", "Software Engineering Intern"],
      ["MIT", "B.S. Computer Science and Engineering"],
    ];
    x.textAlign = "left";
    rows.forEach(([a, b], i) => {
      const y = 520 + i * 104;
      x.fillStyle = "#1d2b22"; x.font = "500 40px Georgia, serif"; x.fillText(a, 118, y);
      x.fillStyle = "#5a6455"; x.font = "400 27px Arial"; x.fillText(b, 118, y + 42);
    });
  });
}

export default function Darkroom({ onContact, onFail, onGateChange }: { onContact: () => void; onFail?: () => void; onGateChange?: (entered: boolean) => void }) {
  const cbRef = useRef({ onContact, onFail, onGateChange });
  cbRef.current = { onContact, onFail, onGateChange };
  const mountRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<View>("room");
  const flyRef = useRef<((pos: [number, number, number], tgt: [number, number, number]) => void) | null>(null);
  const detailScreenRef = useRef<((p: Project | null, at?: THREE.Vector3) => void) | null>(null);
  const panRef = useRef<((dx: number, dz: number) => void) | null>(null);
  const [view, setView] = useState<View>("room");
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [entered, setEntered] = useState(false);
  const [detail, setDetail] = useState<Detail | null>(null);
  const [panel, setPanel] = useState<null | "about" | "resume">(null);
  const [tip, setTip] = useState<{ label: string; x: number; y: number } | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  // The canvas handlers live in a mount-only effect, so they read the
  // open modal/detail through refs instead of stale state closures.
  const detailRef = useRef<Detail | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const panelRef = useRef<null | "about" | "resume">(null);
  const enteredRef = useRef(false);
  const releaseTexturesRef = useRef<(() => void) | null>(null);
  const detailPanelRef = useRef<HTMLDivElement>(null);
  const detailReturnFocusRef = useRef<HTMLElement | null>(null);
  const [isPhone, setIsPhone] = useState(false);
  // A fly-to that will open About/Resume/Contact (or a touch tap still
  // in its glow delay) is a pending action: clicking out cancels it
  // instead of letting the modal pop open after the user backed out.
  const pendingActionRef = useRef<number | null>(null);
  const cancelPendingAction = useCallback(() => {
    if (pendingActionRef.current !== null) {
      window.clearTimeout(pendingActionRef.current);
      pendingActionRef.current = null;
    }
  }, []);
  const scheduleAction = useCallback((fn: () => void, delay: number) => {
    cancelPendingAction();
    pendingActionRef.current = window.setTimeout(() => {
      pendingActionRef.current = null;
      fn();
    }, delay);
  }, [cancelPendingAction]);

  useEffect(() => {
    if (!panel) {
      const back = lastFocusRef.current;
      lastFocusRef.current = null;
      if (back && back.isConnected) back.focus();
      else if (enteredRef.current) mountRef.current?.focus();
      return;
    }
    // Capture the opener only once: About -> Resume switches panels,
    // and the focused close button inside About unmounts, so recapturing
    // there would strand focus on a detached node on close.
    const active = document.activeElement as HTMLElement | null;
    if (!lastFocusRef.current && active && active !== document.body && !dialogRef.current?.contains(active)) {
      lastFocusRef.current = active;
    }
    const el = dialogRef.current;
    const focusables = () => Array.from(el?.querySelectorAll<HTMLElement>('a[href],button:not([disabled])') ?? []);
    focusables()[0]?.focus();
    const onTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const f = focusables(); if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (!f.includes(document.activeElement as HTMLElement)) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onTab);
    return () => document.removeEventListener("keydown", onTab);
  }, [panel]);
  // Detail panel (3): move focus into it on open, hand it back on close
  // instead of dropping focus to <body> when Return unmounts.
  useEffect(() => {
    if (!detail) {
      const back = detailReturnFocusRef.current;
      detailReturnFocusRef.current = null;
      if (back && back.isConnected && document.activeElement === document.body) back.focus();
      return;
    }
    const active = document.activeElement as HTMLElement | null;
    if (active && active !== document.body && !detailPanelRef.current?.contains(active)) {
      detailReturnFocusRef.current = active;
    }
    detailPanelRef.current?.focus();
  }, [detail]);
  // Menu, detail and sheets never stack (1): opening one closes the menu.
  useEffect(() => { if (detail || panel) setMenuOpen(false); }, [detail, panel]);
  // Phone menu: keep Tab inside the bottom bar while it is open, so
  // keyboard focus never lands on the canvas behind it. Escape and
  // focus return live in the key handler / menu button below.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 700px)");
    const sync = () => { setIsPhone(mq.matches); if (!mq.matches) setMenuOpen(false); };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (!menuOpen || !isPhone) return;
    const onTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const items = Array.from(
        barRef.current?.querySelectorAll<HTMLElement>('a[href],button:not([disabled])') ?? [],
      ).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (!items.includes(document.activeElement as HTMLElement)) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onTab);
    return () => document.removeEventListener("keydown", onTab);
  }, [menuOpen, isPhone]);
  useEffect(() => { viewRef.current = view; }, [view]);
  useEffect(() => { detailRef.current = detail; }, [detail]);
  useEffect(() => { panelRef.current = panel; }, [panel]);
  useEffect(() => cancelPendingAction, [cancelPendingAction]);
  useEffect(() => {
    try {
      if (sessionStorage.getItem("darkroom-entered") === "1" || window.location.hash) {
        enteredRef.current = true; setEntered(true); cbRef.current.onGateChange?.(true);
      }
    } catch { if (window.location.hash) { enteredRef.current = true; setEntered(true); cbRef.current.onGateChange?.(true); } }
    const t = window.setTimeout(() => { setProgress(100); setReady(true); }, 8000);
    return () => window.clearTimeout(t);
  }, []);

  const returnToRoom = useCallback(() => {
    cancelPendingAction();
    setPanel(null);
    setDetail(null);
    detailScreenRef.current?.(null);
    setTip(null);
    setView("room");
    flyRef.current?.(VIEWS.room.pos, VIEWS.room.tgt);
  }, [cancelPendingAction]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      const inRoom = !!(t && t.closest && t.closest(".darkroom-canvas"));
      if (["arrowleft","arrowright","arrowup","arrowdown","a","d","w","s"].includes(e.key.toLowerCase()) && !inRoom) return;
      if (document.querySelector(".room-panel, .detail-modal, .room-contact-backdrop")) return;
      const k = e.key.toLowerCase();
      if (k === "escape" && menuOpen) {
        // Menu is the topmost layer: close it and hand focus back to
        // the Menu button instead of also resetting the room.
        e.preventDefault();
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (panel && k !== "escape") return;
      if (k === "x") { e.preventDefault(); returnToRoom(); }
      else if (k === "escape") {
        // Escape cancels the same way clicking out does: close whatever
        // is open (or still on its way open) and fly back to the room.
        e.preventDefault();
        returnToRoom();
      }
      else if (k === "arrowleft" || k === "a") { e.preventDefault(); panRef.current?.(-0.55, 0); }
      else if (k === "arrowright" || k === "d") { e.preventDefault(); panRef.current?.(0.55, 0); }
      else if (k === "arrowup" || k === "w") { e.preventDefault(); panRef.current?.(0, -0.55); }
      else if (k === "arrowdown" || k === "s") { e.preventDefault(); panRef.current?.(0, 0.55); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [detail, panel, menuOpen, returnToRoom]);

  useEffect(() => {
    const mount = mountRef.current; if (!mount) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // WebGL missing/failing must never crash the page: hand back to the
    // normal site. THREE.WebGLRenderer throws "Error creating WebGL
    // context" when WebGL is disabled or unavailable.
    let renderer: THREE.WebGLRenderer;
    try {
      const probe = document.createElement("canvas");
      if (!probe.getContext("webgl2") && !probe.getContext("webgl")) throw new Error("WebGL unavailable");
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      cbRef.current.onFail?.();
      return;
    }
    const mobile = window.innerWidth < 700 || window.matchMedia("(pointer: coarse)").matches;
    // Reduced-motion on-demand rendering (14): interactions grant a
    // burst of frames; otherwise the loop stops drawing entirely.
    let dirtyFrames = 120;
    const markDirty = () => { dirtyFrames = Math.max(dirtyFrames, 90); };
    let pixelRatio = Math.min(window.devicePixelRatio || 1, mobile ? 1.75 : 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
    // Scene geometry is nearly static: refresh shadows periodically
    // instead of re-rendering the shadow map every frame on phones.
    renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;
    mount.appendChild(renderer.domElement);
    const el = renderer.domElement;
    el.addEventListener("webglcontextlost", (e) => { e.preventDefault(); cbRef.current.onFail?.(); });
    el.style.cssText = "display:block;width:100%;height:100%;touch-action:none;cursor:grab";

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x14100d);
    // No fog: it started right at the back wall and hazed the whole room on phones.
    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 60);
    camera.position.set(...VIEWS.room.pos);

    const mat = (color: number, rough = 0.9, metal = 0) =>
      new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
    const box = (w: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0, parent: THREE.Object3D = scene) => {
      const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
      o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; parent.add(o); return o;
    };
    const cyl = (rt: number, rb: number, h: number, m: THREE.Material, x = 0, y = 0, z = 0, parent: THREE.Object3D = scene, seg = 20) => {
      const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
      o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; parent.add(o); return o;
    };

    // ---- room shell ----
    const wallM = mat(0x2c2219), sideM = mat(0x251c15), floorM = mat(0x1e1610, 0.95);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(11, 9.5), floorM);
    floor.rotation.x = -Math.PI / 2; floor.position.z = 1.2; floor.receiveShadow = true; scene.add(floor);
    for (let i = -5; i <= 5; i++) box(0.035, 0.012, 9.2, mat(0x100b08), i * 0.98, 0.006, 1.2).castShadow = false;
    const back = new THREE.Mesh(new THREE.PlaneGeometry(11, 4.6), wallM);
    back.position.set(0, 2.3, -2.4); back.receiveShadow = true; scene.add(back);
    for (const s of [-1, 1]) {
      const side = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 4.6), sideM);
      side.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2;
      side.position.set(s * 5.2, 2.3, 1.2); side.receiveShadow = true; scene.add(side);
      box(0.06, 0.22, 9.5, mat(0x17100b), s * 5.16, 0.11, 1.2).castShadow = false;
    }
    box(11, 0.22, 0.06, mat(0x17100b), 0, 0.11, -2.36).castShadow = false;
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(11, 9.5), mat(0x1a130e));
    ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 4.6, 1.2); scene.add(ceil);
    for (const bx of [-3.4, 0, 3.4]) box(0.18, 0.16, 9.5, mat(0x241810, 0.85), bx, 4.5, 1.2).castShadow = false;
    // wall panel trim on back wall
    for (const px of [-2.62, 2.62]) box(0.05, 4.6, 0.03, mat(0x1d150f), px, 2.3, -2.38).castShadow = false;

    // rug
    const rugTex = canvasTex(512, 384, (x) => {
      x.fillStyle = "#3d2c22"; x.fillRect(0, 0, 512, 384);
      x.strokeStyle = "#8a5f3c"; x.lineWidth = 6; x.strokeRect(22, 22, 468, 340);
      x.strokeStyle = "rgba(200,180,138,.5)"; x.lineWidth = 2; x.strokeRect(44, 44, 424, 296);
      x.strokeStyle = "rgba(176,58,38,.45)";
      for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(80 + i * 58, 70); x.lineTo(80 + i * 58, 314); x.stroke(); }
    });
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.5),
      new THREE.MeshStandardMaterial({ map: rugTex, roughness: 1 }));
    rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.015, 1.5); rug.receiveShadow = true; scene.add(rug);

    // ---- lights ----
    scene.add(new THREE.AmbientLight(0xffe2bd, 0.42));
    const key = new THREE.PointLight(0xffd9a3, 58, 15, 1.9);
    key.position.set(0.4, 3.95, 2.7); key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024); scene.add(key);
    const safe = new THREE.PointLight(0xff2a18, 22, 8.5, 1.8);
    safe.position.set(-4.55, 3.62, 0.4); scene.add(safe);
    const fill = new THREE.PointLight(0xffe8c8, 14, 9, 1.9);
    fill.position.set(3.4, 3.2, 1.8); scene.add(fill);

    // pendant lamp over center
    cyl(0.015, 0.015, 0.62, mat(0x0d0d0d), -2.3, 4.3, 2.4);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.32, 28, 1, true),
      new THREE.MeshStandardMaterial({ color: 0x1d2b22, roughness: 0.55, metalness: 0.3, side: THREE.DoubleSide }));
    shade.position.set(-2.3, 4.18, 2.4); scene.add(shade);
    const warmBulb = new THREE.Mesh(new THREE.SphereGeometry(0.052, 18, 14),
      new THREE.MeshStandardMaterial({ color: 0x664411, emissive: 0xffc37a, emissiveIntensity: 2.6 }));
    warmBulb.position.set(-2.3, 4.08, 2.4); scene.add(warmBulb);

    // safelight with cage (upper left)
    const safeGroup = new THREE.Group(); safeGroup.position.copy(safe.position); scene.add(safeGroup);
    cyl(0.015, 0.015, 0.85, mat(0x0d0d0d), 0, 0.55, 0, safeGroup);
    const safeShade = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.34, 24, 1, true),
      new THREE.MeshStandardMaterial({ color: 0x33120c, roughness: 0.5, metalness: 0.35, side: THREE.DoubleSide }));
    safeShade.position.y = 0.14; safeGroup.add(safeShade);
    const safeBulbMat = new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff2010, emissiveIntensity: 3.4 });
    const safeBulb = new THREE.Mesh(new THREE.SphereGeometry(0.095, 20, 16), safeBulbMat);
    safeBulb.position.y = -0.04; safeGroup.add(safeBulb);
    for (let i = 0; i < 4; i++) {
      const bar = cyl(0.008, 0.008, 0.34, mat(0x14100d, 0.5, 0.5), 0, -0.08, 0, safeGroup, 6);
      bar.position.x = Math.cos(i * Math.PI / 2) * 0.15;
      bar.position.z = Math.sin(i * Math.PI / 2) * 0.15;
    }
    const safeGlow = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 16),
      new THREE.MeshBasicMaterial({ color: 0xff2a18, transparent: true, opacity: 0.05, depthWrite: false }));
    safeGlow.position.y = -0.04; safeGroup.add(safeGlow);

    // ---- hotspot registry with glow ----
    type Hot = { obj: THREE.Object3D; mats: { m: THREE.MeshStandardMaterial; base: number }[]; outlines: { mat: THREE.LineBasicMaterial; base: number }[]; phase: number; baseScale: number };
    const hotspots: THREE.Object3D[] = [];
    const hots: Hot[] = [];
    const tag = (o: THREE.Object3D, data: Record<string, unknown>, glowMats: THREE.MeshStandardMaterial[] = []) => {
      o.userData = { ...o.userData, ...data };
      hotspots.push(o);
      const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
      // Objects themselves stay normal: remember each material's own
      // emissive level (a lit window, the enlarger easel) and never raise
      // it. Clickable reads from the outline alone.
      const rawMats = glowMats.length ? glowMats : m && "emissive" in m ? [m] : [];
      const mats = rawMats.map((mm) => ({ m: mm, base: mm.emissiveIntensity }));
      // Outline glow only: a bright edge line hugging the object plus a
      // softer, slightly larger halo line around it (no marker dots, no
      // emissive wash over the surface).
      const outlines: { mat: THREE.LineBasicMaterial; base: number }[] = [];
      const mesh = o as THREE.Mesh;
      if (mesh.isMesh && mesh.geometry) {
        const edgeGeo = new THREE.EdgesGeometry(mesh.geometry, 12);
        for (const [scale, opacity] of [[1.012, 1], [1.035, 0.95], [1.065, 0.72], [1.105, 0.45], [1.16, 0.24]] as const) {
          const outline = new THREE.LineBasicMaterial({
            color: 0xffd9a3, transparent: true, opacity,
            depthTest: false, blending: THREE.AdditiveBlending,
          });
          const edges = new THREE.LineSegments(edgeGeo, outline);
          edges.scale.setScalar(scale); edges.renderOrder = 6;
          edges.raycast = () => undefined;
          o.add(edges);
          outlines.push({ mat: outline, base: opacity });
        }
      }
      hots.push({ obj: o, mats, outlines, phase: Math.random() * Math.PI * 2, baseScale: o.scale.x || 1 });
    };

    // Texture loading progress. Only the center-wall cards and the
    // portrait load behind the Enter gate; the drying-line, table and
    // side-wall photos (most of the bytes) wait until the visitor
    // actually enters, so the homepage does not pull every texture
    // upfront for someone who takes the Regular site exit.
    let texTotal = 0, texDone = 0, disposed = false;
    const loader = new THREE.TextureLoader(); loader.setCrossOrigin("anonymous");
    const deferredTex: (() => void)[] = [];
    // Room prints are small on screen; the strip URLs default to
    // w=1200 (about 2.9MB across all textures). Ask the photo proxy
    // for the width each frame actually shows instead.
    const texSrc = (src: string, w: number) => src.replace(/([?&]w=)\d+/, `$1${w}`);
    const loadTex = (src: string, apply: (t: THREE.Texture) => void, critical = false) => {
      const start = () => {
        if (disposed) return;
        if (critical) texTotal++;
        const done = () => {
          if (!critical) return;
          texDone++;
          setProgress(Math.min(100, Math.round(texDone / Math.max(1, texTotal) * 100)));
          if (texDone >= texTotal) { setProgress(100); setReady(true); }
        };
        loader.load(src, (t) => {
          if (disposed) { t.dispose(); return; }
          t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; apply(t); done(); markDirty();
        }, undefined, done);
      };
      if (critical || enteredRef.current) start();
      else deferredTex.push(start);
    };
    releaseTexturesRef.current = () => { deferredTex.splice(0).forEach((start) => start()); };

    const wood = mat(0x4a3421, 0.85), woodDark = mat(0x38261a, 0.88), darkMetal = mat(0x1a1a1c, 0.45, 0.65);
    const brass = mat(0xb08d57, 0.4, 0.7);

    // ---- center: resume wall ----
    const resumeFrameM = mat(0x17100b, 0.5, 0.15);
    box(1.72, 2.24, 0.06, resumeFrameM, 0, 2.18, -2.37);
    box(1.62, 2.14, 0.03, mat(0xc8b48a, 0.6, 0.3), 0, 2.18, -2.35).castShadow = false;
    const resumeSheetM = new THREE.MeshStandardMaterial({ map: resumeWallTexture(), roughness: 0.92, emissive: 0xff5a38, emissiveIntensity: 0 });
    const resumeSheet = new THREE.Mesh(new THREE.PlaneGeometry(1.52, 2.03), resumeSheetM);
    resumeSheet.position.set(0, 2.18, -2.33); scene.add(resumeSheet);
    tag(resumeSheet, { action: "resume", label: "Resume", flyPos: VIEWS.resume.pos, flyTgt: VIEWS.resume.tgt },
      [resumeSheetM, resumeFrameM]);
    // pins on resume sheet
    for (const dx of [-0.66, 0.66]) {
      const pin = new THREE.Mesh(new THREE.SphereGeometry(0.028, 14, 10), mat(0xb33a26, 0.4));
      pin.position.set(dx, 3.12, -2.31); scene.add(pin);
    }

    // ---- projects around the resume ----
    const framePos: [number, number][] = [[-1.78, 2.92], [1.78, 2.92], [-1.78, 1.52], [1.78, 1.52]];
    const projectCardMats = new Map<string, THREE.MeshStandardMaterial>();
    [featured[0], featured[2], featured[1]].forEach((p, i) => {
      const [x, y] = framePos[i];
      const frameM = mat(0x17100b, 0.5, 0.15);
      box(1.5, 1.1, 0.055, frameM, x, y, -2.37);
      const cardM = new THREE.MeshStandardMaterial({
        map: paperTexture(p.name, p.tags.slice(0, 2).join(" · "), i % 2 === 1),
        roughness: 0.88, emissive: 0xff5a38, emissiveIntensity: 0,
      });
      const card = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 0.98), cardM);
      card.position.set(x, y, -2.335); scene.add(card);
      const shot = p.shots?.[0];
      const src = shot ? shot.src : p.slug === "photography"
        ? texSrc(stripPhotos[1].src, 800) : null;
      if (src) loadTex(src, (t) => { cardM.map = t; cardM.emissiveMap = t; cardM.needsUpdate = true; }, true);
      projectCardMats.set(p.name, cardM);
      tag(card, {
        project: p, label: p.name,
        flyPos: [x * 0.82, y + 0.05, 1.45], flyTgt: [x, y, -2.35],
      }, [cardM, frameM]);
    });

    // fourth frame: a print, balances the three project frames
    {
      const [x, y] = framePos[3];
      const frameM = mat(0x17100b, 0.5, 0.15);
      box(1.5, 1.1, 0.055, frameM, x, y, -2.37);
      const printM = new THREE.MeshStandardMaterial({
        map: paperTexture(stripPhotos[0].caption, stripPhotos[0].location),
        roughness: 0.88, emissive: 0xff5a38, emissiveIntensity: 0,
      });
      const print = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 0.98), printM);
      print.position.set(x, y, -2.335); scene.add(print);
      loadTex(texSrc(stripPhotos[0].src, 800),
        (t) => { printM.map = t; printM.emissiveMap = t; printM.needsUpdate = true; }, true);
      tag(print, {
        action: "prints", label: stripPhotos[0].caption, href: stripPhotos[0].href,
        flyPos: [x * 0.82, y + 0.05, 1.45], flyTgt: [x, y, -2.35],
      }, [printM, frameM]);
    }

    // ---- left: drying line (photography side, no label) ----
    const sway: THREE.Object3D[] = [];
    const line = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 2.3, 6), mat(0x8a7a5f, 0.6, 0.4));
    line.rotation.z = Math.PI / 2; line.position.set(-3.85, 3.42, -2.08); scene.add(line);
    const line2 = line.clone(); line2.position.y = 2.52; scene.add(line2);
    stripPhotos.slice(0, 8).forEach((p, i) => {
      const row = i < 4 ? 0 : 1;
      const g = new THREE.Group();
      g.position.set(-4.68 + (i % 4) * 0.56, row ? 2.52 : 3.42, -2.08 + row * 0.06);
      const paperM = new THREE.MeshStandardMaterial({
        map: paperTexture(p.caption, p.location), roughness: 0.92, side: THREE.DoubleSide,
        emissive: 0xff5a38, emissiveIntensity: 0,
      });
      const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.6), paperM);
      paper.position.y = -0.34; paper.castShadow = true; g.add(paper);
      loadTex(texSrc(p.src, 640), (t) => {
        paperM.map = t; paperM.emissiveMap = t; paperM.needsUpdate = true;
      });
      for (const dx of [-0.17, 0.17]) box(0.03, 0.09, 0.03, mat(0xb08d57, 0.7), dx, -0.02, 0, g);
      g.rotation.y = (i % 2 ? -1 : 1) * 0.05;
      scene.add(g); sway.push(g);
      tag(paper, {
        action: "prints", label: p.caption, href: p.href,
        flyPos: VIEWS.prints.pos, flyTgt: VIEWS.prints.tgt,
      }, [paperM]);
    });

    // ---- right: door (contact) ----
    const doorM = mat(0x2b4a38, 0.72);
    const doorGroup = new THREE.Group(); doorGroup.position.set(4.32, 0, -2.36); scene.add(doorGroup);
    box(1.22, 2.72, 0.1, mat(0x17100b, 0.6), 0, 1.36, -0.02, doorGroup);
    const door = box(1.04, 2.56, 0.07, doorM, 0, 1.3, 0.03, doorGroup);
    for (const py of [0.62, 1.62]) {
      box(0.78, 0.82, 0.03, mat(0x27382c, 0.75), 0, py, 0.075, doorGroup).castShadow = false;
      box(0.66, 0.7, 0.035, doorM, 0, py, 0.08, doorGroup).castShadow = false;
    }
    // frosted window with warm light
    const doorWinM = new THREE.MeshStandardMaterial({ color: 0xf7e3b8, emissive: 0xffc37a, emissiveIntensity: 0.85, roughness: 0.4 });
    const doorWin = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.5), doorWinM);
    doorWin.position.set(0, 2.28, 0.075); doorGroup.add(doorWin);
    box(0.68, 0.05, 0.04, mat(0x17100b), 0, 2.55, 0.08, doorGroup);
    box(0.68, 0.05, 0.04, mat(0x17100b), 0, 2.01, 0.08, doorGroup);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), brass);
    knob.position.set(-0.4, 1.28, 0.13); knob.castShadow = true; doorGroup.add(knob);
    cyl(0.02, 0.02, 0.08, brass, -0.4, 1.28, 0.09, doorGroup).rotation.x = Math.PI / 2;
    box(1.3, 0.05, 0.34, woodDark, 0, 0.025, 0.16, doorGroup);
    tag(door, { action: "contact", label: "Contact", flyPos: [3.9, 1.7, 0.6], flyTgt: [4.32, 1.45, -2.36] }, [doorWinM]);


    // ---- framed portrait of Sabrina (about) ----
    const portraitFrameM = mat(0x17100b, 0.5, 0.15);
    box(0.94, 0.94, 0.06, portraitFrameM, 3.18, 2.02, -2.37);
    box(0.86, 0.86, 0.03, mat(0xc8b48a, 0.6, 0.3), 3.18, 2.02, -2.35).castShadow = false;
    const portraitM = new THREE.MeshStandardMaterial({
      map: paperTexture("Sabrina Do", "About"), roughness: 0.9,
      emissive: 0xff5a38, emissiveIntensity: 0,
    });
    const portrait = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.78), portraitM);
    portrait.position.set(3.18, 2.02, -2.33); scene.add(portrait);
    loadTex("/headshot.svg", (t) => { portraitM.map = t; portraitM.emissiveMap = t; portraitM.needsUpdate = true; }, true);
    tag(portrait, {
      action: "about", label: "About Sabrina",
      flyPos: VIEWS.about.pos, flyTgt: VIEWS.about.tgt,
    }, [portraitM, portraitFrameM]);

    // ---- window with blinds (right wall of back wall, above sink) ----
    const winGroup = new THREE.Group(); winGroup.position.set(3.32, 3.48, -2.37); scene.add(winGroup);
    box(1.16, 1.06, 0.07, mat(0x17100b, 0.6), 0, 0, 0, winGroup);
    const winGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 0.92),
      new THREE.MeshStandardMaterial({ color: 0x2c3844, emissive: 0x46586a, emissiveIntensity: 0.32, roughness: 0.4 }));
    winGlow.position.z = 0.045; winGroup.add(winGlow);
    for (let i = 0; i < 9; i++) {
      const slat = box(1.0, 0.055, 0.015, mat(0xa99a7e, 0.85), 0, 0.42 - i * 0.105, 0.07, winGroup);
      slat.rotation.x = 0.6; slat.castShadow = false;
    }
    box(0.04, 0.92, 0.05, mat(0x17100b), 0, 0, 0.06, winGroup);

    // ---- shelves with chemical bottles (left back) ----
    const bottleCols = [0x6b3a1a, 0x2e4a34, 0x54441e, 0x3a3f42, 0x71351f, 0x274036];
    const bottle = (x: number, y: number, z: number, s: number, ci: number, parent: THREE.Object3D = scene) => {
      const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
      const glass = new THREE.MeshStandardMaterial({ color: bottleCols[ci % bottleCols.length], roughness: 0.25, metalness: 0.05 });
      cyl(0.055 * s, 0.06 * s, 0.24 * s, glass, 0, 0.12 * s, 0, g, 16);
      cyl(0.02 * s, 0.038 * s, 0.09 * s, glass, 0, 0.28 * s, 0, g, 12);
      cyl(0.023 * s, 0.023 * s, 0.035 * s, mat(0x14100d, 0.5), 0, 0.34 * s, 0, g, 12);
      const label = new THREE.Mesh(new THREE.PlaneGeometry(0.075 * s, 0.1 * s), mat(0xe8dcc2, 0.95));
      label.position.set(0, 0.12 * s, 0.061 * s); g.add(label);
      return g;
    };
    for (const sy of [1.78, 1.34]) {
      box(1.9, 0.05, 0.34, wood, -3.85, sy, -2.2);
      for (const dx of [-0.8, 0.8]) box(0.05, 0.22, 0.28, darkMetal, -3.85 + dx, sy - 0.13, -2.22);
    }
    for (let i = 0; i < 7; i++) bottle(-4.62 + i * 0.26, 1.805, -2.2, 0.85 + (i % 3) * 0.22, i);
    for (let i = 0; i < 5; i++) bottle(-4.5 + i * 0.3, 1.365, -2.2, 0.75 + (i % 2) * 0.3, i + 2);
    // film canisters + boxes on lower shelf
    for (let i = 0; i < 4; i++) cyl(0.045, 0.045, 0.09, mat(i % 2 ? 0x8a8f94 : 0x2c2c30, 0.4, 0.6), -3.35 + i * 0.13, 1.41, -2.18, scene, 14);
    box(0.42, 0.16, 0.3, mat(0xc8b48a, 0.9), -3.15, 1.89, -2.2);
    box(0.36, 0.13, 0.26, mat(0x8a5f3c, 0.9), -3.18, 2.03, -2.2);

    // ---- enlarger bench (left foreground) ----
    const bench = (cx: number, cz: number, w: number, topY: number) => {
      box(w, 0.09, 1.05, wood, cx, topY, cz);
      box(w - 0.12, 0.14, 0.92, woodDark, cx, topY - 0.12, cz).castShadow = false;
      for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const)
        box(0.08, topY - 0.05, 0.08, darkMetal, cx + dx * (w / 2 - 0.12), (topY - 0.05) / 2, cz + dz * 0.42);
      box(w - 0.3, 0.05, 0.8, woodDark, cx, 0.24, cz).castShadow = false;
    };
    bench(-3.45, 0.15, 2.3, 0.92);
    box(0.72, 0.05, 0.85, darkMetal, -3.85, 0.99, 0.15);
    const easelM = new THREE.MeshStandardMaterial({ color: 0xfff3d6, emissive: 0xffdf9e, emissiveIntensity: 0.9, roughness: 0.9 });
    const easel = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.66), easelM);
    easel.rotation.x = -Math.PI / 2; easel.position.set(-3.85, 1.025, 0.15); scene.add(easel);
    cyl(0.035, 0.045, 1.35, darkMetal, -4.22, 1.68, 0.15);
    box(0.52, 0.36, 0.56, darkMetal, -3.94, 2.2, 0.15);
    box(0.56, 0.08, 0.6, mat(0x2c2c30, 0.4, 0.6), -3.94, 2.42, 0.15);
    cyl(0.075, 0.105, 0.24, mat(0x2c2c30, 0.35, 0.7), -3.85, 1.9, 0.15);
    const beamM = new THREE.MeshBasicMaterial({ color: 0xffe9bb, transparent: true, opacity: 0.15, depthWrite: false, side: THREE.DoubleSide });
    const beam = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.82, 24, 1, true), beamM);
    beam.position.set(-3.85, 1.45, 0.15); scene.add(beam);
    tag(easel, { action: "prints", label: "Enlarger", flyPos: [-3.3, 1.9, 2.3], flyTgt: [-3.85, 1.5, 0.15] }, [easelM]);
    // trays with rippling water on bench
    const ripples: THREE.Mesh[] = [];
    [-3.05, -2.62].forEach((x, i) => {
      box(0.38, 0.06, 0.5, mat(i ? 0x3a3f42 : 0x59331f, 0.55), x, 0.995, 0.15);
      const liquid = new THREE.Mesh(new THREE.PlaneGeometry(0.33, 0.45),
        new THREE.MeshStandardMaterial({ color: i ? 0x232b30 : 0x331a0e, roughness: 0.12, metalness: 0.15 }));
      liquid.rotation.x = -Math.PI / 2; liquid.position.set(x, 1.028, 0.15); scene.add(liquid);
      for (let r = 0; r < 2; r++) {
        const ring = new THREE.Mesh(new THREE.RingGeometry(0.045, 0.052, 28),
          new THREE.MeshBasicMaterial({ color: 0xffd9a3, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide }));
        ring.rotation.x = -Math.PI / 2; ring.position.set(x, 1.032, 0.15);
        ring.userData.phase = i * 0.5 + r * 0.5;
        scene.add(ring); ripples.push(ring);
      }
      // tongs resting on tray edge
      const tong = box(0.025, 0.015, 0.34, mat(0x8a8f94, 0.35, 0.7), x + 0.14, 1.04, 0.15);
      tong.rotation.y = 0.25;
    });
    bottle(-4.55, 0.965, 0.42, 1.05, 0); bottle(-4.38, 0.965, 0.5, 0.85, 3);
    // paper stack + negative sleeves under bench
    box(0.5, 0.14, 0.4, mat(0xe8dcc2, 0.95), -3.9, 0.34, 0.15);
    box(0.46, 0.1, 0.36, mat(0xc8b48a, 0.95), -3.1, 0.32, 0.15);

    // enlarger timer with ticking hand (on bench)
    const timerGroup = new THREE.Group(); timerGroup.position.set(-2.55, 1.12, -0.28); timerGroup.rotation.y = 0.35; scene.add(timerGroup);
    box(0.3, 0.34, 0.12, mat(0x1d2420, 0.55), 0, 0, 0, timerGroup);
    const dialTex = canvasTex(256, 256, (x) => {
      x.fillStyle = "#f3ead9"; x.beginPath(); x.arc(128, 128, 122, 0, Math.PI * 2); x.fill();
      x.strokeStyle = "#1d2b22"; x.lineWidth = 4; x.stroke();
      for (let i = 0; i < 60; i++) {
        const a = i / 60 * Math.PI * 2, big = i % 5 === 0;
        x.strokeStyle = big ? "#b33a26" : "#5a6455"; x.lineWidth = big ? 5 : 2;
        x.beginPath();
        x.moveTo(128 + Math.cos(a) * (big ? 92 : 102), 128 + Math.sin(a) * (big ? 92 : 102));
        x.lineTo(128 + Math.cos(a) * 114, 128 + Math.sin(a) * 114); x.stroke();
      }
      x.fillStyle = "#1d2b22"; x.font = "600 26px Arial"; x.textAlign = "center";
      x.fillText("60", 128, 52); x.fillText("30", 128, 228);
    });
    const dial = new THREE.Mesh(new THREE.CircleGeometry(0.115, 32),
      new THREE.MeshStandardMaterial({ map: dialTex, roughness: 0.7, emissive: 0xff5a38, emissiveIntensity: 0 }));
    dial.position.set(0, 0.03, 0.065); timerGroup.add(dial);
    const hand = box(0.012, 0.1, 0.006, mat(0xb33a26, 0.5), 0, 0.03, 0.075, timerGroup);
    hand.geometry.translate(0, 0.04, 0);
    cyl(0.03, 0.03, 0.04, brass, -0.08, -0.13, 0.07, timerGroup, 14).rotation.x = Math.PI / 2;
    cyl(0.03, 0.03, 0.04, mat(0xb33a26, 0.5), 0.08, -0.13, 0.07, timerGroup, 14).rotation.x = Math.PI / 2;
    tag(dial, { action: "prints", label: "Timer", flyPos: [-2.4, 1.6, 1.7], flyTgt: [-2.62, 1.1, -0.2] });


    // Cake on a return table built onto the end of the enlarger bench —
    // my eats/baking (@3405eats). The return shares the bench's top height,
    // depth, wood, legs, and lower shelf, so it reads as one piece of
    // furniture rather than a pedestal dropped in the walkway.
    const cakeTable = new THREE.Group(); cakeTable.position.set(-1.92, 0, 0.15); scene.add(cakeTable);
    box(0.76, 0.09, 1.05, wood, 0, 0.92, 0, cakeTable);
    box(0.64, 0.14, 0.92, woodDark, 0, 0.8, 0, cakeTable).castShadow = false;
    for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const)
      box(0.08, 0.87, 0.08, darkMetal, dx * 0.26, 0.435, dz * 0.42, cakeTable);
    box(0.46, 0.05, 0.8, woodDark, 0, 0.24, 0, cakeTable).castShadow = false;
    // A runner, plate, and fork set the tabletop: cake stand back-left,
    // place setting front-right.
    box(0.58, 0.012, 0.72, mat(0xe8dcc2, 0.95), -0.02, 0.971, -0.02, cakeTable).castShadow = false;
    cyl(0.11, 0.085, 0.018, mat(0xf3ead9, 0.6), 0.2, 0.986, 0.28, cakeTable, 24);
    const forkHandle = box(0.018, 0.008, 0.16, brass, 0.34, 0.99, 0.3, cakeTable);
    forkHandle.rotation.y = 0.12; forkHandle.castShadow = false;
    const forkHead = box(0.035, 0.008, 0.045, brass, 0.33, 0.99, 0.2, cakeTable);
    forkHead.rotation.y = 0.12; forkHead.castShadow = false;
    const cakeGroup = new THREE.Group(); cakeGroup.position.set(-1.98, 0.977, 0.02); scene.add(cakeGroup);
    const cakeShadow = new THREE.Mesh(new THREE.CircleGeometry(0.27, 28),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32, depthWrite: false }));
    cakeShadow.rotation.x = -Math.PI / 2; cakeShadow.position.y = 0.004; cakeGroup.add(cakeShadow);
    cyl(0.2, 0.23, 0.03, brass, 0, 0.1, 0, cakeGroup, 28);
    cyl(0.035, 0.05, 0.1, brass, 0, 0.05, 0, cakeGroup, 14);
    const cakeM = new THREE.MeshStandardMaterial({ color: 0xf6e3c8, roughness: 0.75, emissive: 0xff5a38, emissiveIntensity: 0 });
    const cakeBody = cyl(0.165, 0.165, 0.15, cakeM, 0, 0.19, 0, cakeGroup, 32);
    const frostM = new THREE.MeshStandardMaterial({ color: 0xfff6ea, roughness: 0.55, emissive: 0xff5a38, emissiveIntensity: 0 });
    cyl(0.175, 0.175, 0.035, frostM, 0, 0.275, 0, cakeGroup, 32);
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * Math.PI * 2;
      const berry = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 10), mat(0xb33a26, 0.35));
      berry.position.set(Math.cos(a) * 0.115, 0.31, Math.sin(a) * 0.115); cakeGroup.add(berry);
    }
    const cherry = new THREE.Mesh(new THREE.SphereGeometry(0.034, 14, 12), mat(0x8e1f14, 0.3));
    cherry.position.set(0, 0.325, 0); cakeGroup.add(cherry);
    tag(cakeBody, { action: "food", label: "my eats/baking", flyPos: [-1.92, 1.6, 1.55], flyTgt: [-1.95, 1.16, 0.05] }, [cakeM, frostM]);

    // ---- sink counter (right foreground) ----
    bench(3.15, 0.55, 2.2, 0.88);
    box(1.5, 0.16, 0.72, mat(0x3a3f42, 0.4, 0.4), 3.0, 0.93, 0.55);
    const sinkWater = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 0.6),
      new THREE.MeshStandardMaterial({ color: 0x1e2a30, roughness: 0.1, metalness: 0.2 }));
    sinkWater.rotation.x = -Math.PI / 2; sinkWater.position.set(3.0, 1.005, 0.55); scene.add(sinkWater);
    for (let r = 0; r < 3; r++) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.05, 0.058, 28),
        new THREE.MeshBasicMaterial({ color: 0xcfe0ea, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.set(2.75 + r * 0.28, 1.01, 0.5);
      ring.userData.phase = r / 3; scene.add(ring); ripples.push(ring);
    }
    // faucet
    cyl(0.025, 0.03, 0.42, brass, 3.0, 1.18, 0.18);
    const spout = cyl(0.02, 0.02, 0.4, brass, 3.0, 1.38, 0.36); spout.rotation.x = Math.PI / 2;
    cyl(0.018, 0.022, 0.12, brass, 3.0, 1.32, 0.55);
    for (const dx of [-0.16, 0.16]) cyl(0.035, 0.035, 0.05, mat(0xb33a26, 0.5), 3.0 + dx, 1.02, 0.18, scene, 12);
    bottle(3.95, 0.925, 0.3, 1.1, 1); bottle(4.12, 0.925, 0.62, 0.9, 4); bottle(3.85, 0.925, 0.82, 0.8, 2);
    // drying rack with prints beside sink
    for (let i = 0; i < 3; i++) {
      const p = stripPhotos[8 + i];
      const m = new THREE.MeshStandardMaterial({ map: paperTexture(p.caption, p.location), roughness: 0.92, side: THREE.DoubleSide, emissive: 0xff5a38, emissiveIntensity: 0 });
      const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.44), m);
      sheet.position.set(2.35 + i * 0.05, 1.14, 0.85 - i * 0.02);
      sheet.rotation.x = -0.28; sheet.rotation.y = 0.15;
      scene.add(sheet);
      loadTex(texSrc(p.src, 560), (t) => { m.map = t; m.emissiveMap = t; m.needsUpdate = true; });
      tag(sheet, { action: "prints", label: p.caption, href: p.href, flyPos: [2.2, 1.7, 2.6], flyTgt: [2.5, 1.1, 0.7] }, [m]);
    }

    // ---- center light table (low, foreground) ----
    bench(0, 1.65, 1.9, 0.76);
    const lightTopM = new THREE.MeshStandardMaterial({ color: 0xf7ecd2, emissive: 0xffeec4, emissiveIntensity: 0.65, roughness: 0.85 });
    const lightTop = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.84), lightTopM);
    lightTop.rotation.x = -Math.PI / 2; lightTop.position.set(0, 0.81, 1.65); scene.add(lightTop);
    stripPhotos.slice(11, 14).forEach((p, i) => {
      const m = new THREE.MeshStandardMaterial({ map: paperTexture(p.caption, p.location), roughness: 0.92, emissive: 0xff5a38, emissiveIntensity: 0 });
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.46), m);
      s.rotation.x = -Math.PI / 2; s.rotation.z = -0.18 + i * 0.16;
      s.position.set(-0.45 + i * 0.45, 0.82 + i * 0.004, 1.62 + (i % 2) * 0.1); scene.add(s);
      loadTex(texSrc(p.src, 560), (t) => { m.map = t; m.emissiveMap = t; m.needsUpdate = true; });
      tag(s, { action: "prints", label: p.caption, href: p.href, flyPos: [0, 2.0, 3.6], flyTgt: [0, 0.85, 1.6] }, [m]);
    });
    // loupe + film strips on light table
    const loupe = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.016, 10, 24), darkMetal);
    loupe.rotation.x = Math.PI / 2; loupe.position.set(0.62, 0.83, 1.95); scene.add(loupe);
    box(0.03, 0.015, 0.16, darkMetal, 0.72, 0.82, 2.06).rotation.y = -0.6;
    for (let i = 0; i < 2; i++) {
      const strip = box(0.62, 0.006, 0.09, mat(0x201812, 0.35), -0.35 + i * 0.1, 0.818, 1.98 - i * 0.13);
      strip.rotation.y = 0.12 - i * 0.2; strip.castShadow = false;
    }


    // ---- running board: medals, bibs, half training (right wall) ----
    const runGroup = new THREE.Group();
    runGroup.position.set(5.08, 2.25, 0.55); runGroup.rotation.y = -Math.PI / 2; scene.add(runGroup);
    box(1.7, 1.28, 0.05, woodDark, 0, 0, 0, runGroup);
    const corkTex = canvasTex(1024, 768, (x) => {
      x.fillStyle = "#8a6844"; x.fillRect(0, 0, 1024, 768);
      for (let i = 0; i < 2600; i++) {
        x.fillStyle = `rgba(${90 + Math.random() * 70},${60 + Math.random() * 45},${30 + Math.random() * 30},.5)`;
        x.fillRect(Math.random() * 1024, Math.random() * 768, 5, 3);
      }
      x.fillStyle = "#f3ead9"; x.textAlign = "left";
      x.font = "600 64px Georgia, serif"; x.fillText("Running", 56, 96);
      x.font = "500 34px Arial"; x.fillStyle = "#ffe2bd";
      x.fillText("Half marathon goal  ·  sub-1:55", 58, 150);
      // route line under the heading, clear of the medals on the right
      x.strokeStyle = "#ffe2bd"; x.lineWidth = 5; x.setLineDash([14, 10]);
      x.beginPath(); x.moveTo(62, 224);
      x.bezierCurveTo(190, 184, 330, 252, 470, 208); x.lineTo(548, 224); x.stroke();
      x.setLineDash([]);
      x.fillStyle = "#f3ead9"; x.font = "500 28px Arial";
      x.fillText("easy miles, goal pace, long run Sundays", 58, 282);
      // previous / upcoming race lists
      const raceList = (lx: number, heading: string, races: string[]) => {
        x.fillStyle = "rgba(243,234,217,.94)";
        x.beginPath(); x.roundRect(lx - 18, 316, 452, 218, 14); x.fill();
        x.fillStyle = "#8a3b26"; x.textAlign = "left";
        x.font = "700 29px Arial"; x.fillText(heading.toUpperCase(), lx, 358);
        x.strokeStyle = "rgba(49,81,63,.35)"; x.lineWidth = 2;
        x.beginPath(); x.moveTo(lx, 374); x.lineTo(lx + 416, 374); x.stroke();
        x.fillStyle = "#1d2b22"; x.font = "500 29px Arial";
        races.forEach((race, i) => {
          x.fillStyle = "#31513f"; x.beginPath(); x.arc(lx + 8, 404 + i * 42, 6, 0, Math.PI * 2); x.fill();
          x.fillStyle = "#1d2b22"; x.fillText(race, lx + 28, 414 + i * 42);
        });
      };
      raceList(58, "Previous races", [
        "Boston 10K for Women",
        "Cambridge Half Marathon",
        "Boston Run to Remember",
      ]);
      raceList(572, "Upcoming races", [
        "Fred Lebow Half · Jan 2027",
        "United Half · Mar 2027",
      ]);
      // race bibs
      const bib = (bx: number, by: number, num: string, col: string, rot: number) => {
        x.save(); x.translate(bx, by); x.rotate(rot);
        x.fillStyle = "#f7f2e4"; x.fillRect(-105, -62, 210, 124);
        x.fillStyle = col; x.fillRect(-105, -62, 210, 30);
        x.fillStyle = "#1d2b22"; x.textAlign = "center";
        x.font = "700 64px Arial"; x.fillText(num, 0, 34);
        x.font = "600 20px Arial"; x.fillStyle = "#5a6455"; x.fillText("SABRINA DO", 0, 56);
        x.restore();
      };
      bib(205, 634, "824", "#31513f", -0.04);
      bib(512, 650, "13.1", "#b33a26", 0.03);
      bib(819, 634, "2027", "#274036", -0.02);
    });
    const runBoardM = new THREE.MeshStandardMaterial({ map: corkTex, roughness: 0.95, emissive: 0xff5a38, emissiveIntensity: 0 });
    const runBoard = new THREE.Mesh(new THREE.PlaneGeometry(1.58, 1.16), runBoardM);
    runBoard.position.z = 0.032; runGroup.add(runBoard);
    // medals hanging from hooks along the top
    const medalCols = [0xd8b25c, 0xc9ccd1, 0xb0793f];
    medalCols.forEach((mc, i) => {
      const mx = 0.16 + i * 0.27;
      const ribbon = box(0.055, 0.3, 0.012, mat(i % 2 ? 0x31513f : 0xb33a26, 0.85), mx, 0.42, 0.055, runGroup);
      ribbon.castShadow = false;
      const medal = cyl(0.075, 0.075, 0.018, mat(mc, 0.3, 0.85), mx, 0.2, 0.06, runGroup, 28);
      medal.rotation.x = Math.PI / 2;
      const inner = cyl(0.048, 0.048, 0.022, mat(mc, 0.22, 0.9), mx, 0.2, 0.062, runGroup, 24);
      inner.rotation.x = Math.PI / 2;
    });
    tag(runBoard, {
      action: "running", label: "Running",
      flyPos: VIEWS.running.pos, flyTgt: VIEWS.running.tgt,
    }, [runBoardM]);

    // ---- stool, plant, leaning frames, crates ----
    // Stool tucked in front of the cake return, on the same axis.
    const stool = new THREE.Group(); stool.position.set(-1.92, 0, 1.08); scene.add(stool);
    cyl(0.3, 0.3, 0.06, wood, 0, 0.62, 0, stool, 24);
    for (let i = 0; i < 3; i++) {
      const leg = cyl(0.025, 0.025, 0.66, darkMetal, Math.cos(i * 2.1) * 0.2, 0.3, Math.sin(i * 2.1) * 0.2, stool, 10);
      leg.rotation.z = Math.cos(i * 2.1) * 0.16; leg.rotation.x = -Math.sin(i * 2.1) * 0.16;
    }
    const plant = new THREE.Group(); plant.position.set(1.95, 0, 2.45); scene.add(plant);
    cyl(0.24, 0.18, 0.42, mat(0x71351f, 0.85), 0, 0.21, 0, plant, 20);
    cyl(0.26, 0.26, 0.07, mat(0x59331f, 0.85), 0, 0.44, 0, plant, 20);
    const leaves = new THREE.Group(); leaves.position.y = 0.46; plant.add(leaves);
    for (let i = 0; i < 11; i++) {
      const a = i / 11 * Math.PI * 2;
      const stem = cyl(0.012, 0.016, 0.75, mat(0x2e4a34, 0.9), Math.cos(a) * 0.1, 0.36, Math.sin(a) * 0.1, leaves, 6);
      stem.rotation.z = Math.cos(a) * 0.42; stem.rotation.x = -Math.sin(a) * 0.42;
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 8), mat(i % 2 ? 0x2e4a34 : 0x243d2b, 0.9));
      leaf.scale.set(0.8, 0.26, 0.44);
      leaf.position.set(Math.cos(a) * 0.34, 0.72 + (i % 3) * 0.1, Math.sin(a) * 0.34);
      leaf.rotation.y = -a; leaf.rotation.z = 0.5; leaf.castShadow = true; leaves.add(leaf);
    }
    // framed prints hung on left wall + crates right
    stripPhotos.slice(4, 6).forEach((p, i) => {
      const g = new THREE.Group();
      g.position.set(-5.02, 2.05, 1.9 + i * 0.95); g.rotation.y = Math.PI / 2;
      box(0.78, 1.0, 0.045, mat(0x17100b, 0.55), 0, 0, 0, g);
      const m = new THREE.MeshStandardMaterial({ map: paperTexture(p.caption, p.location), roughness: 0.92, emissive: 0xff5a38, emissiveIntensity: 0 });
      const art = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.9), m);
      art.position.z = 0.028; g.add(art); scene.add(g);
      loadTex(texSrc(p.src, 640), (t) => { m.map = t; m.emissiveMap = t; m.needsUpdate = true; });
      tag(art, { action: "prints", label: p.caption, href: p.href, flyPos: [-3.2, 2.05, 2.4 + i * 0.9], flyTgt: [-5.0, 2.05, 1.9 + i * 0.95] }, [m]);
    });
    for (const [cx, cy, cz, s] of [[4.7, 0.26, -0.9, 0.52], [4.66, 0.76, -0.92, 0.46], [-4.75, 0.24, -1.5, 0.48]] as const) {
      box(s, s * 0.92, s, woodDark, cx, cy, cz);
      box(s + 0.04, 0.06, s + 0.04, wood, cx, cy + s * 0.48, cz).castShadow = false;
    }
    // camera on crate
    const camGroup = new THREE.Group(); camGroup.position.set(4.66, 1.06, -0.92); camGroup.rotation.y = -0.5; scene.add(camGroup);
    box(0.34, 0.22, 0.16, mat(0x1a1a1c, 0.45, 0.5), 0, 0.11, 0, camGroup);
    box(0.36, 0.07, 0.17, mat(0x8a8f94, 0.35, 0.7), 0, 0.25, 0, camGroup);
    cyl(0.075, 0.085, 0.14, mat(0x2c2c30, 0.3, 0.7), 0, 0.12, 0.14, camGroup, 20).rotation.x = Math.PI / 2;
    cyl(0.028, 0.028, 0.04, brass, 0.12, 0.3, 0, camGroup, 12);

    // ---- dust particles in the safelight ----
    const dustCount = reduced ? 0 : 340;
    const dustPos = new Float32Array(Math.max(dustCount, 1) * 3);
    const dustSeed = new Float32Array(Math.max(dustCount, 1));
    for (let i = 0; i < dustCount; i++) {
      const nearSafe = i < dustCount * 0.55;
      dustPos[i * 3] = nearSafe ? -4.55 + (Math.random() - 0.5) * 2.6 : (Math.random() - 0.5) * 7;
      dustPos[i * 3 + 1] = 0.5 + Math.random() * 3.4;
      dustPos[i * 3 + 2] = nearSafe ? 0.4 + (Math.random() - 0.5) * 2.6 : -1.8 + Math.random() * 4;
      dustSeed[i] = Math.random() * Math.PI * 2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
      color: 0xffb59a, size: 0.014, transparent: true, opacity: 0.32,
      blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true,
    }));
    if (dustCount) scene.add(dust);
    const dustBase = dustPos.slice();

    // ---- in-world detail screen (project paper that floats up) ----
    const screenGroup = new THREE.Group();
    screenGroup.visible = false; scene.add(screenGroup);
    const screenM = new THREE.MeshStandardMaterial({ roughness: 0.85, transparent: true, opacity: 0, emissive: 0xffffff, emissiveIntensity: 0.38, color: 0x211a13, depthTest: false });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.95, 1.3), screenM);
    screen.position.y = 0.16; screen.renderOrder = 999; screenGroup.add(screen);
    const screenFrame = box(2.03, 1.72, 0.04, mat(0x17100b, 0.55), 0, 0, -0.035, screenGroup);
    screenFrame.castShadow = false;
    const plateCanvas = document.createElement("canvas");
    plateCanvas.width = 1024; plateCanvas.height = 168;
    const plateTex = new THREE.CanvasTexture(plateCanvas);
    plateTex.colorSpace = THREE.SRGBColorSpace; plateTex.anisotropy = 16;
    const plateM = new THREE.MeshStandardMaterial({ map: plateTex, roughness: 0.9, transparent: true, opacity: 0, emissive: 0xffffff, emissiveMap: plateTex, emissiveIntensity: 0.3, depthTest: false });
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(1.95, 0.32), plateM);
    plate.position.y = -0.66; plate.renderOrder = 999; screenGroup.add(plate);
    let screenTarget = 0;
    detailScreenRef.current = (p, at) => {
      markDirty();
      if (!p) { screenTarget = 0; return; }
      const x = plateCanvas.getContext("2d")!;
      x.fillStyle = "#211a13"; x.fillRect(0, 0, 1024, 168);
      x.textAlign = "left";
      // Shrink, then ellipsize, so long names/descriptions never clip
      // off the plate edge.
      const fit = (text: string, weight: string, family: string, start: number, min: number) => {
        let size = start;
        x.font = `${weight} ${size}px ${family}`;
        while (size > min && x.measureText(text).width > 952) { size -= 2; x.font = `${weight} ${size}px ${family}`; }
        let out = text;
        while (out.length > 1 && x.measureText(out).width > 952) out = out.slice(0, -2).trimEnd() + "…";
        return out;
      };
      x.fillStyle = "#f3ead9";
      x.fillText(fit(p.name, "500", "Georgia, serif", 62, 34), 36, 78);
      x.fillStyle = "rgba(243,234,217,.78)";
      x.fillText(fit(p.description, "400", "Arial", 34, 22), 36, 132);
      plateTex.needsUpdate = true;
      const src = p.shots?.[0]?.src ?? (p.slug === "photography"
        ? texSrc(stripPhotos[1].src, 1000) : null);
      const cardTex = projectCardMats.get(p.name)?.map;
      if (cardTex) {
        screenM.map = cardTex; screenM.emissiveMap = cardTex; screenM.color.setHex(0xffffff); screenM.needsUpdate = true;
      } else if (src) {
        new THREE.TextureLoader().load(src, (t) => {
          if (disposed) { t.dispose(); return; }
          t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
          screenM.map = t; screenM.emissiveMap = t; screenM.color.setHex(0xffffff); screenM.needsUpdate = true;
          markDirty();
        });
      }
      if (at) screenGroup.position.copy(at);
      screenGroup.visible = true; screenTarget = 1;
      if (reduced) { screenM.opacity = 1; plateM.opacity = 1; screenGroup.scale.setScalar(1); }
      else { screenM.opacity = 0; plateM.opacity = 0; screenGroup.scale.setScalar(0.82); }
    };

    // ---- camera rig: drag orbit + wheel zoom + fly-to tween (lerp) ----
    const target = new THREE.Vector3(...VIEWS.room.tgt);
    const goalPos = new THREE.Vector3(...VIEWS.room.pos);
    const goalTgt = new THREE.Vector3(...VIEWS.room.tgt);
    let theta = 0, phi = 0, dist = goalPos.distanceTo(goalTgt);
    // Drag writes targets; the render loop eases toward them with
    // frame-rate-independent damping, so irregular touch events and
    // variable phone frame rates do not make the room judder.
    let thetaGoal = 0, phiGoal = 0, thetaVel = 0, phiVel = 0;
    let dragging = false, moved = 0, px = 0, py = 0, lastMoveT = 0;
    let activePointer: number | null = null;
    // Recent goal positions, for a release velocity that matches the
    // finger's last ~90ms instead of one noisy final sample.
    let dragHistory: { t: number; theta: number; phi: number }[] = [];
    const THETA_LIMIT = 0.62, PHI_MIN = -0.28, PHI_MAX = 0.34;
    // Rubber-band past the limits instead of a hard stop: the room
    // resists, then springs back on release.
    const softLimit = (v: number, min: number, max: number) => {
      if (v > max) return max + 0.09 * (1 - Math.exp(-(v - max) / 0.09));
      if (v < min) return min - 0.09 * (1 - Math.exp(-(min - v) / 0.09));
      return v;
    };
    let lastView: View = "room";
    let hovered: THREE.Object3D | null = null;
    let flashObj: THREE.Object3D | null = null, flashUntil = 0;

    let tween: { t0: number; dur: number; fromPos: THREE.Vector3; toPos: THREE.Vector3; fromTgt: THREE.Vector3; toTgt: THREE.Vector3 } | null = null;
    flyRef.current = (pos, tgt) => {
      markDirty();
      goalPos.set(...pos); goalTgt.set(...tgt);
      theta = 0; phi = 0; thetaGoal = 0; phiGoal = 0; thetaVel = 0; phiVel = 0; dist = goalPos.distanceTo(goalTgt);
      tween = {
        t0: performance.now(), dur: reduced ? 0 : 1250,
        fromPos: camera.position.clone(), toPos: goalPos.clone(),
        fromTgt: target.clone(), toTgt: goalTgt.clone(),
      };
    };

    // keep camera + target inside the room: no floor/ceiling/wall clipping
    const clampCam = (v: THREE.Vector3) => {
      v.x = THREE.MathUtils.clamp(v.x, -4.6, 4.6);
      v.y = THREE.MathUtils.clamp(v.y, 0.55, 4.05);
      v.z = THREE.MathUtils.clamp(v.z, -1.55, 8.2);
      return v;
    };
    const clampTgt = (v: THREE.Vector3) => {
      v.x = THREE.MathUtils.clamp(v.x, -4.4, 4.4);
      v.y = THREE.MathUtils.clamp(v.y, 0.5, 3.9);
      v.z = THREE.MathUtils.clamp(v.z, -2.35, 2.0);
      return v;
    };
    panRef.current = (dx, dz) => {
      markDirty();
      tween = null;
      goalPos.x += dx; goalPos.z += dz;
      goalTgt.x += dx; goalTgt.z += dz;
      clampCam(goalPos); clampTgt(goalTgt);
      dist = THREE.MathUtils.clamp(goalPos.distanceTo(goalTgt), 2.2, 8.8);
    };

    const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2();
    const pick = (cx: number, cy: number) => {
      const r = el.getBoundingClientRect();
      ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      return ray.intersectObjects(hotspots, false)[0]?.object ?? null;
    };

    const activate = (hit: THREE.Object3D) => {
      setTip(null);
      const d = hit.userData;
      if (d.flyPos) flyRef.current?.(d.flyPos as [number, number, number], d.flyTgt as [number, number, number]);
      const delay = reduced ? 60 : 950;
      if (d.project) {
        const p = d.project as Project;
        const wp = new THREE.Vector3(); hit.getWorldPosition(wp);
        detailScreenRef.current?.(p, new THREE.Vector3(wp.x * 0.92, wp.y, wp.z + 0.62));
        setDetail({ title: p.name, desc: p.description, live: p.live, github: p.github, note: p.note });
      } else if (d.action === "resume") {
        detailScreenRef.current?.(null); setDetail(null);
        scheduleAction(() => setPanel("resume"), delay);
      } else if (d.action === "about") {
        detailScreenRef.current?.(null); setDetail(null);
        scheduleAction(() => setPanel("about"), delay);
      } else if (d.action === "contact") {
        detailScreenRef.current?.(null); setDetail(null);
        scheduleAction(() => cbRef.current.onContact(), delay);
      } else if (d.action === "food") {
        detailScreenRef.current?.(null);
        setDetail({
          title: "my eats/baking",
          desc: "What I bake and eat, on Instagram.",
          live: "https://www.instagram.com/3405eats/",
          note: "@3405eats",
        });
      } else if (d.action === "running") {
        detailScreenRef.current?.(null);
        setDetail({
          title: "Running",
          desc: "Training for a sub-1:55 half marathon.",
          lists: [
            { heading: "Previous races", items: ["Boston 10K for Women", "Cambridge Half Marathon", "Boston Run to Remember"] },
            { heading: "Upcoming races", items: ["Fred Lebow Half · Jan 2027", "United Half · Mar 2027"] },
          ],
        });
      } else if (d.action === "prints") {
        detailScreenRef.current?.(null);
        const photo = stripPhotos.find((ph) => ph.href === d.href) ?? stripPhotos.find((ph) => ph.caption === d.label);
        setDetail({
          title: photo ? photo.caption : "Photography",
          desc: photo ? `${photo.section} · ${photo.location}` : "Travel, landscape and portrait photos.",
          live: (d.href as string) || "https://sabrina-photography.vercel.app",
          img: photo?.src,
        });
      }
    };

    const down = (e: PointerEvent) => {
      markDirty();
      // A second finger landing mid-drag must not reset the anchor
      // point and make the room jump.
      if (activePointer !== null) return;
      activePointer = e.pointerId;
      dragging = true; moved = 0; tween = null; px = e.clientX; py = e.clientY;
      thetaVel = 0; phiVel = 0; lastMoveT = performance.now();
      dragHistory = [{ t: lastMoveT, theta: thetaGoal, phi: phiGoal }];
      try { el.setPointerCapture(e.pointerId); } catch { /* already released */ }
      el.style.cursor = "grabbing"; setTip(null);
    };
    const move = (e: PointerEvent) => {
      markDirty();
      if (dragging && e.pointerId === activePointer) {
        if (e.cancelable) e.preventDefault();
        // Use every coalesced sample the browser batched, not just the
        // last one, so fast swipes track the finger evenly.
        const samples = typeof e.getCoalescedEvents === "function" && e.getCoalescedEvents().length
          ? e.getCoalescedEvents() : [e];
        const now = performance.now(); lastMoveT = now;
        // Sensitivity scales with screen width so a swipe turns the
        // room the same amount on any phone.
        const sens = mobile
          ? THREE.MathUtils.clamp(1.65 / Math.max(320, mount.clientWidth), 0.0036, 0.0046)
          : 0.0042;
        let dTheta = 0, dPhi = 0;
        for (const s of samples) {
          const dx = s.clientX - px, dy = s.clientY - py; px = s.clientX; py = s.clientY;
          moved += Math.abs(dx) + Math.abs(dy);
          dTheta -= dx * sens;
          dPhi -= dy * sens * 0.72;
        }
        thetaGoal = softLimit(thetaGoal + dTheta, -THETA_LIMIT, THETA_LIMIT);
        phiGoal = softLimit(phiGoal + dPhi, PHI_MIN, PHI_MAX);
        dragHistory.push({ t: now, theta: thetaGoal, phi: phiGoal });
        while (dragHistory.length > 2 && now - dragHistory[0].t > 120) dragHistory.shift();
        return;
      }
      if (e.pointerType === "mouse") {
        hovered = pick(e.clientX, e.clientY);
        el.style.cursor = hovered ? "pointer" : "grab";
        if (hovered) setTip({ label: String(hovered.userData.label ?? ""), x: e.clientX, y: e.clientY });
        else setTip(null);
      }
    };
    const up = (e: PointerEvent, cancelled = false) => {
      if (e.pointerId !== activePointer) return;
      activePointer = null;
      const wasDragging = dragging;
      dragging = false; el.style.cursor = "grab";
      applyPendingResize();
      if (!wasDragging) return;
      // Release velocity from the finger's last ~90ms of travel.
      // A stale flick (finger paused before lifting), a cancelled
      // touch, or reduced motion should not glide.
      thetaVel = 0; phiVel = 0;
      const nowUp = performance.now();
      if (!cancelled && !reduced && nowUp - lastMoveT <= 70 && dragHistory.length > 1) {
        const recent = dragHistory.filter((h) => nowUp - h.t <= 90);
        const first = recent[0] ?? dragHistory[0];
        const span = (nowUp - first.t) / 1000;
        if (span > 0.02) {
          thetaVel = THREE.MathUtils.clamp((thetaGoal - first.theta) / span, -2.2, 2.2);
          phiVel = THREE.MathUtils.clamp((phiGoal - first.phi) / span, -1.4, 1.4);
        }
      }
      dragHistory = [];
      if (cancelled) return;
      if (moved > 6) {
        // Dragging to look around cancels a modal that was on its way
        // open, but does not close a detail the user is reading.
        cancelPendingAction();
        return;
      }
      // Clicking out cancels: with a detail open, a panel open, or an
      // action still pending, a click on the room (empty space or
      // another object) closes/cancels and flies back instead of
      // activating whatever was clicked.
      if (pendingActionRef.current !== null || detailRef.current || panelRef.current) {
        returnToRoom();
        return;
      }
      const hit = pick(e.clientX, e.clientY);
      if (!hit) return;
      if (e.pointerType !== "mouse") {
        // tap glow first, then fly
        flashObj = hit; flashUntil = performance.now() + 650;
        setTip({ label: String(hit.userData.label ?? ""), x: e.clientX, y: e.clientY });
        scheduleAction(() => { setTip(null); activate(hit); }, reduced ? 60 : 380);
      } else {
        activate(hit);
      }
    };
    const wheel = (e: WheelEvent) => {
      markDirty();
      e.preventDefault();
      dist = THREE.MathUtils.clamp(dist + e.deltaY * 0.004, 2.2, 8.8);
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    const cancel = (e: PointerEvent) => up(e, true);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", cancel);
    el.addEventListener("wheel", wheel, { passive: false });

    let curW = 0, curH = 0, pendingResize = false;
    const applyResize = (force = false) => {
      const w = mount.clientWidth, h = mount.clientHeight;
      if (!w || !h || (!force && w === curW && h === curH)) return;
      curW = w; curH = h;
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.fov = camera.aspect < 0.8 ? 66 : camera.aspect < 1.2 ? 56 : 46;
      camera.updateProjectionMatrix();
      renderer.shadowMap.needsUpdate = true;
      markDirty();
    };
    const applyPendingResize = () => { if (pendingResize) { pendingResize = false; applyResize(); } };
    const resize = () => {
      // Mobile browser chrome showing/hiding changes height mid-drag;
      // resizing the canvas then makes the room jump. Defer small
      // height-only changes until the finger lifts.
      const w = mount.clientWidth, h = mount.clientHeight;
      if (dragging || (mobile && curW && w === curW && Math.abs(h - curH) < 140)) {
        pendingResize = true;
        window.setTimeout(applyPendingResize, 350);
        return;
      }
      applyResize();
    };
    resize(); const ro = new ResizeObserver(resize); ro.observe(mount);

    const start = performance.now(); let raf = 0, visible = true, firstFrame = true;
    let lastT = performance.now(), frameCount = 0, frameEma = 16;
    const tmpBase = new THREE.Vector3(), tmpDesired = new THREE.Vector3(), tmpOffset = new THREE.Vector3(), tmpSph = new THREE.Spherical();
    let loopRunning = false;
    const startLoop = () => {
      if (loopRunning || disposed) return;
      loopRunning = true; lastT = performance.now(); markDirty();
      raf = requestAnimationFrame(tick);
    };
    const stopLoop = () => { loopRunning = false; cancelAnimationFrame(raf); };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !document.hidden) startLoop(); else stopLoop();
    }); io.observe(mount);
    const onVisibility = () => { if (!document.hidden && visible) startLoop(); else stopLoop(); };
    document.addEventListener("visibilitychange", onVisibility);
    const tick = () => {
      if (!loopRunning) return;
      raf = requestAnimationFrame(tick);
      const nowMs = performance.now();
      const dtMs = Math.min(50, Math.max(1, nowMs - lastT)); lastT = nowMs;
      if (!visible || document.hidden) { stopLoop(); return; }
      // Reduced motion: no ambient animation, so draw only while an
      // interaction's dirty-frame burst lasts instead of rendering
      // the identical frame forever.
      if (reduced && dirtyFrames <= 0 && !tween && !dragging) return;
      if (dirtyFrames > 0) dirtyFrames--;
      const dt = dtMs / 1000;
      const t = (nowMs - start) / 1000;
      // Adaptive resolution: if the phone cannot hold frame rate, step
      // pixel ratio down (and back up when there is headroom).
      frameEma = frameEma * 0.92 + dtMs * 0.08; frameCount++;
      if (mobile && !dragging && frameCount % 90 === 0) {
        const cap = Math.min(window.devicePixelRatio || 1, 1.75);
        let next = pixelRatio;
        if (frameEma > 24 && pixelRatio > 1.25) next = Math.max(1.25, pixelRatio - 0.15);
        else if (frameEma < 12.5 && pixelRatio < cap) next = Math.min(cap, pixelRatio + 0.1);
        if (next !== pixelRatio) { pixelRatio = next; applyResize(true); }
      }
      if (!dragging && frameCount % 4 === 0) renderer.shadowMap.needsUpdate = true;
      if (viewRef.current !== lastView) {
        lastView = viewRef.current;
        flyRef.current?.(VIEWS[lastView].pos, VIEWS[lastView].tgt);
      }
      if (tween) {
        const raw = tween.dur === 0 ? 1 : Math.min(1, (performance.now() - tween.t0) / tween.dur);
        const e = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
        camera.position.lerpVectors(tween.fromPos, tween.toPos, e);
        camera.position.y += Math.sin(e * Math.PI) * 0.12;
        target.lerpVectors(tween.fromTgt, tween.toTgt, e);
        camera.lookAt(target);
        if (raw >= 1) tween = null;
      }
      // Glide after release with a gentle decay; past the limits the
      // goal springs back instead of stopping dead.
      if (!dragging && !reduced) {
        if (thetaGoal > THETA_LIMIT || thetaGoal < -THETA_LIMIT) {
          thetaGoal += (THREE.MathUtils.clamp(thetaGoal, -THETA_LIMIT, THETA_LIMIT) - thetaGoal) * (1 - Math.exp(-dt * 10));
          thetaVel = 0;
        } else if (Math.abs(thetaVel) > 0.01) {
          thetaGoal = softLimit(thetaGoal + thetaVel * dt, -THETA_LIMIT, THETA_LIMIT);
          thetaVel *= Math.exp(-dt * 3.2);
        }
        if (phiGoal > PHI_MAX || phiGoal < PHI_MIN) {
          phiGoal += (THREE.MathUtils.clamp(phiGoal, PHI_MIN, PHI_MAX) - phiGoal) * (1 - Math.exp(-dt * 10));
          phiVel = 0;
        } else if (Math.abs(phiVel) > 0.01) {
          phiGoal = softLimit(phiGoal + phiVel * dt, PHI_MIN, PHI_MAX);
          phiVel *= Math.exp(-dt * 3.2);
        }
      }
      // One stage of frame-rate-independent damping (same feel at
      // 30/60/120Hz). While rotating, the camera below copies the
      // damped position directly — a second lerp there stacked two
      // lags and made the room trail the finger like rubber.
      const rotating = dragging || Math.abs(thetaVel) > 0.01 || Math.abs(phiVel) > 0.01
        || Math.abs(thetaGoal - theta) > 0.0005 || Math.abs(phiGoal - phi) > 0.0005;
      const dragK = reduced ? 1 : 1 - Math.exp(-dt * (dragging ? (mobile ? 30 : 24) : 14));
      theta += (thetaGoal - theta) * dragK;
      phi += (phiGoal - phi) * dragK;
      const k = reduced ? 1 : 1 - Math.exp(-dt * 4.5);
      if (!tween) { if (rotating) target.copy(goalTgt); else target.lerp(goalTgt, k); }
      tmpBase.copy(goalPos).sub(goalTgt);
      tmpSph.setFromVector3(tmpBase);
      tmpSph.theta += theta;
      tmpSph.phi = THREE.MathUtils.clamp(tmpSph.phi + phi, 0.85, 1.62);
      tmpSph.radius = dist;
      const desired = clampCam(tmpDesired.copy(target).add(tmpOffset.setFromSpherical(tmpSph)));
      if (!tween) {
        if (rotating) camera.position.copy(desired);
        else camera.position.lerp(desired, k);
      }
      clampCam(camera.position); clampTgt(target);
      camera.lookAt(target);

      // outline pulse / hover / tap flash — surfaces never brighten
      const now = performance.now();
      for (const h of hots) {
        const isHover = hovered === h.obj;
        const isFlash = flashObj === h.obj && now < flashUntil;
        for (const { m, base } of h.mats) m.emissiveIntensity = base;
        const breathe = reduced ? 1 : 0.92 + 0.08 * (0.5 + 0.5 * Math.sin(t * 2.3 + h.phase));
        for (const o of h.outlines) {
          const oGoal = Math.min(1, o.base * (isHover || isFlash ? 1.6 : breathe));
          o.mat.opacity += (oGoal - o.mat.opacity) * 0.18;
        }
        const sGoal = h.baseScale * (isHover && !reduced ? 1.025 : 1);
        const s = h.obj.scale.x + (sGoal - h.obj.scale.x) * 0.16;
        h.obj.scale.setScalar(s);
      }
      if (!reduced) {
        sway.forEach((g, i) => {
          g.rotation.x = Math.sin(t * 0.7 + i * 1.3) * 0.04;
          g.rotation.z = Math.sin(t * 0.5 + i * 0.9) * 0.015;
        });
        leaves.rotation.z = Math.sin(t * 0.6) * 0.02;
        leaves.rotation.x = Math.cos(t * 0.45) * 0.015;
        safe.intensity = 21 + Math.sin(t * 2.1) * 2.2;
        safeBulbMat.emissiveIntensity = 3.2 + Math.sin(t * 2.1) * 0.5;
        safeGlow.material && ((safeGlow.material as THREE.MeshBasicMaterial).opacity = 0.045 + 0.018 * Math.sin(t * 2.1));
        beamM.opacity = 0.14 + Math.sin(t * 7.3) * 0.012 + Math.sin(t * 1.7) * 0.015;
        hand.rotation.z = -Math.floor(t % 60) / 60 * Math.PI * 2;
        for (const ring of ripples) {
          const ph = (t * 0.32 + (ring.userData.phase as number)) % 1;
          ring.scale.setScalar(0.6 + ph * 2.6);
          (ring.material as THREE.MeshBasicMaterial).opacity = 0.34 * (1 - ph);
        }
        if (dustCount) {
          const pos = dustGeo.attributes.position as THREE.BufferAttribute;
          for (let i = 0; i < dustCount; i++) {
            pos.array[i * 3] = dustBase[i * 3] + Math.sin(t * 0.22 + dustSeed[i]) * 0.14;
            pos.array[i * 3 + 1] = dustBase[i * 3 + 1] + Math.sin(t * 0.16 + dustSeed[i] * 2) * 0.12;
            pos.array[i * 3 + 2] = dustBase[i * 3 + 2] + Math.cos(t * 0.19 + dustSeed[i]) * 0.14;
          }
          pos.needsUpdate = true;
        }
      } else {
        hand.rotation.z = -0.4;
      }
      // detail screen ease in/out
      if (screenGroup.visible) {
        const cur = screenM.opacity;
        const next = cur + (screenTarget - cur) * (reduced ? 1 : 0.09);
        screenM.opacity = next; plateM.opacity = next;
        screenGroup.scale.setScalar(0.82 + 0.18 * next);
        screenGroup.lookAt(camera.position.x, screenGroup.position.y, camera.position.z);
        if (screenTarget === 0 && next < 0.02) screenGroup.visible = false;
      }
      renderer.render(scene, camera);
      if (firstFrame) { firstFrame = false; if (texTotal === 0) setReady(true); }
    };
    startLoop();
    return () => {
      disposed = true;
      stopLoop(); ro.disconnect(); io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      releaseTexturesRef.current = null;
      deferredTex.length = 0;
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", cancel);
      el.removeEventListener("wheel", wheel);
      const disposedMats = new Set<THREE.Material>();
      const disposedTex = new Set<THREE.Texture>();
      scene.traverse((o) => {
        const obj = o as THREE.Mesh;
        obj.geometry?.dispose?.();
        const mats = Array.isArray(obj.material) ? obj.material : obj.material ? [obj.material] : [];
        for (const m of mats) {
          if (disposedMats.has(m)) continue;
          disposedMats.add(m);
          for (const v of Object.values(m as unknown as Record<string, unknown>)) {
            if (v instanceof THREE.Texture && !disposedTex.has(v)) { disposedTex.add(v); v.dispose(); }
          }
          m.dispose();
        }
      });
      renderer.renderLists.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      mount.removeChild(el);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const enter = () => {
    try { sessionStorage.setItem("darkroom-entered", "1"); } catch { /* private mode */ }
    track("room_enter");
    enteredRef.current = true;
    releaseTexturesRef.current?.();
    setEntered(true);
    cbRef.current.onGateChange?.(true);
    // Hand keyboard focus to the room itself, not <body>, when the
    // Enter button unmounts.
    window.setTimeout(() => mountRef.current?.focus(), 0);
  };

  return (
    <div className="darkroom">
      <div ref={mountRef} className="darkroom-canvas" role="group" tabIndex={entered ? 0 : -1}
        aria-hidden={!entered}
        aria-label="3D darkroom. The resume hangs center wall with project prints around it, photographs dry on a line to the left, and a door on the right opens contact. Drag to look around, use the arrow keys to move, X to reset, and click outlined objects to move closer. The menu below reaches the same views and pages." />
      {tip && entered && (
        <div className="darkroom-tip" style={{ left: tip.x, top: tip.y }} aria-hidden="true">{tip.label}</div>
      )}
      {!entered && (
        <div className="darkroom-start">
          <div className="darkroom-start-inner">
            <p className="darkroom-start-kicker">Darkroom</p>
            <h2>Sabrina Do</h2>
            <p className="darkroom-start-sub">Software Engineer at Instagram (Meta) · MIT · New York</p>
            <p className="darkroom-start-intro">
              {profile.intro} Outlined objects in the room are clickable.
            </p>
            <div className="darkroom-progress" role="progressbar" aria-valuenow={ready ? 100 : progress} aria-valuemin={0} aria-valuemax={100} aria-label="Loading the darkroom" aria-valuetext={`${ready ? 100 : progress}% loaded`}>
              <i style={{ width: `${ready ? 100 : progress}%` }} />
            </div>
            <div className="darkroom-start-actions">
              <button type="button" className="darkroom-enter" onClick={enter} disabled={!ready}>
                {ready ? "Enter" : "Loading"}
              </button>
              <a className="darkroom-start-regular" href="/home" onClick={() => track("room_regular_site")}>
                Regular site
              </a>
            </div>
          </div>
        </div>
      )}
      {entered && detail && (
        <div ref={detailPanelRef} tabIndex={-1} className="darkroom-detail-panel" role="dialog" aria-label={detail.title}>
          {detail.img && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="darkroom-detail-img" src={detail.img.replace(/([?&]w=)\d+/, "$1600")} srcSet={`${detail.img.replace(/([?&]w=)\d+/, "$1400")} 400w, ${detail.img.replace(/([?&]w=)\d+/, "$1600")} 600w, ${detail.img.replace(/([?&]w=)\d+/, "$1900")} 900w`} sizes="(max-width: 700px) 80vw, 300px" alt={detail.title} width={1200} height={900} decoding="async" />
          )}
          <div className="darkroom-detail-text">
            <h2>{detail.title}</h2>
            <p>{detail.desc}</p>
            {detail.lists && (
              <div className="detail-lists">
                {detail.lists.map((list) => (
                  <section key={list.heading}>
                    <h3>{list.heading}</h3>
                    <ul>{list.items.map((item) => <li key={item}>{item}</li>)}</ul>
                  </section>
                ))}
              </div>
            )}
          </div>
          <div className="darkroom-detail-actions">
            {detail.live && <a className="btn btn-solid btn-small" href={detail.live} target="_blank" rel="noreferrer">Visit site <Arrow /></a>}
            {detail.github && <a className="btn btn-line btn-small" href={detail.github} target="_blank" rel="noreferrer">GitHub</a>}
            {detail.note && <span className="row-note">{detail.note}</span>}
            <button type="button" className="btn btn-line btn-small" onClick={returnToRoom}>Return</button>
          </div>
        </div>
      )}

      {entered && panel === "about" && (
        <div className="room-sheet-backdrop"
          onPointerDown={(e) => { if (e.target === e.currentTarget) returnToRoom(); }}>
          <div ref={dialogRef} className="about-card" role="dialog" aria-modal="true" aria-label="About Sabrina Do">
            <button type="button" className="room-sheet-close" onClick={returnToRoom} aria-label="Close about">×</button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/headshot.svg" alt="Sabrina Do" width={800} height={800} />
            <div className="about-card-text">
              <h2>Sabrina Do</h2>
              <p>{profile.intro}</p>
              <ul className="about-facts">
                <li>SoCal → New York</li>
                <li>Bakes a lot — <a href="https://www.instagram.com/3405eats/" target="_blank" rel="noreferrer">@3405eats</a></li>
                <li>Training for a half marathon</li>
              </ul>
              <div className="about-card-links">
                <a className="btn btn-solid btn-small" href="/projects">Projects <Arrow /></a>
                <button type="button" className="btn btn-line btn-small" onClick={() => setPanel("resume")}>Resume</button>
                <a className="btn btn-line btn-small" href={`mailto:${profile.email}`}>Email</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {entered && panel === "resume" && (
        <div className="room-sheet-backdrop"
          onPointerDown={(e) => { if (e.target === e.currentTarget) returnToRoom(); }}>
          <div ref={dialogRef} className="resume-sheet" role="dialog" aria-modal="true" aria-label="Resume">
            <div className="resume-sheet-bar">
              <a href="/resume">Open full resume page <Arrow /></a>
              <button type="button" className="room-sheet-close" onClick={returnToRoom} aria-label="Close resume">×</button>
            </div>
            <div className="resume-sheet-scroll">
              <ResumeContent />
            </div>
          </div>
        </div>
      )}
      {entered && (
        <div ref={barRef} className={menuOpen ? "darkroom-bar is-menu-open" : "darkroom-bar"}>
          <div className="darkroom-mobile-bar">
            <a className="darkroom-regular" href="/home" onClick={() => track("room_regular_site")}>Regular site</a>
            <button ref={menuButtonRef} type="button" className="darkroom-menu-button" aria-expanded={menuOpen} aria-controls="room-menu" onClick={() => {
              if (!menuOpen) { setDetail(null); detailScreenRef.current?.(null); }
              setMenuOpen((open) => !open);
            }}>
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
          <div className="darkroom-menu" id="room-menu" onClickCapture={(e) => {
            if (!(e.target as HTMLElement).closest("button, a")) return;
            setMenuOpen(false);
            // The clicked item is about to be display:none on phones;
            // park focus on the Menu button unless a panel is taking
            // focus itself (About/Resume set panel right after this).
            if (window.matchMedia("(max-width: 700px)").matches) {
              window.setTimeout(() => {
                if (!panelRef.current && document.activeElement === document.body) menuButtonRef.current?.focus();
              }, 0);
            }
          }}>
          <span className="darkroom-menu-label" aria-hidden="true">Views</span>
          <div className="darkroom-views" role="group" aria-label="Camera views">
            {(Object.keys(VIEWS) as View[]).map((v) => (
              <button key={v} type="button" aria-pressed={view === v && !detail} className={view === v && !detail ? "is-on" : ""}
                onClick={() => { cancelPendingAction(); setPanel(null); setDetail(null); detailScreenRef.current?.(null); setView(v); flyRef.current?.(VIEWS[v].pos, VIEWS[v].tgt); }}>
                {VIEWS[v].label}
              </button>
            ))}
          </div>
          <span className="darkroom-menu-label" aria-hidden="true">Go to</span>
          <nav className="darkroom-destinations" aria-label="Room destinations">
            <button type="button" onClick={() => { track("room_destination", { destination: "about" }); setPanel("about"); }}>About</button>
            <button type="button" onClick={() => { track("room_destination", { destination: "resume" }); setPanel("resume"); }}>Resume</button>
            <a href="/projects" onClick={() => track("room_destination", { destination: "projects" })}>Projects</a>
            <a href="https://sabrina-photography.vercel.app" onClick={() => track("room_destination", { destination: "photos" })}>Photos</a>
            <button type="button" onClick={() => setDetail({ title: "my eats/baking", desc: "What I bake and eat, on Instagram.", live: "https://www.instagram.com/3405eats/", note: "@3405eats" })}>Food</button>
            <button type="button" onClick={() => setDetail({ title: "Running", desc: "Training for a sub-1:55 half marathon.", lists: [{ heading: "Previous races", items: ["Boston 10K for Women", "Cambridge Half Marathon", "Boston Run to Remember"] }, { heading: "Upcoming races", items: ["Fred Lebow Half · Jan 2027", "United Half · Mar 2027"] }] })}>Running</button>
            <button type="button" onClick={() => { track("room_destination", { destination: "contact" }); cbRef.current.onContact(); }}>Contact</button>
          </nav>
          </div>
          <span className="darkroom-hint" aria-hidden="true">Outlined objects are clickable · Drag · X reset</span>
        </div>
      )}
    </div>
  );
}
