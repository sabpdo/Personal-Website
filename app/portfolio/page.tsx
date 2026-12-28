import type { Metadata } from "next";
import { earlier, featured, profile, type Project } from "@/lib/content";
import { Arrow, Motif, Sprig } from "@/components/Drawings";

export const metadata: Metadata = {
  title: "Portfolio — Sabrina Do",
  description: "Projects by Sabrina Do: Baking Hub, Photography, Lightroom, and earlier work.",
};

function Row({ p }: { p: Project }) {
  return (
    <article className="row reveal">
      <Motif name={p.motif} />
      <div className="row-main">
        <h3>
          {p.live ? (
            <a href={p.live} target="_blank" rel="noreferrer" className="row-title">
              {p.name}
            </a>
          ) : (
            p.name
          )}
          {p.note && <span className="row-note">{p.note}</span>}
        </h3>
        <p>{p.description}</p>
        <p className="tags">{p.tags.join("  ·  ")}</p>
      </div>
      <div className="row-links">
        {p.live && (
          <a href={p.live} target="_blank" rel="noreferrer">Live</a>
        )}
        {p.github && (
          <a href={p.github} target="_blank" rel="noreferrer">GitHub</a>
        )}
      </div>
    </article>
  );
}

export default function Portfolio() {
  return (
    <div className="wrap page">
      <header className="page-head">
        <div>
          <p className="eyebrow">Portfolio</p>
          <h1>Things I&rsquo;ve built</h1>
          <p className="page-sub">
            Current products first, then earlier projects. More hackathon work on{" "}
            <a href={profile.devpost} target="_blank" rel="noreferrer" className="inline-link">
              Devpost
            </a>
            .
          </p>
        </div>
        <Sprig className="head-sprig" />
      </header>

      <section className="section">
        <h2 className="section-label reveal">Current</h2>
        <div className="rows">
          {featured.map((p) => (
            <Row p={p} key={p.name} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-label reveal">Earlier</h2>
        <div className="rows rows-compact">
          {earlier.map((p) => (
            <Row p={p} key={p.name} />
          ))}
        </div>
      </section>

      <p className="page-foot reveal">
        Code for most current projects is on{" "}
        <a href={profile.github} target="_blank" rel="noreferrer" className="inline-link">
          GitHub
        </a>{" "}
        <Arrow />
      </p>
    </div>
  );
}
