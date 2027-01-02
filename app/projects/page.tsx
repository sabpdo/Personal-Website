import type { Metadata } from "next";
import { allProjects, profile } from "@/lib/content";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import SiteNav, { SiteFooter } from "@/components/SiteNav";

export const metadata: Metadata = {
  alternates: { canonical: "/projects" },
  title: "Projects — Sabrina Do",
  description: "Projects by Sabrina Do: Baking Hub, Darkroom, Photography Portfolio, and earlier work.",
};

const HIGHLIGHTED = ["darkroom", "podiguard", "palimpzest"];
const highlighted = HIGHLIGHTED.map((slug) => allProjects.find((p) => p.slug === slug)!).filter(Boolean);
// Highlighted projects appear only in the Highlighted section:
// they are not repeated in the grid below or in More (Dec 29).
const BEST = ["baking-hub", "fitz", "golden-book", "photography"];
const best = BEST.map((slug) => allProjects.find((p) => p.slug === slug)!).filter(Boolean);
const rest = allProjects.filter((p) => !BEST.includes(p.slug) && !HIGHLIGHTED.includes(p.slug));

export default function Projects() {
  return (
    <>
      <SiteNav />
      <div className="wrap page projects-page">
        <header className="page-head">
          <h1>Projects</h1>
        </header>
        <ProjectsExplorer highlighted={highlighted} best={best} rest={rest} all={allProjects} />
        <p className="panel-foot">
          <a href={profile.devpost} target="_blank" rel="noreferrer">Devpost<span className="sr-only"> (opens in new tab)</span></a>
        </p>
      </div>
      <SiteFooter />
    </>
  );
}
