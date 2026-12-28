import type { MetadataRoute } from "next";
import { allProjects } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://sabrina-do.vercel.app";
  const paths = [
    "",
    "/projects",
    "/resume",
    "/room",
    "/home",
    ...allProjects.map((p) => `/projects/${p.slug}`),
  ];
  return paths.map((path) => ({ url: `${base}${path}` }));
}
