import type { Metadata } from "next";
import Link from "next/link";
import { LibraryHeader } from "@/components/library/DocList";
import { SITE_URL } from "@/content/profile";
import { KINDS, docUrl } from "@/lib/library";
import { MIN_ANSWERS, allAnswers, liveTopics, topicsOf } from "@/lib/topics";
import { JsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Questions directory: growth, GTM, AI search and AI agents",
  description: "Every question answered on devchopra.life, grouped by topic and linked straight to the answer: growth, go-to-market, SEO and AI search, AI agents, pricing and hiring.",
  alternates: { canonical: "/answers" },
  robots: allAnswers().length < MIN_ANSWERS ? { index: false, follow: true } : undefined,
};

export default function Answers() {
  const answers = allAnswers();
  const groups = liveTopics()
    .map(({ topic }) => ({ topic, items: answers.filter((a) => topicsOf(a.doc)[0]?.slug === topic.slug) }))
    .filter((g) => g.items.length > 0);
  const placed = new Set(groups.flatMap((g) => g.items.map((a) => a.question)));
  const rest = answers.filter((a) => !placed.has(a.question));
  if (rest.length) groups.push({ topic: { slug: "more", name: "More questions", intro: "", categories: [], tags: [] }, items: rest });

  return (
    <main className="pb-24">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/answers#page`,
        url: `${SITE_URL}/answers`,
        name: "Questions directory",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: { "@id": `${SITE_URL}/#person` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: answers.length,
          itemListElement: answers.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.question, url: `${SITE_URL}${docUrl(a.doc)}#${a.anchor}` })),
        },
      }} />
      <LibraryHeader
        eyebrow={`Questions · ${answers.length} answered`}
        title={<>Ask a question, <span className="text-mute">get the answer</span></>}
        intro="Every question the library answers, grouped by topic. Each link goes straight to the section that answers it, with sources."
      />
      <div className="mx-auto max-w-6xl px-6">
        <nav aria-label="Topics on this page" className="flex flex-wrap gap-2">
          {groups.map((g) => (
            <a key={g.topic.slug} href={`#${g.topic.slug}`} className="rounded-full bg-card px-4 py-2 text-sm ring-1 ring-line transition-shadow duration-200 hover:ring-ink/30">
              {g.topic.name} <span className="text-mute">· {g.items.length}</span>
            </a>
          ))}
        </nav>
        <div className="mt-12 divide-y divide-line border-y border-line">
          {groups.map((g) => (
            <section key={g.topic.slug} id={g.topic.slug} className="grid scroll-mt-28 gap-6 py-12 md:grid-cols-[220px_1fr] md:gap-12">
              <h2 className="text-2xl font-semibold tracking-tight">
                {g.topic.slug === "more" ? g.topic.name : <Link href={`/topics/${g.topic.slug}`} className="transition-colors duration-200 hover:text-soft">{g.topic.name}</Link>}
              </h2>
              <div className="space-y-10">
                {[...new Set(g.items.map((a) => a.doc))].map((doc) => (
                  <div key={docUrl(doc)}>
                    <p className="text-sm text-mute">
                      {KINDS.find((k) => k.kind === doc.kind)?.singular} · <Link href={docUrl(doc)} className="transition-colors duration-200 hover:text-ink">{doc.title}</Link>
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {g.items.filter((a) => a.doc === doc).map((a) => (
                        <li key={a.question}>
                          <Link href={`${docUrl(a.doc)}#${a.anchor}`} className="text-lg leading-snug transition-colors duration-200 hover:text-soft">{a.question}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
