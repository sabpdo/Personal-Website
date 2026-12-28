import Link from "next/link";
import { featured, profile } from "@/lib/content";
import { Arrow, Motif, Sprig } from "@/components/Drawings";

const tints = ["tint-green", "tint-wood", "tint-moss"];

// Landing fits exactly one viewport: nav + intro + selected work, no vertical scroll.
export default function Home() {
  return (
    <div className="home one-screen">
      <div className="wrap home-hero">
        <section className="hero">
          <div className="hero-text">
            <p className="eyebrow reveal in">Software Engineer · Meta · New York</p>
            <h1 className="hero-name">Sabrina Do</h1>
            <p className="hero-intro">
              {profile.intro}{" "}
              <span className="script-note hero-script">mostly chasing good light</span>
            </p>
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
      </div>

      <section className="wrap home-work" aria-label="Selected work">
        <h2 className="section-label">Selected work</h2>
        <div className="home-work-grid">
          {featured.slice(0, 3).map((p, i) => (
            <a
              key={p.name}
              className="home-work-card"
              href={p.live}
              target="_blank"
              rel="noreferrer"
            >
              <span className={`home-work-art ${tints[i % tints.length]}`}>
                <Motif name={p.motif} />
              </span>
              <span className="home-work-body">
                <span className="home-work-name">
                  {p.name} <Arrow />
                </span>
                <span className="home-work-desc">{p.description}</span>
                <span className="home-work-tags">{p.tags.join(" · ")}</span>
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
