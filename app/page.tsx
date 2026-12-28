import Link from "next/link";
import { featured, profile } from "@/lib/content";
import Strip from "@/components/Strip";
import { Arrow, Hills, Motif, Sprig } from "@/components/Drawings";

export default function Home() {
  return (
    <>
    <div className="wrap">
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow reveal in">Software Engineer · Meta · New York</p>
          <h1 className="hero-name">Sabrina Do</h1>
          <p className="hero-intro">{profile.intro} <span className="script-note hero-script">mostly chasing good light</span></p>
          <div className="hero-actions">
            <Link className="btn btn-solid" href="/portfolio">
              View portfolio <Arrow />
            </Link>
            <Link className="btn btn-line" href="/resume">
              Resume
            </Link>
          </div>
          <p className="hero-links">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <span aria-hidden="true">·</span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
        <Sprig className="hero-sprig" />
      </section>

      <Hills className="hero-hills" />
      </div>
      <Strip />
      <div className="wrap">

      <section className="section">
        <div className="section-head reveal">
          <h2>Featured work</h2>
          <Link className="text-link" href="/portfolio">
            All projects <Arrow />
          </Link>
        </div>
        <div className="rows">
          {featured.slice(0, 3).map((p) => (
            <article className="row reveal" key={p.name}>
              <Motif name={p.motif} />
              <div className="row-main">
                <h3>
                  <a href={p.live} target="_blank" rel="noreferrer" className="row-title">
                    {p.name}
                  </a>
                </h3>
                <p>{p.description}</p>
                <p className="tags">{p.tags.join("  ·  ")}</p>
              </div>
              <div className="row-links">
                <a href={p.live} target="_blank" rel="noreferrer">Live</a>
                {p.github && (
                  <a href={p.github} target="_blank" rel="noreferrer">GitHub</a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section about-strip reveal">
        <h2>About</h2>
        <p>
          MIT B.S. in Computer Science and Engineering (2026), now building at Meta in
          New York. Before that: founding engineer at Harmonie Health, and internships at
          Instagram, InKeep, Nasdaq, and NASA. Outside work I photograph, bake, and run.
        </p>
        <p className="about-links">
          <Link className="text-link" href="/resume">Full resume <Arrow /></Link>
          <a className="text-link" href={profile.devpost} target="_blank" rel="noreferrer">
            Devpost <Arrow />
          </a>
        </p>
      </section>
    </div>
    </>
  );
}
