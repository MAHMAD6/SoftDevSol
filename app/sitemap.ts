import type { MetadataRoute } from "next";
import { PROJECTS, SERVICES, SITE } from "@/lib/site";
import { POSTS } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = [
    "",
    "/about",
    "/services",
    "/work",
    "/insights",
    "/careers",
    "/contact",
    "/privacy",
    "/terms",
    ...SERVICES.map((s) => `/services/${s.slug}`),
    ...PROJECTS.map((p) => `/work/${p.slug}`),
  ];
  return [
    ...paths.map((path) => ({ url: `${SITE.url}${path}`, lastModified: now })),
    ...POSTS.map((p) => ({ url: `${SITE.url}/insights/${p.slug}`, lastModified: new Date(p.date) })),
  ];
}
