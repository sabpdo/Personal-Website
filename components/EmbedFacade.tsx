"use client";
import { useState } from "react";

// Click-to-load facade: Google/YouTube embeds are heavy and set
// third-party cookies, so nothing loads until the visitor asks.
// YouTube goes through the no-cookie host.
export default function EmbedFacade({ src, title }: { src: string; title: string }) {
  const [loaded, setLoaded] = useState(false);
  const embedSrc = src.replace("https://www.youtube.com/embed/", "https://www.youtube-nocookie.com/embed/");
  if (!loaded) {
    return (
      <button type="button" className="embed-facade" onClick={() => setLoaded(true)}
        aria-label={`Load ${title}`}>
        <span className="embed-facade-play" aria-hidden="true">
          <svg viewBox="0 0 48 48"><path d="M18 14l16 10-16 10z" /></svg>
        </span>
        <span>{title}</span>
        <span className="embed-facade-note">Loads only when you tap</span>
      </button>
    );
  }
  return (
    <iframe src={embedSrc} title={title} loading="lazy"
      sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
  );
}
