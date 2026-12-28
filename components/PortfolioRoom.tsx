"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { earlier, featured, profile } from "@/lib/content";
import ProjectList from "@/components/ProjectList";
import ResumeContent from "@/components/ResumeContent";

const Darkroom = dynamic(() => import("@/components/Darkroom"), {
  ssr: false,
  loading: () => <div className="darkroom"><div className="darkroom-loading"><span>Darkroom</span><i /></div></div>,
});

type Panel = "none" | "list" | "resume" | "contact";

export default function PortfolioRoom() {
  const [panel, setPanel] = useState<Panel>("none");
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const openPanel = useCallback((p: Panel) => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setPanel(p);
    if (p === "resume" || p === "list") {
      window.history.replaceState(null, "", `#${p}`);
    }
  }, []);

  const closePanel = useCallback(() => {
    setPanel("none");
    window.history.replaceState(null, "", window.location.pathname);
    lastFocus.current?.focus?.();
  }, []);

  // Direct links: /#resume and /#list open the matching overlay.
  useEffect(() => {
    if (window.location.hash === "#resume") setPanel("resume");
    else if (window.location.hash === "#list") setPanel("list");
  }, []);

  useEffect(() => {
    if (panel === "none") return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      // A project modal on top handles its own Escape.
      if (e.key === "Escape" && !document.querySelector(".detail-modal")) closePanel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panel, closePanel]);

  return (
    <div className="site-room">
      <Darkroom onResume={() => openPanel("resume")} onContact={() => openPanel("contact")} />

      <div className="room-intro">
        <h1>Sabrina Do</h1>
        <p>Software Engineer at Meta · MIT · New York</p>
      </div>

      <nav className="room-controls" aria-label="Site">
        <button type="button" onClick={() => openPanel("list")}>List</button>
        <button type="button" onClick={() => openPanel("resume")}>Resume</button>
        <a href="https://sabrina-photography.vercel.app" target="_blank" rel="noreferrer">Photos</a>
        <button type="button" onClick={() => openPanel("contact")}>Contact</button>
      </nav>

      {panel === "list" && (
        <div className="room-panel" role="dialog" aria-modal="true" aria-label="Projects">
          <div className="wrap page room-panel-inner">
            <header className="page-head">
              <h2 className="panel-title">Portfolio</h2>
              <button ref={closeRef} type="button" className="btn btn-line panel-close" onClick={closePanel}>
                Room
              </button>
            </header>
            <section className="section">
              <h3 className="section-label">Current</h3>
              <ProjectList projects={featured} />
            </section>
            <section className="section">
              <h3 className="section-label">Earlier</h3>
              <ProjectList projects={earlier} startIndex={featured.length} />
            </section>
            <p className="panel-foot">
              <a href={profile.devpost} target="_blank" rel="noreferrer">Devpost</a>
            </p>
          </div>
        </div>
      )}

      {panel === "resume" && (
        <div className="room-panel" role="dialog" aria-modal="true" aria-label="Resume">
          <div className="wrap page room-panel-inner">
            <div className="panel-top">
              <button ref={closeRef} type="button" className="btn btn-line panel-close" onClick={closePanel}>
                Room
              </button>
            </div>
            <ResumeContent />
          </div>
        </div>
      )}

      {panel === "contact" && (
        <div className="room-contact-backdrop" onClick={closePanel}>
          <div
            className="room-contact"
            role="dialog"
            aria-modal="true"
            aria-label="Contact"
            onClick={(e) => e.stopPropagation()}
          >
            <button ref={closeRef} type="button" className="detail-close" onClick={closePanel} aria-label="Close">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4 L16 16 M16 4 L4 16" /></svg>
            </button>
            <h2>Contact</h2>
            <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
            <p><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></p>
            <p><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
          </div>
        </div>
      )}
    </div>
  );
}
