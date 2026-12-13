import type { MetadataRoute } from "next";
import { SITE_URL, work } from "@/content/profile";
import { KINDS, docUrl, getLibrary } from "@/lib/library";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString().slice(0, 10);
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/writing`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    ...KINDS.map((k) => ({ url: `${SITE_URL}/${k.kind}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...work.map((c) => ({ url: `${SITE_URL}/work/${c.slug}`, lastModified: now, priority: 0.6 })),
    ...getLibrary().map((d) => ({ url: `${SITE_URL}${docUrl(d)}`, lastModified: d.published, priority: d.kind === "research" ? 0.7 : 0.6 })),
  ];
}
