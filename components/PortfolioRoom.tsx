"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { earlier, featured, profile } from "@/lib/content";
import ProjectList from "@/components/ProjectList";

const Darkroom = dynamic(() => import("@/components/Darkroom"), {
  ssr: false,
  loading: () => <div className="darkroom"><div className="darkroom-loading"><span>Darkroom</span><i /></div></div>,
});

export default function PortfolioRoom() {
  const [mode, setMode] = useState<"room" | "list">("room");
  return (
    <div className={mode === "room" ? "portfolio-room-page" : "wrap page"}>
      <header className={mode === "room" ? "wrap portfolio-room-head" : "page-head"}>
        <h1>Portfolio</h1>
        <div className="portfolio-mode" role="group" aria-label="Portfolio view">
          <button type="button" className={mode === "room" ? "is-on" : ""} onClick={() => setMode("room")}>Room</button>
          <button type="button" className={mode === "list" ? "is-on" : ""} onClick={() => setMode("list")}>List</button>
          <a href={profile.devpost} target="_blank" rel="noreferrer">Devpost</a>
        </div>
      </header>
      {mode === "room" ? <Darkroom /> : (
        <>
          <section className="section">
            <h2 className="section-label">Current</h2>
            <ProjectList projects={featured} />
          </section>
          <section className="section">
            <h2 className="section-label">Earlier</h2>
            <ProjectList projects={earlier} startIndex={featured.length} />
          </section>
        </>
      )}
    </div>
  );
}
