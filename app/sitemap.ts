import type { MetadataRoute } from "next";
import { allProjects } from "@/lib/content";

// One canonical home (/) only: /home and /room are alternate entrances
// to the same site and canonicalize to /. No lastModified: a single
// hardcoded date on every URL is fabricated freshness.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://sabrina-do.vercel.app";
  return [
    { url: `${base}/`, priority: 1 },
    { url: `${base}/projects`, priority: 0.9 },
    { url: `${base}/resume`, priority: 0.8 },
    ...allProjects.map((p) => ({ url: `${base}/projects/${p.slug}`, priority: 0.6 })),
  ];
}
