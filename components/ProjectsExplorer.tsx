"use client";
import { useMemo, useState } from "react";
import ProjectList from "@/components/ProjectList";
import type { Project } from "@/lib/content";

const FILTERS = ["All", "Current", "Research", "Hackathon", "Coursework", "Community", "Live site"] as const;
type Filter = (typeof FILTERS)[number];
const CURRENT = new Set(["baking-hub", "photography", "darkroom", "glasses-inventory"]);
const RESEARCH = new Set(["palimpzest", "triangle-completion", "podiguard"]);
const COURSEWORK = new Set(["leftover-love", "decaf-compiler", "echo-of-the-dead"]);
const COMMUNITY = new Set(["wi-eecs-invoice", "women-in-eecs-website", "pigeon", "qstack", "plume", "hackmit-dayof", "blueprint-splash", "glasses-inventory"]);
function matches(p: Project, f: Filter) {
  if (f === "All") return true;
  if (f === "Live site") return !!p.live;
  if (f === "Current") return CURRENT.has(p.slug);
  if (f === "Research") return RESEARCH.has(p.slug);
  if (f === "Coursework") return COURSEWORK.has(p.slug);
  if (f === "Community") return COMMUNITY.has(p.slug);
  return /hack|treehacks/i.test(p.badge ?? "");
}
export default function ProjectsExplorer({ highlighted, best, rest, all }: { highlighted: Project[]; best: Project[]; rest: Project[]; all: Project[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const filtering = query.trim() !== "" || filter !== "All";
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return all.filter((p) => matches(p, filter) && (!q || [p.name, p.description, p.longDescription ?? "", p.badge ?? "", ...p.tags, ...(p.highlights ?? [])].join(" ").toLowerCase().includes(q)));
  }, [all, query, filter]);
  return (
    <>
      <div className="project-tools" role="search">
        <label className="project-search">
          <span className="sr-only">Search projects</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects or tools" />
        </label>
        {FILTERS.map((f) => (
          <button key={f} type="button" className={`project-filter${filter === f ? " is-on" : ""}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
        ))}
        {filtering && <button type="button" className="project-filter" onClick={() => { setQuery(""); setFilter("All"); }}>Clear</button>}
      </div>
      {filtering ? (
        <section className="section">
          <h2 className="section-label" role="status" aria-live="polite">{results.length === 1 ? "1 project" : `${results.length} projects`}</h2>
          {results.length ? <ProjectList projects={results} variant="text" /> : <p className="project-empty">Nothing matches. Try a tool like TypeScript, or clear the search.</p>}
        </section>
      ) : (
        <>
          <section className="section highlighted-section" aria-label="Highlighted projects">
            <h2 className="section-label">Highlighted</h2>
            <ProjectList projects={highlighted} highlighted />
          </section>
          <section className="section"><ProjectList projects={best} /></section>
          <section className="section">
            <h2 className="section-label">More</h2>
            <ProjectList projects={rest} startIndex={best.length} variant="text" />
          </section>
        </>
      )}
    </>
  );
}
