import type { MetadataRoute } from "next";
import { allProjects } from "@/lib/content";

// One canonical home (/home, the regular site) only: / is the 3D room
// gate and /room its alternate entrance; both canonicalize to /home so
// crawlers index the crawlable page, not the WebGL gate. No
// lastModified: a single hardcoded date on every URL is fabricated
// freshness.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://sabrina-do.vercel.app";
  return [
    { url: `${base}/home`, priority: 1 },
    { url: `${base}/projects`, priority: 0.9 },
    { url: `${base}/resume`, priority: 0.8 },
    ...allProjects.map((p) => ({ url: `${base}/projects/${p.slug}`, priority: 0.6 })),
  ];
}
