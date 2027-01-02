import type { MetadataRoute } from "next";

// Home-screen / install metadata. Icons are the same brand mark as the
// header and favicon; maskable variants are full-bleed with the glyph
// inside the safe zone so Android circle/squircle masks never clip it.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sabrina Do",
    short_name: "Sabrina Do",
    description:
      "I'm a software engineer at Instagram (Meta) in New York. I grew up in SoCal and studied computer science at MIT.",
    id: "/home",
    start_url: "/home",
    scope: "/",
    display: "standalone",
    background_color: "#faf6ec",
    theme_color: "#1d3a26",
    icons: [
      { src: "/icon-192.png?v=3", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png?v=3", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/maskable-192.png?v=3", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/maskable-512.png?v=3", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
