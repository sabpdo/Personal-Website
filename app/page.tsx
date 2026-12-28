import Link from "next/link";
import { profile } from "@/lib/content";
import Strip from "@/components/Strip";
import { Arrow, Sprig } from "@/components/Drawings";

// Landing fits exactly one viewport: nav + intro + photo strip, no vertical scroll.
export default function Home() {
  return (
    <div className="home">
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
      <Strip />
    </div>
  );
}
