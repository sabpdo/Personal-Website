"use client";
import { useEffect, useRef, useState } from "react";
import { stripPhotos, type Project } from "@/lib/content";
import { Arrow, Motif } from "@/components/Drawings";

// Preview art: a strong editorial tile on every row — real photograph for
// Photography, deep color + typography + motif otherwise — so the floating
// preview clearly reads while it follows the cursor and zooms.
function PreviewArt({ p, i }: { p: Project; i: number }) {
  if (p.shots?.length) {
    const features = [p.description, p.tags.join(" · "), p.note].filter(Boolean) as string[];
    return (
      <span className="preview-art preview-photo preview-shot preview-tour">
        {p.shots.map((shot, si) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={shot.src} src={shot.src} alt={si === 0 ? shot.alt : ""} loading="lazy"
            className="tour-frame" style={{ animationDelay: `${si * 2.4}s` }} />
        ))}
        <span className="preview-caption">
          <span className="preview-name">{p.name}</span>
          <span className="tour-features" aria-hidden="true">
            {features.map((f, fi) => (
              <span key={f} className="tour-feature" style={{ animationDelay: `${fi * 2.4}s` }}>{f}</span>
            ))}
          </span>
        </span>
      </span>
    );
  }
  if (p.name === "Photography") {
    const photo = stripPhotos[1];
    return (
      <span className="preview-art preview-photo preview-tour" style={{ backgroundImage: `url(${photo.blur})`, backgroundSize: "cover", backgroundPosition: "center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo.src} alt={`${photo.caption} — ${photo.location}`} loading="lazy" className="tour-frame" />
        <span className="preview-caption">
          <span className="preview-name">{p.name}</span>
        </span>
      </span>
    );
  }
  return (
    <span className={`preview-art tile-${i % 4}`}>
      <span className="preview-inner">
        <span className="preview-top">
          <span>{p.tags.slice(0, 2).join(" · ")}</span>
        </span>
        <Motif name={p.motif} className="preview-motif" />
        <span>
          <span className="preview-name" style={{ display: "block" }}>{p.name}</span>
        </span>
      </span>
    </span>
  );
}


export default function ProjectList({ projects, startIndex = 0 }: { projects: Project[]; startIndex?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const [center, setCenter] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, shown: false });
  const listRef = useRef<HTMLDivElement>(null);

  // Floating preview follows the cursor with lerp smoothing.
  // Runs only while hovering, not as two permanent rAF loops per page.
  useEffect(() => {
    if (hover === null) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const tick = () => {
      const s = pos.current;
      const k = reduced ? 1 : 0.11;
      const dx = s.tx - s.x;
      s.x += dx * k;
      s.y += (s.ty - s.y) * k;
      const rot = Math.max(-4, Math.min(4, dx * 0.035));
      if (previewRef.current) {
        // Keep the preview on-screen when hovering rows near an edge.
        const halfW = Math.min(560, window.innerWidth * 0.44) / 2 + 12;
        const cx = Math.max(halfW, Math.min(window.innerWidth - halfW, s.x));
        const cy = Math.max(190, Math.min(window.innerHeight - 190, s.y));
        previewRef.current.style.transform =
          `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -54%) rotate(${rot}deg)`;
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
    if (!pos.current.shown) {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      pos.current.shown = true;
    }
  };

  const onRowClick = (e: React.MouseEvent, idx: number) => {
    const touch = window.matchMedia("(hover: none), (pointer: coarse)").matches || window.innerWidth < 760;
    if (touch && expanded !== idx) {
      e.preventDefault();
      setExpanded(idx); // first tap: inline preview; second tap follows the link
    }
  };

  // Preload screenshot previews so hover shows instantly, no pop-in.
  useEffect(() => {
    const t = setTimeout(() => {
      projects.forEach((p) => p.shots?.forEach((shot) => { const img = new Image(); img.src = shot.src; }));
    }, 600);
    return () => clearTimeout(t);
  }, [projects]);

  return (
    <div ref={listRef} className={`project-list-wrap${hover !== null ? " has-hover" : ""}`} onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
      <div className="project-rows">
        {projects.map((p, i) => (
          <div key={p.name} className="project-row-wrap">
            <a
              href={`/projects/${p.slug}`}
              data-row={i}
              className={`project-row${center === i ? " is-center" : ""}${hover === i ? " is-hover" : ""}`}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setHover(i);
              }}
              onFocus={(e) => { if (pos.current.shown && !e.currentTarget.matches(":focus-visible")) setHover(i); }}
              onBlur={() => setHover(null)}
              onClick={(e) => onRowClick(e, i)}
              aria-expanded={expanded === i}
            >
              <span className="project-name">{p.name}</span>
              <span className="project-meta">
                {p.note && <span className="row-note">{p.note}</span>}
                <span className="project-tags">{p.tags.join(" · ")}</span>
              </span>
            </a>
            {expanded === i && (
              <div className="project-inline-preview">
                <PreviewArt p={p} i={startIndex + i} />
                <p>{p.description}</p>
                <a className="btn btn-solid btn-small" href={`/projects/${p.slug}`}>
                  Open <Arrow />
                </a>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* floating cursor preview (desktop hover): lerp follow, velocity tilt, inner zoom */}
      <div
        ref={previewRef}
        className={`cursor-preview${hover !== null ? " is-visible" : ""}`}
        aria-hidden="true"
      >
        {hover !== null && <PreviewArt p={projects[hover]} i={startIndex + hover} />}
      </div>

    </div>
  );
}
