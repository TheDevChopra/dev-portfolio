import { getLibrary, type Doc } from "@/lib/library";

/**
 * The topic directory. Every library piece joins each topic whose categories or tags it carries,
 * so one post can sit in two topics. A topic page is only built once it has MIN_DOCS pieces,
 * so the site never ships near-empty directory pages.
 */
export type Topic = {
  slug: string;
  name: string;
  /** One or two plain sentences: what the topic covers and who it helps. Shown on the page and in meta. */
  intro: string;
  categories: string[];
  tags: string[];
};

export const MIN_DOCS = 3;
/** /answers is kept out of search indexes until it lists this many questions, so it never ships thin. */
export const MIN_ANSWERS = 20;

export const TOPICS: Topic[] = [
  {
    slug: "growth-and-gtm",
    name: "Growth and GTM",
    intro: "How early teams find users, position a product and build a go-to-market engine that compounds: channels, activation, distribution and the operating rhythm behind them.",
    categories: ["Growth and GTM", "Growth and product"],
    tags: ["growth", "gtm", "growth-marketing", "distribution", "positioning", "sales", "experimentation", "activation", "retention", "go-to-market"],
  },
  {
    slug: "seo-and-ai-search",
    name: "SEO and AI search",
    intro: "Search after AI answers: Google core updates, AI Overviews and AI Mode, getting cited by ChatGPT, Perplexity and Claude, and what still sends clicks to a website.",
    categories: ["SEO and AI search", "AI search and GEO"],
    tags: ["seo", "aeo", "geo", "ai-search", "google", "search"],
  },
  {
    slug: "ai-agents",
    name: "AI agents and automation",
    intro: "What new models and agents actually change for small teams: where they save hours in growth and GTM work, where they fail, and how to run them safely.",
    categories: ["AI", "AI and automation", "AI agents"],
    tags: ["agents", "ai-agents", "automation", "ai-native", "human-in-the-loop", "claude-code", "anthropic", "openai", "llm"],
  },
  {
    slug: "pricing",
    name: "Pricing and monetisation",
    intro: "How software and AI companies charge in practice: seats, usage, outcomes and the hybrids in between, with the research behind each model.",
    categories: ["Pricing"],
    tags: ["pricing", "monetisation", "monetization", "revenue"],
  },
  {
    slug: "hiring-growth-talent",
    name: "Hiring growth talent",
    intro: "Hiring a growth marketer, GTM engineer or head of growth: what the roles do, what to look for, what to pay attention to and when each one makes sense.",
    categories: ["Hiring"],
    tags: ["hiring", "careers", "gtm-engineer"],
  },
  {
    slug: "product-and-design",
    name: "Product and design",
    intro: "Product strategy, research and interface design for AI-native products: validating ideas, designing under uncertainty and building trust into the interface.",
    categories: ["Design", "Product strategy", "Product management", "Research and validation", "Product and design"],
    tags: ["design", "product-management", "product-strategy", "prototyping", "ux", "trust", "accessibility"],
  },
  {
    slug: "building-in-public",
    name: "Building in public",
    intro: "Shipping many small products in the open, what a public build record proves, and how a personal brand works as distribution.",
    categories: ["Building in public"],
    tags: ["build-in-public", "personal-brand", "portfolio"],
  },
];

const norm = (s: string) => s.toLowerCase().trim();

export function topicsOf(d: Pick<Doc, "category" | "tags">): Topic[] {
  const tags = new Set(d.tags.map(norm));
  const cat = norm(d.category);
  // The topic named by the category comes first, so it's the one shown as the post's main topic.
  const byCat = TOPICS.filter((t) => t.categories.some((c) => norm(c) === cat));
  const byTag = TOPICS.filter((t) => !byCat.includes(t) && t.tags.some((x) => tags.has(x)));
  return [...byCat, ...byTag];
}

export function docsInTopic(slug: string): Doc[] {
  const t = TOPICS.find((x) => x.slug === slug);
  if (!t) return [];
  return getLibrary().filter((d) => topicsOf(d).some((x) => x.slug === slug));
}

/** Topics big enough to have their own page, largest first. */
export function liveTopics(): { topic: Topic; docs: Doc[] }[] {
  return TOPICS.map((topic) => ({ topic, docs: docsInTopic(topic.slug) }))
    .filter((x) => x.docs.length >= MIN_DOCS)
    .sort((a, b) => b.docs.length - a.docs.length);
}

export const topicUrl = (t: Pick<Topic, "slug">) => `/topics/${t.slug}`;

/** Other pieces that share the most topics and tags with this one, newest first on ties. */
export function relatedDocs(d: Doc, n = 3): Doc[] {
  const mine = new Set(topicsOf(d).map((t) => t.slug));
  const tags = new Set(d.tags.map(norm));
  return getLibrary()
    .filter((x) => !(x.kind === d.kind && x.slug === d.slug))
    .map((x) => ({
      x,
      score: topicsOf(x).filter((t) => mine.has(t.slug)).length * 2 + x.tags.filter((t) => tags.has(norm(t))).length,
    }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score || b.x.published.localeCompare(a.x.published))
    .slice(0, n)
    .map((s) => s.x);
}

/** Every question the library answers: H2s that end in a question mark, linked to their section. */
export type Answer = { question: string; doc: Doc; anchor: string };
export function allAnswers(): Answer[] {
  const out: Answer[] = [];
  const seen = new Set<string>();
  for (const doc of getLibrary()) {
    for (const h of doc.toc) {
      const q = h.text.replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').trim();
      if (!q.endsWith("?")) continue;
      const key = norm(q);
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ question: q, doc, anchor: h.id });
    }
  }
  return out;
}
