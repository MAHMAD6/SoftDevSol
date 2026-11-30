import type { MetadataRoute } from "next";
import { COMPANY_LINKS, LEGAL_LINKS, NAV_LINKS, SERVICES, SITE } from "@/lib/site";
import { POSTS } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = [
    "",
    ...NAV_LINKS.map((l) => l.href),
    ...COMPANY_LINKS.map((l) => l.href),
    ...LEGAL_LINKS.map((l) => l.href),
    ...SERVICES.map((s) => `/services/${s.slug}`),
  ];
  return [
    ...Array.from(new Set(paths)).map((path) => ({ url: `${SITE.url}${path}`, lastModified: now })),
    ...POSTS.map((p) => ({ url: `${SITE.url}/insights/${p.slug}`, lastModified: new Date(p.date) })),
  ];
}
