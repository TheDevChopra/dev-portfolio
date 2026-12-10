import type { MetadataRoute } from "next";
import { SITE_URL, caseStudies } from "@/content/profile";
import { getPosts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    { url: `${SITE_URL}/about`, priority: 0.9 },
    { url: `${SITE_URL}/writing`, priority: 0.8 },
    ...caseStudies.map((c) => ({ url: `${SITE_URL}/work/${c.slug}`, priority: 0.7 })),
    ...getPosts().map((p) => ({ url: `${SITE_URL}/writing/${p.slug}`, lastModified: p.date, priority: 0.6 })),
  ];
}
