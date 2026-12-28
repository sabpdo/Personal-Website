"use client";
import { useEffect, useRef, useState } from "react";
import { stripPhotos, type Project } from "@/lib/content";
import { Arrow, Motif } from "@/components/Drawings";

// Preview art: a strong editorial tile on every row — real photograph for
// Photography, deep color + typography + motif otherwise — so the floating
// preview clearly reads while it follows the cursor and zooms.
function PreviewArt({ p, i }: { p: Project; i: number }) {
  if (p.shots?.length) {
    return (
      <span className="preview-art preview-photo preview-shot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.shots[0].src} alt={p.shots[0].alt} loading="lazy" />
        <span className="preview-caption">
          <span className="preview-name">{p.name}</span>
        </span>
      </span>
    );
  }
  if (p.name === "Photography") {
    const photo = stripPhotos[1];
    return (
      <span className="preview-art preview-photo" style={{ backgroundImage: `url(${photo.blur})`, backgroundSize: "cover", backgroundPosition: "center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo.src} alt={`${photo.caption} — ${photo.location}`} loading="lazy" />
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

function GalleryPanels({ p, i }: { p: Project; i: number }) {
  const panels: React.ReactNode[] = [];
  if (p.shots?.length) {
    p.shots.forEach((shot) => {
      panels.push(
        <figure className="gallery-panel gallery-shot" key={shot.src}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shot.src} alt={shot.alt} />
        </figure>,
      );
    });
  } else if (p.name === "Photography") {
    [1, 5, 0, 7].forEach((idx) => {
      const photo = stripPhotos[idx];
      panels.push(
        <figure className="gallery-panel gallery-photo" key={photo.caption} style={{ backgroundImage: `url(${photo.blur})`, aspectRatio: `${photo.w} / ${photo.h}` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.src} alt={`${photo.caption} — ${photo.location}`} loading="lazy" />
          <figcaption>
            <span>{photo.caption}</span>
            <span>{photo.location}</span>
          </figcaption>
        </figure>,
      );
    });
  } else {
    panels.push(
      <div className={`gallery-panel gallery-tile tile-${i % 4}`} key="motif">
        <Motif name={p.motif} />
      </div>,
      <div className={`gallery-panel gallery-tile tile-${(i + 2) % 4}`} key="motif2">
        <Motif name={p.motif} />
      </div>,
    );
  }
  return (
    <div className="gallery-cols">
      <div className="gallery-col">{panels.filter((_, idx) => idx % 2 === 0)}</div>
      <div className="gallery-col gallery-col-offset">{panels.filter((_, idx) => idx % 2 === 1)}</div>
    </div>
  );
}

export default function ProjectList({ projects, startIndex = 0 }: { projects: Project[]; startIndex?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const [center, setCenter] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, shown: false });
  const listRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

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

  // Modal: lock body scroll (page position preserved), Esc closes,
  // focus moves in, Tab stays inside, focus returns to the row on close.
  useEffect(() => {
    if (open === null) return;
    setHover(null);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "Tab" && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [open]);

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

  const onRowClick = (idx: number) => {
    const touch = window.matchMedia("(hover: none), (pointer: coarse)").matches || window.innerWidth < 760;
    if (touch && expanded !== idx) {
      setExpanded(idx); // first tap: inline preview; second tap opens detail
      return;
    }
    setOpen(idx);
  };

  const openProject = open !== null ? projects[open] : null;

  // Preload screenshot previews so hover shows instantly, no pop-in.
  useEffect(() => {
    const t = setTimeout(() => {
      projects.forEach((p) => p.shots?.forEach((shot) => { const img = new Image(); img.src = shot.src; }));
    }, 600);
    return () => clearTimeout(t);
  }, [projects]);

  return (
    <div ref={listRef} className={hover !== null ? "has-hover" : undefined} onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
      <div className="project-rows">
        {projects.map((p, i) => (
          <div key={p.name} className="project-row-wrap">
            <button
              type="button"
              data-row={i}
              className={`project-row${center === i ? " is-center" : ""}${hover === i ? " is-hover" : ""}`}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setHover(i);
              }}
              onFocus={(e) => { if (pos.current.shown && !e.currentTarget.matches(":focus-visible")) setHover(i); }}
              onBlur={() => setHover(null)}
              onClick={() => onRowClick(i)}
              aria-haspopup="dialog"
              aria-expanded={expanded === i}
            >
              <span className="project-name">{p.name}</span>
              <span className="project-meta">
                {p.note && <span className="row-note">{p.note}</span>}
                <span className="project-tags">{p.tags.join(" · ")}</span>
              </span>
            </button>
            {expanded === i && (
              <div className="project-inline-preview">
                <PreviewArt p={p} i={startIndex + i} />
                <p>{p.description}</p>
                <button type="button" className="btn btn-solid btn-small" onClick={() => setOpen(i)}>
                  Open <Arrow />
                </button>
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

      {openProject && open !== null && (
        <div className="detail-backdrop" onClick={() => setOpen(null)}>
          <div
            ref={modalRef}
            className="detail-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${openProject.name} details`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              className="detail-close"
              onClick={() => setOpen(null)}
              aria-label="Close details"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 4 L16 16 M16 4 L4 16" />
              </svg>
            </button>
            <div className="detail-scroll">
              <header className="detail-head">
                <p className="eyebrow">{openProject.tags.join(" · ")}</p>
                <h2>{openProject.name}</h2>
                <p className="detail-desc">{openProject.description}</p>
                <div className="detail-links">
                  {openProject.live && (
                    <a className="btn btn-solid btn-small" href={openProject.live} target="_blank" rel="noreferrer">
                      Visit <Arrow />
                    </a>
                  )}
                  {openProject.github && (
                    <a className="btn btn-line btn-small" href={openProject.github} target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                  )}
                  {openProject.note && <span className="row-note">{openProject.note}</span>}
                </div>
              </header>
              <GalleryPanels p={openProject} i={startIndex + open} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
