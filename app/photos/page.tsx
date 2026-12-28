import type { Metadata } from "next";
import Strip from "@/components/Strip";
import { Arrow } from "@/components/Drawings";

export const metadata: Metadata = {
  title: "Photos — Sabrina Do",
  description:
    "Selected photographs by Sabrina Do. Drag or scroll to browse; each photograph links to the full photography portfolio.",
};

// One-viewport strip experience: compact header + endless photo strip.
export default function Photos() {
  return (
    <div className="photos-page one-screen">
      <header className="wrap photos-head">
        <div>
          <p className="eyebrow">Photography</p>
          <h1 className="photos-title">
            Photos <span className="script-note photos-script">mostly chasing good light</span>
          </h1>
        </div>
        <a
          className="text-link photos-full-link"
          href="https://sabrina-photography.vercel.app"
          target="_blank"
          rel="noreferrer"
        >
          Full portfolio <Arrow />
        </a>
      </header>
      <Strip />
    </div>
  );
}
