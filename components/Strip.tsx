"use client";
import { useRef, useState } from "react";
import { stripPhotos, type StripPhoto } from "@/lib/content";
import { Arrow } from "@/components/Drawings";

// Editorial photo strip: native horizontal scroll with snap on touch,
// arrow controls on desktop. No auto-drift.
function Tile({ p, i }: { p: StripPhoto; i: number }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <a
      className="strip-tile"
      href={p.href}
      target="_blank"
      rel="noreferrer"
      draggable={false}
      aria-label={`${p.caption}, ${p.location} — view in ${p.section} on the photography site`}
    >
      <span
        className={`strip-art${loaded ? " is-loaded" : ""}`}
        style={{ backgroundImage: `url(${p.blur})` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.src}
          alt={`${p.caption} — ${p.location}`}
          width={p.w}
          height={p.h}
          loading={i < 3 ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(false)}
          ref={(el) => { if (el?.complete && el.naturalWidth > 0) setLoaded(true); }}
        />
      </span>
      <span className="strip-meta">
        <span className="strip-index">{String(i + 1).padStart(2, "0")}</span>
        <span className="strip-name">{p.caption}</span>
        <span className="strip-tags">{p.location}</span>
      </span>
    </a>
  );
}

export default function Strip() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const scrollByTile = (dir: 1 | -1) => {
    const el = viewportRef.current;
    if (!el) return;
    const tile = el.querySelector<HTMLElement>(".strip-tile");
    const step = tile ? tile.offsetWidth + 22 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };
  return (
    <section className="strip-section" aria-label="Selected photographs">
      <div className="strip-viewport" ref={viewportRef}>
        {stripPhotos.map((p, i) => (
          <Tile key={p.src} p={p} i={i} />
        ))}
      </div>
      <div className="wrap strip-controls">
        <p className="strip-hint">Swipe or scroll to browse</p>
        <div className="strip-btns">
          <button type="button" className="strip-btn strip-btn-prev" onClick={() => scrollByTile(-1)} aria-label="Previous photographs">
            <Arrow />
          </button>
          <button type="button" className="strip-btn" onClick={() => scrollByTile(1)} aria-label="Next photographs">
            <Arrow />
          </button>
        </div>
      </div>
    </section>
  );
}
