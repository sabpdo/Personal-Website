import type { Metadata } from "next";
import { earlier, featured, profile, type Project } from "@/lib/content";
import { Arrow, Motif, Sprig } from "@/components/Drawings";

export const metadata: Metadata = {
  title: "Portfolio — Sabrina Do",
  description: "Projects by Sabrina Do: Baking Hub, Photography, Lightroom, and earlier work.",
};

const tints = ["tint-green", "tint-wood", "tint-moss", "tint-cream"];
function Card({ p, i }: { p: Project; i: number }) {
  const inner = (
    <>
      <span className={`card-art ${tints[i % tints.length]}`}><Motif name={p.motif} /></span>
      <span className="card-meta">
        <span className="card-name">{p.name}{p.note && <span className="row-note">{p.note}</span>}</span>
        <span className="card-tags">{p.tags.join(" · ")}</span>
      </span>
      <span className="card-desc">{p.description}</span>
    </>
  );
  return (
    <article className="card reveal">
      {p.live ? <a className="card-link" href={p.live} target="_blank" rel="noreferrer">{inner}</a> : <div className="card-link">{inner}</div>}
      {p.github && <a className="card-gh" href={p.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a>}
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
            Current products first, then earlier projects. <span className="script-note">the fun stuff is in here too</span> More hackathon work on{" "}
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
        <div className="cards">
          {featured.map((p, i) => <Card p={p} i={i} key={p.name} />)}
        </div>
      </section>

      <section className="section">
        <h2 className="section-label reveal">Earlier</h2>
        <div className="cards cards-small">
          {earlier.map((p, i) => <Card p={p} i={i + 1} key={p.name} />)}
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
