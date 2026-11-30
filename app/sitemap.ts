import type { MetadataRoute } from "next";
import { PROJECTS, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/work", "/contact"].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: new Date(),
  }));
  const projects = PROJECTS.map((p) => ({ url: `${SITE.url}/work/${p.slug}`, lastModified: new Date() }));
  return [...pages, ...projects];
}
