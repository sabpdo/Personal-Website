"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import HomeContent from "@/components/HomeContent";

// The 3D room is the homepage; Three.js loads only here and on /room.
const Darkroom = dynamic(() => import("@/components/Darkroom"), {
  ssr: false,
  loading: () => <div className="darkroom"><div className="darkroom-loading"><span>Darkroom</span><i /></div></div>,
});

export default function PortfolioRoom() {
  const router = useRouter();
  const [webglFailed, setWebglFailed] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => { setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  // WebGL missing or failed: show the normal site, never an error page.
  if (webglFailed || reduced) return <HomeContent roomFallback={webglFailed} />;

  return (
    <div className="site-room">
      <Darkroom
        onContact={() => router.push("/home#contact")}
        onFail={() => setWebglFailed(true)}
      />

      <div className="room-intro">
        <h1>Sabrina Do</h1>
        <p>I&apos;m a software engineer at Instagram (Meta) in New York. I grew up in SoCal and studied computer science at MIT.</p>
      </div>

      {/* No-JS / crawler fallback: the room needs JavaScript and WebGL,
          so the plain facts and links are server-rendered here too.
          With JS on, <noscript> never renders and the room is unchanged. */}
      <noscript>
        <section className="room-noscript" aria-label="About Sabrina Do">
          <h2>Sabrina Do</h2>
          <p>I&apos;m a software engineer at Instagram (Meta) in New York. I grew up in SoCal and studied computer science at MIT.</p>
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

      <nav className="room-controls" aria-label="Site">
        <Link href="/home" onClick={() => track("room_regular_site")}>Regular site</Link>
        <Link href="/projects" onClick={() => track("room_destination", { destination: "projects" })}>Projects</Link>
        <Link href="/resume" onClick={() => track("room_destination", { destination: "resume" })}>Resume</Link>
        <a href="https://sabrina-photography.vercel.app">Photos</a>
        <Link href="/home#contact" onClick={() => track("room_destination", { destination: "contact" })}>Contact</Link>
      </nav>
    </div>
  );
}
