"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import HomeContent from "@/components/HomeContent";

// The 3D room (and Three.js) loads only when /room is opened.
const Darkroom = dynamic(() => import("@/components/Darkroom"), {
  ssr: false,
  loading: () => <div className="darkroom"><div className="darkroom-loading"><span>Darkroom</span><i /></div></div>,
});

export default function PortfolioRoom() {
  const router = useRouter();
  const [webglFailed, setWebglFailed] = useState(false);

  // WebGL missing or failed: show the normal site, never an error page.
  if (webglFailed) return <HomeContent roomFallback />;

  return (
    <div className="site-room">
      <Darkroom
        onResume={() => router.push("/resume")}
        onContact={() => router.push("/#contact")}
        onFail={() => setWebglFailed(true)}
      />

      <div className="room-intro">
        <h1>Sabrina Do</h1>
        <p>Software Engineer at Meta · MIT · New York</p>
      </div>

      <nav className="room-controls" aria-label="Site">
        <Link href="/">Home</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/resume">Resume</Link>
        <a href="https://sabrina-photography.vercel.app">Photos</a>
        <Link href="/#contact">Contact</Link>
      </nav>
    </div>
  );
}
