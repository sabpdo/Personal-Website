"use client";
import { useEffect, useRef, useState } from "react";
import { stripPhotos, type Project } from "@/lib/content";
import { Arrow, Motif } from "@/components/Drawings";

const tints = ["tint-green", "tint-wood", "tint-moss", "tint-cream"];

// Preview art: real photograph for Photography, drawn motif tile otherwise
// (repo snapshot push is text-only, so no local screenshot binaries).
function PreviewArt({ p, i, large }: { p: Project; i: number; large?: boolean }) {
  if (p.name === "Photography") {
    const photo = stripPhotos[1];
    return (
      <span className="preview-art preview-photo" style={{ backgroundImage: `url(${photo.blur})` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo.src} alt={`${photo.caption} — ${photo.location}`} loading="lazy" />
      </span>
    );
  }
  return (
    <span className={`preview-art ${tints[i % tints.length]}${large ? " preview-art-large" : ""}`}>
      <Motif name={p.motif} />
    </span>
  );
}

function GalleryPanels({ p, i }: { p: Project; i: number }) {
  const panels: React.ReactNode[] = [];
  if (p.name === "Photography") {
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
      <div className={`gallery-panel gallery-tile ${tints[i % tints.length]}`} key="motif">
        <Motif name={p.motif} />
      </div>,
      <div className="gallery-panel gallery-text" key="desc">
        <p className="gallery-kicker">About</p>
        <p>{p.description}</p>
      </div>,
      <div className={`gallery-panel gallery-tile ${tints[(i + 2) % tints.length]}`} key="motif2">
        <Motif name={p.motif} />
      </div>,
      <div className="gallery-panel gallery-text" key="tags">
        <p className="gallery-kicker">Built with</p>
        <p>{p.tags.join(" · ")}</p>
        {p.note && <p className="gallery-note">{p.note}</p>}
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
  const badgeRef = useRef<HTMLDivElement>(null);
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
      const rot = Math.max(-6, Math.min(6, dx * 0.04));
      if (previewRef.current) {
        // Keep the preview on-screen when hovering rows near an edge.
        const halfW = Math.min(340, window.innerWidth * 0.34) / 2 + 12;
        const cx = Math.max(halfW, Math.min(window.innerWidth - halfW, s.x));
        const cy = Math.max(140, Math.min(window.innerHeight - 140, s.y));
        previewRef.current.style.transform =
          `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -54%) rotate(${rot}deg)`;
      }
      if (badgeRef.current) {
        badgeRef.current.style.transform =
          `translate3d(${s.tx}px, ${s.ty}px, 0) translate(-50%, -50%)`;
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
    const touch = window.matchMedia("(hover: none)").matches;
    if (touch && expanded !== idx) {
      setExpanded(idx); // first tap: inline preview; second tap opens detail
      return;
    }
    setOpen(idx);
  };

  const openProject = open !== null ? projects[open] : null;

  return (
    <div ref={listRef} onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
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
              <span className="project-index">{String(startIndex + i + 1).padStart(2, "0")}</span>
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
                  View details <Arrow />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* floating cursor preview + OPEN badge (desktop hover) */}
      <div
        ref={previewRef}
        className={`cursor-preview${hover !== null ? " is-visible" : ""}`}
        aria-hidden="true"
      >
        {hover !== null && <PreviewArt p={projects[hover]} i={startIndex + hover} />}
      </div>
      <div
        ref={badgeRef}
        className={`cursor-badge${hover !== null ? " is-visible" : ""}`}
        aria-hidden="true"
      >
        OPEN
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
                      Visit site <Arrow />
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
