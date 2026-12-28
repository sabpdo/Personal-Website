import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://sabrina-do.vercel.app";
  return ["", "/portfolio", "/photos", "/resume"].map((path) => ({
    url: `${base}${path}`,
  }));
}
