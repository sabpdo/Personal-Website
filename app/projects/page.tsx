import type { Metadata } from "next";
import { earlier, featured, profile } from "@/lib/content";
import ProjectList from "@/components/ProjectList";
import SiteNav, { SiteFooter } from "@/components/SiteNav";

export const metadata: Metadata = {
  title: "Projects — Sabrina Do",
  description: "Projects by Sabrina Do: Baking Hub, Darkroom, Photography, and earlier work.",
};

export default function Projects() {
  return (
    <>
      <SiteNav />
      <div className="wrap page projects-page">
        <header className="page-head">
          <h1>Projects</h1>
        </header>
        <section className="section">
          <h2 className="section-label">Current</h2>
          <ProjectList projects={featured} />
        </section>
        <section className="section">
          <h2 className="section-label">Earlier</h2>
          <ProjectList projects={earlier} startIndex={featured.length} />
        </section>
        <p className="panel-foot">
          <a href={profile.devpost} target="_blank" rel="noreferrer">Devpost</a>
        </p>
      </div>
      <SiteFooter />
    </>
  );
}
