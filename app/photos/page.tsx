import type { Metadata } from "next";
import Strip from "@/components/Strip";
import { Arrow } from "@/components/Drawings";

export const metadata: Metadata = {
  title: "Photos — Sabrina Do",
  description:
    "Photographs by Sabrina Do.",
};

export default function Photos() {
  return (
    <div className="photos-page">
      <header className="wrap page-head photos-head">
        <div>
          <h1 className="photos-title">Photos</h1>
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
