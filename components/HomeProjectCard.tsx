"use client";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/lib/content";
export default function HomeProjectCard({ p, fallback }: { p: Project; fallback: { src: string; alt: string } }) {
  const [active, setActive] = useState(false);
  const shots = p.shots?.length ? p.shots : [fallback];
  return (
    <Link href={`/projects/${p.slug}`} className="home-project-card"
      onPointerEnter={(e) => { if (e.pointerType === "mouse" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) setActive(true); }}
      onPointerLeave={() => setActive(false)}
      onFocus={() => { if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setActive(true); }}
      onBlur={() => setActive(false)}>
      <span className="home-project-shot">
        {(active ? shots : shots.slice(0, 1)).map((s, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={s.src} src={s.src} srcSet={s.src.startsWith("/projects/") ? `${s.src.replace(".svg", "-640.svg")} 640w, ${s.src} 960w` : undefined} sizes="(max-width: 700px) 92vw, 380px" alt={i === 0 ? s.alt : ""} width={960} height={600} loading="lazy" decoding="async" className="tour-frame" style={{ animationDelay: `${i * 2.4}s` }} />
        ))}
      </span>
      <span className="home-project-name">{p.name}</span>
      <span className="home-project-desc">{p.description}</span>
      {p.badge && <span className="project-badge">{p.badge}</span>}
      <span className="home-project-tags">{p.tags.join(" · ")}</span>
    </Link>
  );
}
