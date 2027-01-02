"use client";
import { Fragment, useEffect, useRef, useState } from "react";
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
// with reduced motion). The floating preview is mouse only. On touch
// (hover: none) tapping a More row instead opens the same screenshot
// inline under the row, tapping the preview opens the project, and
// tapping another row switches the preview; rows with no screenshot
// and keyboard activation navigate straight through. The top grid cards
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
    return { src: photo.src.replace("w=1200", "w=640"), alt: `${photo.caption} — ${photo.location}` };
  }
  return null;
}

function PreviewImage({ p, decorative = false }: { p: Project; decorative?: boolean }) {
  const shot = shotFor(p);
  if (!shot) return null;
  const blur = p.slug === "photography" ? stripPhotos[1].blur : undefined;
  return (
    <span className="preview-art" style={blur ? { backgroundImage: `url(${blur})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={shot.src} srcSet={shot.src.startsWith("/projects/") ? `${shot.src.replace(".svg", "-640.svg")} 640w, ${shot.src} 960w` : undefined} sizes="340px" alt={decorative ? "" : shot.alt} width={960} height={600} loading="lazy" decoding="async" className="preview-img" />
    </span>
  );
}

export default function ProjectList({ projects, startIndex = 0, variant = "grid", highlighted = false, markSlugs = [] }: { projects: Project[]; startIndex?: number; variant?: "grid" | "text"; highlighted?: boolean; markSlugs?: string[] }) {
  const isText = variant === "text";
  const [hover, setHover] = useState<number | null>(null);
  // Keyboard focus also raises the preview, but the cursor must stay
  // visible then; only a real mouse hover hides it (Open badge rides it).
  const [mouseHover, setMouseHover] = useState(false);
  // Touch preview: index of the More row whose screenshot is open inline.
  const [tapped, setTapped] = useState<number | null>(null);
  const [leaving, setLeaving] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const cursor = useRef({ x: 0, y: 0 });
  const listRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef<number | null>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const previewIndex = hover !== null && projects[hover] && shotFor(projects[hover]) ? hover : null;

  // Filtering/search swaps the list under a stale hover/tap index:
  // reset both so the preview never points at the wrong row (or past
  // the end of a shorter list).
  useEffect(() => {
    hoverRef.current = null;
    setHover(null);
    setTapped(null);
    setLeaving(null);
    setMouseHover(false);
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
  }, [projects]);
  useEffect(() => () => { if (leaveTimer.current) clearTimeout(leaveTimer.current); }, []);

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
  const wakePreview = useRef<(() => void) | null>(null);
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
    wakePreview.current?.();
  };

  // Catch-up follow loop, only while a preview is showing.
  useEffect(() => {
    if (previewIndex === null) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let running = false;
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
      // Settled on the cursor: stop the loop until the next move.
      if (Math.abs(s.tx - s.x) < 0.1 && Math.abs(s.ty - s.y) < 0.1) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    wakePreview.current = wake;
    wake();
    return () => { wakePreview.current = null; cancelAnimationFrame(raf); };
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

  // Touch: first tap on a More row with a screenshot shows its
  // preview inline instead of navigating; tapping the preview opens
  // the project, tapping another row switches, tapping the same row
  // closes it. Mouse, modified clicks, keyboard and assistive-tech
  // activation (detail 0), and rows with no screenshot all navigate
  // straight through, so there is no hover-only dead end.
  const onRowClick = (e: React.MouseEvent, i: number, p: Project) => {
    if (!isText || !shotFor(p)) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (e.detail === 0) return;
    if (!window.matchMedia("(hover: none)").matches) return;
    e.preventDefault();
    setTapped((prev) => (prev === i ? null : i));
  };

  const enter = (i: number, x: number, y: number, viaMouse = false) => {
    if (!isText) return;
    setMouseHover(viaMouse);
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
      onPointerLeave={() => { if (isText) { setHoverRow(null); setMouseHover(false); } }}
    >
      <div className={isText ? "project-text-list" : "project-grid"}>
        {projects.map((p, i) => {
          const card = (
            <a
              href={`/projects/${p.slug}`}
              data-row={i}
              className={`project-card${isText && shotFor(p) ? " has-preview" : ""}${isText && hover === i ? " is-hover" : ""}${isText && hover === i && mouseHover ? " is-mouse-hover" : ""}${isText && tapped === i ? " is-tapped" : ""}${highlighted || markSlugs.includes(p.slug) ? " is-highlighted-card" : ""}`}
              aria-expanded={isText && shotFor(p) ? tapped === i : undefined}
              aria-controls={isText && shotFor(p) ? `more-preview-${p.slug}` : undefined}
              onClick={(e) => onRowClick(e, i, p)}
              onPointerEnter={(e) => { if (e.pointerType === "mouse") enter(i, e.clientX, e.clientY, true); }}
              onFocus={(e) => {
                if (!isText) return;
                const r = e.currentTarget.getBoundingClientRect();
                enter(i, r.left + r.width / 2, r.top + r.height / 2);
              }}
              onBlur={() => { if (isText) { setHoverRow(null); setMouseHover(false); } }}
            >
              {!isText && shotFor(p) && (
                <span className="project-card-preview">
                  <PreviewImage p={p} />
                </span>
              )}
              <span className="project-card-name">{p.name}{!highlighted && markSlugs.includes(p.slug) && <span className="highlighted-mark">Highlighted</span>}</span>
              <span className="project-card-desc">{p.description}</span>
              {p.badge && <span className="project-badge">{p.badge}</span>}
              <span className="project-card-tags">
                {p.note && <span className="row-note">{p.note}</span>}
                {p.tags.join(" · ")}
              </span>
            </a>
          );
          if (!isText) return <Fragment key={p.name}>{card}</Fragment>;
          return (
            <div key={p.name} className="project-text-row">
              {card}
              {tapped === i && shotFor(p) && (
                <a
                  id={`more-preview-${p.slug}`}
                  className="project-tap-preview"
                  href={`/projects/${p.slug}`}
                  aria-label={`Open ${p.name} project`}
                >
                  <span className="project-tap-preview-stage">
                    <PreviewImage p={p} decorative />
                  </span>
                  <span className="open-badge" aria-hidden="true">Open</span>
                </a>
              )}
            </div>
          );
        })}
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
                <PreviewImage p={projects[leaving]} decorative />
              </span>
            )}
            {previewIndex !== null && (
              <span key={`in-${previewIndex}`} className={`preview-slide${leaving !== null ? " is-entering" : ""}`}>
                <PreviewImage p={projects[previewIndex]} decorative />
              </span>
            )}
          </span>
          <span className="open-badge">Open</span>
        </div>
      )}
    </div>
  );
}
