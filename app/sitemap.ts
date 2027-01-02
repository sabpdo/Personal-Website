import type { MetadataRoute } from "next";
import { allProjects } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://sabrina-do.vercel.app";
  const lastModified = new Date("2027-01-01");
  return [
    { url: `${base}/`, lastModified, priority: 1 },
    { url: `${base}/home`, lastModified, priority: 0.9 },
    { url: `${base}/projects`, lastModified, priority: 0.9 },
    { url: `${base}/resume`, lastModified, priority: 0.8 },
    ...allProjects.map((p) => ({ url: `${base}/projects/${p.slug}`, lastModified, priority: 0.6 })),
  ];
}
