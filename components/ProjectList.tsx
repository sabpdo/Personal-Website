"use client";
import { useEffect, useRef, useState } from "react";
import { stripPhotos, type Project } from "@/lib/content";

// Cursor preview (More list only), per Sabrina's Dec 29 spec:
// 340px wide, 16:10, at most 25% of the window; the whole screenshot
// sits inside 16px padding on a plain soft background, object-fit
// contain, no zoom, no caption. 1px border, very light shadow, small
// Open badge attached at the preview's bottom-right. It sits 24px
// right of the cursor, vertically centered, flips left near the right
// edge, stays fully in the window, catches up in about 0.2s, and
// updates on scroll. No screenshot means no preview. Row changes
// slide the old image out and the new one in over 0.35s (instant swap
// with reduced motion). Mouse only, never touch. The top grid cards
// get no floating preview, no badge, and no fading: hover only
// underlines the title. In the More list the other rows fade to 60%.
const PREVIEW_MAX_WIDTH_PX = 340;
const PREVIEW_MAX_WIDTH_VW = 25;
const PREVIEW_ASPECT = 16 / 10;
const PREVIEW_CURSOR_GAP_PX = 24;
const PREVIEW_EDGE_MARGIN_PX = 8;
const PREVIEW_CATCH_UP_TAU_MS = 60; // ~95% caught up in 0.2s
const SLIDE_MS = 350;

// The real screenshot for a project, or null. Placeholder tiles are
// gone: no screenshot, no preview.
function shotFor(p: Project): { src: string; alt: string } | null {
  if (p.shots?.length) return p.shots[0];
  if (p.slug === "photography") {
    const photo = stripPhotos[1];
    return { src: photo.src, alt: `${photo.caption} — ${photo.location}` };
  }
  if (p.gif) return { src: p.gif, alt: `${p.name} preview` };
  return null;
}

function PreviewImage({ p }: { p: Project }) {
  const shot = shotFor(p);
  if (!shot) return null;
  const blur = p.slug === "photography" ? stripPhotos[1].blur : undefined;
  return (
    <span className="preview-art" style={blur ? { backgroundImage: `url(${blur})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" className="preview-img" />
    </span>
  );
}

export default function ProjectList({ projects, startIndex = 0, variant = "grid", highlighted = false, markSlugs = [] }: { projects: Project[]; startIndex?: number; variant?: "grid" | "text"; highlighted?: boolean; markSlugs?: string[] }) {
  const isText = variant === "text";
  const [hover, setHover] = useState<number | null>(null);
  const [leaving, setLeaving] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const cursor = useRef({ x: 0, y: 0 });
  const listRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef<number | null>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const previewIndex = hover !== null && shotFor(projects[hover]) ? hover : null;

  const setHoverRow = (i: number | null) => {
    const prev = hoverRef.current;
    if (prev === i) return;
    hoverRef.current = i;
    setHover(i);
    // Slide the old screenshot out while the new one slides in.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    if (!reduced && prev !== null && i !== null && shotFor(projects[prev]) && shotFor(projects[i])) {
      setLeaving(prev);
      leaveTimer.current = setTimeout(() => setLeaving(null), SLIDE_MS);
    } else {
      setLeaving(null);
    }
  };

  // Position target from the cursor: 24px right, vertically centered,
  // flipped left near the right edge, clamped fully inside the window.
  const retarget = () => {
    const w = Math.min(PREVIEW_MAX_WIDTH_PX, window.innerWidth * (PREVIEW_MAX_WIDTH_VW / 100));
    const h = w / PREVIEW_ASPECT;
    const { x, y } = cursor.current;
    let left = x + PREVIEW_CURSOR_GAP_PX;
    if (left + w > window.innerWidth - PREVIEW_EDGE_MARGIN_PX) {
      left = x - PREVIEW_CURSOR_GAP_PX - w;
    }
    left = Math.max(PREVIEW_EDGE_MARGIN_PX, Math.min(window.innerWidth - w - PREVIEW_EDGE_MARGIN_PX, left));
    const top = Math.max(PREVIEW_EDGE_MARGIN_PX, Math.min(window.innerHeight - h - PREVIEW_EDGE_MARGIN_PX, y - h / 2));
    pos.current.tx = left;
    pos.current.ty = top;
  };

  // Catch-up follow loop, only while a preview is showing.
  useEffect(() => {
    if (previewIndex === null) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const s = pos.current;
      const dt = Math.min(50, now - last);
      last = now;
      const k = reduced ? 1 : 1 - Math.exp(-dt / PREVIEW_CATCH_UP_TAU_MS);
      s.x += (s.tx - s.x) * k;
      s.y += (s.ty - s.y) * k;
      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [previewIndex]);

  // On scroll the row under the (stationary) cursor can change:
  // re-evaluate it and keep the preview pinned to the cursor.
  useEffect(() => {
    if (!isText) return;
    const onScroll = () => {
      if (hoverRef.current === null) return;
      retarget();
      const el = document.elementFromPoint(cursor.current.x, cursor.current.y);
      const row = el?.closest?.("[data-row]") as HTMLElement | null;
      if (row && listRef.current?.contains(row)) {
        setHoverRow(Number(row.getAttribute("data-row")));
      } else {
        setHoverRow(null);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isText, projects]);

  const onMove = (e: React.PointerEvent) => {
    if (!isText || e.pointerType !== "mouse") return;
    cursor.current.x = e.clientX;
    cursor.current.y = e.clientY;
    retarget();
  };

  const enter = (i: number, x: number, y: number) => {
    if (!isText) return;
    cursor.current.x = x;
    cursor.current.y = y;
    retarget();
    if (hoverRef.current === null) {
      // Start at the target, never fly in from a stale position.
      pos.current.x = pos.current.tx;
      pos.current.y = pos.current.ty;
    }
    setHoverRow(i);
  };

  return (
    <div
      ref={listRef}
      data-variant={variant}
      className={`project-list-wrap${isText && hover !== null ? " has-hover" : ""}${highlighted ? " is-highlighted" : ""}`}
      onPointerMove={onMove}
      onPointerLeave={() => { if (isText) setHoverRow(null); }}
    >
      <div className={isText ? "project-text-list" : "project-grid"}>
        {projects.map((p, i) => (
          <a
            key={p.name}
            href={`/projects/${p.slug}`}
            data-row={i}
            className={`project-card${isText && hover === i ? " is-hover" : ""}${highlighted || markSlugs.includes(p.slug) ? " is-highlighted-card" : ""}`}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") enter(i, e.clientX, e.clientY); }}
            onFocus={(e) => {
              if (!isText) return;
              const r = e.currentTarget.getBoundingClientRect();
              enter(i, r.left + r.width / 2, r.top + r.height / 2);
            }}
            onBlur={() => { if (isText) setHoverRow(null); }}
          >
            {!isText && shotFor(p) && (
              <span className="project-card-preview">
                <PreviewImage p={p} />
              </span>
            )}
            {highlighted && <span className="highlighted-eyebrow">Highlighted</span>}
            <span className="project-card-name">{p.name}{!highlighted && markSlugs.includes(p.slug) && <span className="highlighted-mark">Highlighted</span>}</span>
            <span className="project-card-desc">{p.description}</span>
            {p.badge && <span className="project-badge">{p.badge}</span>}
            <span className="project-card-tags">
              {p.note && <span className="row-note">{p.note}</span>}
              {p.tags.join(" · ")}
            </span>
          </a>
        ))}
      </div>

      {isText && (
        <div
          ref={previewRef}
          className={`cursor-preview${previewIndex !== null ? " is-visible" : ""}`}
          style={{ width: `min(${PREVIEW_MAX_WIDTH_PX}px, ${PREVIEW_MAX_WIDTH_VW}vw)` }}
          aria-hidden="true"
        >
          <span className="preview-stage">
            {leaving !== null && (
              <span key={`out-${leaving}`} className="preview-slide is-leaving">
                <PreviewImage p={projects[leaving]} />
              </span>
            )}
            {previewIndex !== null && (
              <span key={`in-${previewIndex}`} className={`preview-slide${leaving !== null ? " is-entering" : ""}`}>
                <PreviewImage p={projects[previewIndex]} />
              </span>
            )}
          </span>
          <span className="open-badge">Open</span>
        </div>
      )}
    </div>
  );
}
