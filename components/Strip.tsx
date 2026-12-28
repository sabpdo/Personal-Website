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
  const engaged = useRef(false);
  const drag = useRef<{ x: number; moved: number } | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(32, now - last);
      last = now;
      if (!reduced && !engaged.current) offset.current += dt * 0.03;
      const loop = track.scrollWidth / 2;
      if (loop > 0) {
        const x = ((offset.current % loop) + loop) % loop;
        track.style.transform = `translate3d(${-x}px,0,0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      engaged.current = true;
      offset.current += e.deltaX;
    }
  };
  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, moved: 0 };
    engaged.current = true;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    drag.current.moved += Math.abs(dx);
    offset.current -= dx;
    drag.current.x = e.clientX;
  };
  const suppressClick = useRef(false);
  const endDrag = () => {
    if (drag.current && drag.current.moved > 6) suppressClick.current = true;
    drag.current = null;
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
        onPointerLeave={endDrag}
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
      <p className="strip-hint">scroll to browse · photographs link to the full portfolio</p>
    </section>
  );
}
