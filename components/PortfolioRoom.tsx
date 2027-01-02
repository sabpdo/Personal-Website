"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import BrandMark from "@/components/BrandMark";

// The 3D room is the homepage, but Three.js, the room textures and the
// WebGL context itself load only after Enter (or on a return visit in
// the same session). The gate below is plain HTML, so a phone that
// takes the Regular site exit never downloads or starts the room.
const Darkroom = dynamic(() => import("@/components/Darkroom"), {
  ssr: false,
  loading: () => (
    <div className="darkroom" role="status" aria-label="Loading the 3D room">
      <div className="darkroom-loading"><span>Darkroom</span><i /></div>
    </div>
  ),
});
// The regular site is only needed for reduced-motion / no-WebGL
// visitors, so it stays out of the gate's bundle too.
const HomeContent = dynamic(() => import("@/components/HomeContent"), { ssr: false });

const INTRO =
  "I'm a software engineer at Instagram (Meta) in New York. I grew up in SoCal and studied computer science at MIT.";

export default function PortfolioRoom() {
  const router = useRouter();
  const [webglFailed, setWebglFailed] = useState(false);
  const [reduced, setReduced] = useState<boolean | null>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Returning in the same session (or arriving with a hash) skips the
  // gate: that visitor already chose the room once.
  useEffect(() => {
    try {
      if (sessionStorage.getItem("darkroom-entered") === "1" || window.location.hash) setEntered(true);
    } catch {
      if (window.location.hash) setEntered(true);
    }
  }, []);

  const enter = () => {
    try { sessionStorage.setItem("darkroom-entered", "1"); } catch { /* private mode */ }
    track("room_enter");
    setEntered(true);
  };
  // Warm the chunk on a clear intent signal from a fine pointer or
  // keyboard focus, never on touch scroll-by or page load.
  const warm = () => { void import("@/components/Darkroom"); };

  if (webglFailed || reduced) return <HomeContent roomFallback={webglFailed} />;

  return (
    <div className="site-room">
      {entered && reduced === false && (
        <Darkroom onContact={() => router.push("/home#contact")} onFail={() => setWebglFailed(true)} />
      )}

      {/* The intro is the page's one h1 and its crawlable summary.
          Behind the gate it is visually hidden (the gate carries the
          same words); in the room it becomes the corner title. */}
      <div className={entered ? "room-intro" : "room-intro is-gated"}>
        <h1 style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <BrandMark size={44} />
          <span>Sabrina Do</span>
        </h1>
        <p>{INTRO}</p>
      </div>

      {!entered && (
        <div className="darkroom-start">
          <div className="darkroom-start-inner">
            <div className="darkroom-start-mark" aria-hidden="true"><BrandMark size={72} /></div>
            <p className="darkroom-start-kicker">Darkroom</p>
            <p className="darkroom-start-title" aria-hidden="true">Sabrina Do</p>
            <p className="darkroom-start-sub">Software Engineer at Instagram (Meta) · MIT · New York</p>
            <p className="darkroom-start-intro">{INTRO} Outlined objects in the room are clickable.</p>
            <div className="darkroom-start-actions">
              <button type="button" className="darkroom-enter" onClick={enter}
                onPointerEnter={(e) => { if (e.pointerType === "mouse") warm(); }} onFocus={warm}>
                Enter
              </button>
              <a className="darkroom-start-regular" href="/home" onClick={() => track("room_regular_site")}>
                Regular site
              </a>
            </div>
          </div>
        </div>
      )}

      <noscript>
        <style>{`.darkroom-loading, .room-intro, .room-controls, .darkroom-start { display: none; }`}</style>
        <section className="room-noscript" aria-label="About Sabrina Do">
          <h2>Sabrina Do</h2>
          <p>{INTRO}</p>
          <p>
            Highlighted projects: <a href="/projects/darkroom">Darkroom</a>,{" "}
            <a href="/projects/podiguard">PodiGuard</a>, and{" "}
            <a href="/projects/palimpzest">Palimpzest</a>.
          </p>
          <nav aria-label="Site">
            <a href="/home">Regular site</a>
            <a href="/projects">Projects</a>
            <a href="/resume">Resume</a>
            <a href="/home#contact">Contact</a>
            <a href="mailto:sabpdo@gmail.com">sabpdo@gmail.com</a>
          </nav>
        </section>
      </noscript>

      {/* Rendered only once entered: no inert-but-visible flash of
          controls behind the gate. */}
      {entered && (
        <nav className="room-controls" aria-label="Site">
          <Link href="/home" onClick={() => track("room_regular_site")}>Regular site</Link>
          <Link href="/projects" onClick={() => track("room_destination", { destination: "projects" })}>Projects</Link>
          <Link href="/resume" onClick={() => track("room_destination", { destination: "resume" })}>Resume</Link>
          <a href="https://sabrina-photography.vercel.app" target="_blank" rel="noreferrer">
            Photos<span className="sr-only"> (opens in new tab)</span>
          </a>
          <Link href="/home#contact" onClick={() => track("room_destination", { destination: "contact" })}>Contact</Link>
        </nav>
      )}
    </div>
  );
}
