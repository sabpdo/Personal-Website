"use client";
import Link from "next/link";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="wrap page error-page">
      <h1>Something went wrong</h1>
      <p>This page did not load. Try again, or go to the regular site.</p>
      <p className="error-actions">
        <button type="button" className="btn btn-solid" onClick={reset}>Retry</button>
        <Link href="/home" className="btn btn-line">Home</Link>
        <Link href="/projects" className="btn btn-line">Projects</Link>
        <Link href="/resume" className="btn btn-line">Resume</Link>
      </p>
    </div>
  );
}
