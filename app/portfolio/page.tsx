import type { Metadata } from "next";
import { earlier, featured, profile } from "@/lib/content";
import { Arrow, Sprig } from "@/components/Drawings";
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
          <p className="eyebrow">Portfolio</p>
          <h1>Things I&rsquo;ve built</h1>
          <p className="page-sub">
            Current products first, then earlier projects. Hover to preview, click to open.{" "}
            <span className="script-note">the fun stuff is in here too</span> More hackathon work on{" "}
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
        <ProjectList projects={featured} />
      </section>

      <section className="section">
        <h2 className="section-label reveal">Earlier</h2>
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
