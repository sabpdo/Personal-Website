"use client";
import { useMemo, useState } from "react";
import ProjectList from "@/components/ProjectList";
import type { Project } from "@/lib/content";

export default function ProjectsExplorer({ highlighted, best, rest, all }: { highlighted: Project[]; best: Project[]; rest: Project[]; all: Project[] }) {
  const [query, setQuery] = useState("");
  const [liveOnly, setLiveOnly] = useState(false);
  const filtering = query.trim() !== "" || liveOnly;
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return all.filter((p) => (!liveOnly || p.live) && (!q || [p.name, p.description, p.badge ?? "", ...p.tags].join(" ").toLowerCase().includes(q)));
  }, [all, query, liveOnly]);
  return (
    <>
      <div className="project-tools" role="search">
        <label className="project-search">
          <span className="sr-only">Search projects</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects or tools" />
        </label>
        <button type="button" className={`project-filter${liveOnly ? " is-on" : ""}`} aria-pressed={liveOnly} onClick={() => setLiveOnly((v) => !v)}>Live site</button>
        {filtering && <button type="button" className="project-filter" onClick={() => { setQuery(""); setLiveOnly(false); }}>Clear</button>}
      </div>
      {filtering ? (
        <section className="section" aria-live="polite">
          <h2 className="section-label">{results.length === 1 ? "1 project" : `${results.length} projects`}</h2>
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
