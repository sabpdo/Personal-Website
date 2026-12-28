"use client";
import { useEffect, useRef, useState } from "react";
import { stripPhotos, type StripPhoto } from "@/lib/content";

// Endless horizontal photo strip: idle drift, wheel/drag to browse, wraps forever.
function Tile({ p, clone, eager }: { p: StripPhoto; clone: boolean; eager: boolean }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <a
      className="strip-tile"
      href={p.href}
      target="_blank"
      rel="noreferrer"
      aria-hidden={clone || undefined}
      tabIndex={clone ? -1 : undefined}
      draggable={false}
      aria-label={`${p.caption}, ${p.location} — view in ${p.section} on the photography site`}
    >
      <span
        className={`strip-art strip-photo${loaded ? " is-loaded" : ""}`}
        style={{ aspectRatio: `${p.w} / ${p.h}`, backgroundImage: `url(${p.blur})` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.src}
          alt={`${p.caption} — ${p.location}`}
          width={p.w}
          height={p.h}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          onLoad={() => setLoaded(true)}
          ref={(el) => { if (el?.complete) setLoaded(true); }}
        />
      </span>
      <span className="strip-meta">
        <span className="strip-name">{p.caption}</span>
        <span className="strip-tags">{p.location}</span>
      </span>
    </a>
  );
}

export default function Strip() {
  const trackRef = useRef<HTMLDivElement>(null);
  const offset = useRef(0);
  const lastInteract = useRef(0);
  const hovering = useRef(false);
  const drag = useRef<{ x: number; moved: number; captured: boolean } | null>(null);
  const suppressClick = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Cache the loop width instead of reading scrollWidth (layout) every frame.
    let loop = track.scrollWidth / 2;
    const ro = new ResizeObserver(() => { loop = track.scrollWidth / 2; });
    ro.observe(track);
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(32, now - last);
      last = now;
      // Idle drift pauses while hovering or for a few seconds after browsing.
      const idle = now - lastInteract.current > 3500;
      if (!reduced && !hovering.current && !drag.current && idle) offset.current += dt * 0.03;
      if (loop > 0) {
        const x = ((offset.current % loop) + loop) % loop;
        track.style.transform = `translate3d(${-x}px,0,0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  const onWheel = (e: React.WheelEvent) => {
    // Vertical wheel browses too: the page itself does not scroll, so a
    // deltaY-only wheel (most mice) would otherwise do nothing here.
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (!delta) return;
    lastInteract.current = performance.now();
    offset.current += delta;
  };
  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, moved: 0, captured: false };
    lastInteract.current = performance.now();
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    drag.current.moved += Math.abs(dx);
    offset.current -= dx;
    drag.current.x = e.clientX;
    lastInteract.current = performance.now();
    // Capture only once it is really a drag, so plain taps still click links.
    if (drag.current.moved > 6 && !drag.current.captured) {
      drag.current.captured = true;
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
  };
  const endDrag = () => {
    if (drag.current && drag.current.moved > 6) {
      suppressClick.current = true;
      // If no click follows (drag ended off-tile / cancelled), do not let
      // the suppression swallow the next genuine tap.
      window.setTimeout(() => { suppressClick.current = false; }, 350);
    }
    drag.current = null;
    lastInteract.current = performance.now();
  };
  // A drag shouldn't also open the photo link.
  const onClickCapture = (e: React.MouseEvent) => {
    if (suppressClick.current) {
      suppressClick.current = false;
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <section className="strip-section" aria-label="Selected photographs">
      <div
        className="strip-viewport"
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={() => { hovering.current = true; }}
        onPointerLeave={() => { hovering.current = false; }}
        onClickCapture={onClickCapture}
      >
        <div className="strip-track" ref={trackRef}>
          {stripPhotos.map((p, i) => (
            <Tile key={`o-${p.src}`} p={p} clone={false} eager={i < 4} />
          ))}
          {stripPhotos.map((p) => (
            <Tile key={`c-${p.src}`} p={p} clone eager={false} />
          ))}
        </div>
      </div>
      <p className="strip-hint">drag or scroll to browse · photographs link to the full portfolio</p>
    </section>
  );
}
