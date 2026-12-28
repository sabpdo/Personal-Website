"use client";
import { useEffect, useRef } from "react";
import { featured, earlier } from "@/lib/content";
import { Motif } from "@/components/Drawings";

const tiles = [...featured, ...earlier.slice(0, 3)];
const tints = ["tint-green", "tint-wood", "tint-moss", "tint-cream"];

// Endless horizontal strip: idle drift, wheel/drag to browse, wraps forever.
export default function Strip() {
  const trackRef = useRef<HTMLDivElement>(null);
  const offset = useRef(0);
  const engaged = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    const loop = track.scrollWidth / 2;
    const tick = (now: number) => {
      const dt = Math.min(32, now - last);
      last = now;
      if (!reduced && !engaged.current) offset.current += dt * 0.03;
      const x = ((offset.current % loop) + loop) % loop;
      track.style.transform = `translate3d(${-x}px,0,0)`;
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
  let dragX: number | null = null;
  const onPointerDown = (e: React.PointerEvent) => { dragX = e.clientX; engaged.current = true; };
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragX === null) return;
    offset.current -= e.clientX - dragX;
    dragX = e.clientX;
  };
  const endDrag = () => { dragX = null; };

  const renderTiles = (clone: boolean) =>
    tiles.map((p, i) => (
      <a
        key={`${clone ? "c" : "o"}-${p.name}`}
        className={`strip-tile ${tints[i % tints.length]}`}
        href={p.live}
        target="_blank"
        rel="noreferrer"
        aria-hidden={clone || undefined}
        tabIndex={clone ? -1 : undefined}
        draggable={false}
      >
        <span className="strip-art"><Motif name={p.motif} /></span>
        <span className="strip-meta">
          <span className="strip-name">{p.name}</span>
          <span className="strip-tags">{p.tags[0]}</span>
        </span>
      </a>
    ));

  return (
    <section className="strip-section" aria-label="Selected projects">
      <div
        className="strip-viewport"
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
      >
        <div className="strip-track" ref={trackRef}>
          {renderTiles(false)}
          {renderTiles(true)}
        </div>
      </div>
      <p className="strip-hint">scroll to browse</p>
    </section>
  );
}
