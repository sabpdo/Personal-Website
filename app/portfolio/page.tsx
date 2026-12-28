import type { Metadata } from "next";
import { earlier, featured, profile } from "@/lib/content";
import { Arrow } from "@/components/Drawings";
import ProjectList from "@/components/ProjectList";

export const metadata: Metadata = {
  title: "Portfolio — Sabrina Do",
  description: "Projects by Sabrina Do: Baking Hub, Photography, Lightroom, and earlier work.",
};

export default function Portfolio() {
  return (
    <div className="wrap page">
      <header className="page-head">
        <div>
          <p className="eyebrow"><span className="num">01</span>Portfolio</p>
          <h1>Things I&rsquo;ve built</h1>
          <p className="page-sub">
            Current products first, then earlier projects. Hover to preview; select a
            project to open it. More hackathon work is on{" "}
            <a href={profile.devpost} target="_blank" rel="noreferrer" className="inline-link">
              Devpost
            </a>
            .
          </p>
        </div>
      </header>

      <section className="section">
        <h2 className="section-label reveal"><span className="num">01</span>Current<span className="count">{String(featured.length).padStart(2, "0")}</span></h2>
        <ProjectList projects={featured} />
      </section>

      <section className="section">
        <h2 className="section-label reveal"><span className="num">02</span>Earlier<span className="count">{String(earlier.length).padStart(2, "0")}</span></h2>
        <ProjectList projects={earlier} startIndex={featured.length} />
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
