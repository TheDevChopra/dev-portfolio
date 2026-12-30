import type { MetadataRoute } from "next";
import { SITE_URL, PROFILE_UPDATED, work } from "@/content/profile";
import { KINDS, docUrl, getLibrary } from "@/lib/library";
import { MIN_ANSWERS, allAnswers, liveTopics, topicUrl } from "@/lib/topics";

export default function sitemap(): MetadataRoute.Sitemap {
  // Real content dates, not the build date: lastmod that always says "today" teaches crawlers to ignore it.
  const docs = getLibrary();
  const newest = (kind?: string) => docs.filter((d) => !kind || d.kind === kind).map((d) => d.published).sort().at(-1) ?? PROFILE_UPDATED;
  const latest = [newest(), PROFILE_UPDATED].sort().at(-1)!;
  return [
    { url: SITE_URL, lastModified: latest, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/about`, lastModified: PROFILE_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/writing`, lastModified: newest(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/topics`, lastModified: newest(), changeFrequency: "daily", priority: 0.8 },
    ...(allAnswers().length >= MIN_ANSWERS ? [{ url: `${SITE_URL}/answers`, lastModified: newest(), changeFrequency: "daily" as const, priority: 0.8 }] : []),
    ...liveTopics().map(({ topic, docs: td }) => ({ url: `${SITE_URL}${topicUrl(topic)}`, lastModified: td.map((d) => d.published).sort().at(-1), changeFrequency: "daily" as const, priority: 0.7 })),
    ...KINDS.map((k) => ({ url: `${SITE_URL}/${k.kind}`, lastModified: newest(k.kind), changeFrequency: "weekly" as const, priority: 0.7 })),
    ...work.map((c) => ({ url: `${SITE_URL}/work/${c.slug}`, lastModified: PROFILE_UPDATED, priority: 0.6 })),
    ...docs.map((d) => ({ url: `${SITE_URL}${docUrl(d)}`, lastModified: d.updated ?? d.published, priority: d.kind === "research" ? 0.7 : 0.6 })),
  ];
}
