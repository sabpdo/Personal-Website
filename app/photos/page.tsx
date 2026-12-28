import type { Metadata } from "next";
import Strip from "@/components/Strip";
import { Arrow } from "@/components/Drawings";
import { stripPhotos } from "@/lib/content";

export const metadata: Metadata = {
  title: "Photos — Sabrina Do",
  description:
    "Selected photographs by Sabrina Do. Swipe or scroll to browse; each photograph links to the full photography portfolio.",
};

export default function Photos() {
  return (
    <div className="photos-page">
      <header className="wrap page-head photos-head">
        <div>
          <p className="eyebrow"><span className="num">01</span>Photography</p>
          <h1 className="photos-title">Photos</h1>
          <p className="photos-sub">
            {stripPhotos.length} selected photographs. Each one links to its chapter in
            the full portfolio.
          </p>
        </div>
        <a
          className="btn btn-line"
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
