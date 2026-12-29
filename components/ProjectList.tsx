"use client";
import { useEffect, useRef, useState } from "react";
import { stripPhotos, type Project } from "@/lib/content";
import { CodeSample, Motif } from "@/components/Drawings";

// Cursor-preview constants — tune here; they apply to every project row,
// grid cards and the smaller "more" text rows alike.
const PREVIEW_MAX_WIDTH_PX = 760; // preview width cap
const PREVIEW_WIDTH_VW = 54; // preview width as % of viewport, under the cap
const PREVIEW_ASPECT_RATIO = "16 / 10";
const PREVIEW_OFFSET_X_PX = 40; // preview center sits this far right of the cursor
const PREVIEW_OFFSET_Y_PX = -30; // preview center sits this far above the cursor
const PREVIEW_EDGE_MARGIN_PX = 12; // keep preview this far inside the viewport sides
const PREVIEW_VERTICAL_CLAMP_PX = 200; // keep preview center this far from top/bottom
const PREVIEW_SMOOTHING_TAU_MS = 95; // follow lag: larger = floatier
const PREVIEW_TILT_MAX_DEG = 2.5; // velocity tilt cap
const PREVIEW_TILT_PER_PX = 0.02; // tilt degrees per px of horizontal lag
const PREVIEW_TILT_TAU_MS = 140; // tilt smoothing lag
const OPEN_PILL_LABEL = "Open"; // rendered uppercase by CSS

// Preview art: a strong editorial tile on every row — real photograph for
// Photography, deep color + typography + motif otherwise — so the floating
// preview clearly reads while it follows the cursor and zooms.
function PreviewArt({ p, i, playing = false }: { p: Project; i: number; playing?: boolean }) {
  if (p.gif && playing && !p.shots?.length) {
    return (
      <span className="preview-art preview-photo preview-shot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.gif} alt={`${p.name} scrolling preview`} className="tour-gif" decoding="async" fetchPriority="high" />
        
      </span>
    );
  }
  if (p.shots?.length) {
    if (!playing) {
      const shot = p.shots[0];
      return (
        <span className="preview-art preview-photo preview-shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" className="tour-frame" />
        </span>
      );
    }
    const features = [p.description, p.tags.join(" · "), p.note].filter(Boolean) as string[];
    return (
      <span className="preview-art preview-photo preview-shot preview-tour">
        {p.shots.map((shot, si) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={shot.src} src={shot.src} alt={si === 0 ? shot.alt : ""} loading="lazy"
            className="tour-frame" style={{ animationDelay: `${si * 2.4}s` }} />
        ))}
        <span className="preview-caption">
          <span className="tour-features" aria-hidden="true">
            {features.map((f, fi) => (
              <span key={f} className="tour-feature" style={{ animationDelay: `${fi * 2.4}s` }}>{f}</span>
            ))}
          </span>
        </span>
      </span>
    );
  }
  if (p.slug === "photography") {
    const photo = stripPhotos[1];
    return (
      <span className="preview-art preview-photo preview-tour" style={{ backgroundImage: `url(${photo.blur})`, backgroundSize: "cover", backgroundPosition: "center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo.src} alt={`${photo.caption} — ${photo.location}`} loading="lazy" className="tour-frame" />

      </span>
    );
  }
  return (
    <span className={`preview-art tile-${i % 4}`}>
      <span className="preview-inner">
        <span className="preview-top">
          <span>{p.tags.slice(0, 2).join(" · ")}</span>
        </span>
        {p.slug === "decaf-compiler" ? <CodeSample /> : <Motif name={p.motif} className="preview-motif" />}
        <span>
          <span className="preview-name" style={{ display: "block" }}>{p.name}</span>
        </span>
      </span>
    </span>
  );
}


export default function ProjectList({ projects, startIndex = 0, variant = "grid" }: { projects: Project[]; startIndex?: number; variant?: "grid" | "text" }) {
  const [hover, setHover] = useState<number | null>(null);
  const [lastHover, setLastHover] = useState<number | null>(null);
  const [center, setCenter] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const openRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, rot: 0 });
  const listRef = useRef<HTMLDivElement>(null);

  // Floating preview follows the cursor with lerp smoothing.
  // Runs only while hovering, not as two permanent rAF loops per page.
  useEffect(() => {
    if (hover === null) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const s = pos.current;
      const dt = Math.min(50, now - last);
      last = now;
      // Same feel at 60Hz and 120Hz: exponential approach by elapsed time.
      const k = reduced ? 1 : 1 - Math.exp(-dt / PREVIEW_SMOOTHING_TAU_MS);
      const dx = s.tx - s.x;
      s.x += dx * k;
      s.y += (s.ty - s.y) * k;
      const rotGoal = Math.max(-PREVIEW_TILT_MAX_DEG, Math.min(PREVIEW_TILT_MAX_DEG, dx * PREVIEW_TILT_PER_PX));
      s.rot += (rotGoal - s.rot) * (reduced ? 1 : 1 - Math.exp(-dt / PREVIEW_TILT_TAU_MS));
      const rot = s.rot;
      if (previewRef.current) {
        // Keep the preview on-screen when hovering rows near an edge.
        const halfW = Math.min(PREVIEW_MAX_WIDTH_PX, window.innerWidth * (PREVIEW_WIDTH_VW / 100)) / 2 + PREVIEW_EDGE_MARGIN_PX;
        const cx = Math.max(halfW, Math.min(window.innerWidth - halfW, s.x + PREVIEW_OFFSET_X_PX));
        const cy = Math.max(PREVIEW_VERTICAL_CLAMP_PX, Math.min(window.innerHeight - PREVIEW_VERTICAL_CLAMP_PX, s.y + PREVIEW_OFFSET_Y_PX));
        previewRef.current.style.transform =
          `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -54%) rotate(${rot}deg)`;
        if (openRef.current) {
          openRef.current.style.transform = `translate3d(${s.tx}px, ${s.ty}px, 0) translate(-50%, -50%)`;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [hover]);

  // Row nearest viewport center gets highlighted as the list scrolls past.
  useEffect(() => {
    const root = listRef.current;
    if (!root) return;
    const rows = Array.from(root.querySelectorAll<HTMLElement>("[data-row]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCenter(Number(e.target.getAttribute("data-row")));
        });
      },
      { rootMargin: "-42% 0px -42% 0px" },
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, [projects]);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pos.current.tx = e.clientX;
    pos.current.ty = e.clientY;
  };

  // Warm only the animated previews, in idle time, so decoding them does
  // not compete with scrolling or the first hover.
  useEffect(() => {
    const warm = () => projects.forEach((p) => {
      if (!p.gif) return;
      const g = new Image();
      g.decoding = "async";
      g.fetchPriority = "low";
      g.src = p.gif;
    });
    const ric = window.requestIdleCallback?.bind(window);
    if (ric) {
      const id = ric(warm, { timeout: 2500 });
      return () => window.cancelIdleCallback?.(id);
    }
    const t = setTimeout(warm, 1200);
    return () => clearTimeout(t);
  }, [projects]);

  const enter = (i: number, x: number, y: number) => {
    // Start at the cursor, never fly in from wherever the last hover ended.
    if (hover === null) {
      pos.current.x = x;
      pos.current.y = y;
      pos.current.rot = 0;
    }
    pos.current.tx = x;
    pos.current.ty = y;
    setHover(i);
    setLastHover(i);
  };

  return (
    <div ref={listRef} className={`project-list-wrap${hover !== null ? " has-hover" : ""}`} onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
      <div className={variant === "text" ? "project-text-list" : "project-grid"}>
        {projects.map((p, i) => (
          <a
            key={p.name}
            href={`/projects/${p.slug}`}
            data-row={i}
            className={`project-card${center === i ? " is-center" : ""}${hover === i ? " is-hover" : ""}`}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") enter(i, e.clientX, e.clientY); }}
            onFocus={(e) => { const r = e.currentTarget.getBoundingClientRect(); enter(i, r.left + r.width / 2, r.top + r.height / 2); }}
            onBlur={() => setHover(null)}
          >
            {variant === "grid" && (
              <span className="project-card-preview">
                <PreviewArt p={p} i={startIndex + i} />
              </span>
            )}
            <span className="project-card-name">{p.name}</span>
            <span className="project-card-desc">{p.description}</span>
            {p.badge && <span className="project-badge">{p.badge}</span>}
            <span className="project-card-tags">
              {p.note && <span className="row-note">{p.note}</span>}
              {p.tags.join(" · ")}
            </span>
          </a>
        ))}
      </div>

      {/* floating cursor preview (desktop hover): lerp follow, velocity tilt, inner zoom tour */}
      <div
        ref={previewRef}
        className={`cursor-preview${hover !== null ? " is-visible" : ""}`}
        style={{ width: `min(${PREVIEW_MAX_WIDTH_PX}px, ${PREVIEW_WIDTH_VW}vw)`, aspectRatio: PREVIEW_ASPECT_RATIO }}
        aria-hidden="true"
      >
        {(hover ?? lastHover) !== null && (
          <PreviewArt p={projects[(hover ?? lastHover) as number]} i={startIndex + ((hover ?? lastHover) as number)} playing />
        )}
      </div>
      <div ref={openRef} className={`open-pill${hover !== null ? " is-visible" : ""}`} aria-hidden="true">{OPEN_PILL_LABEL}</div>
    </div>
  );
}
