import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LibraryHeader } from "@/components/library/DocList";
import { docUrl, getLibrary } from "@/lib/library";
import { allAnswers, liveTopics, topicUrl } from "@/lib/topics";
import { JsonLd, collectionSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Topics: growth, GTM, AI search and AI agents",
  description: "Every research paper, article, case study and blog post by Dev Chopra, sorted by topic: growth and GTM, SEO and AI search, AI agents, pricing, hiring and product.",
  alternates: { canonical: "/topics" },
};

export default function Topics() {
  const topics = liveTopics();
  const total = getLibrary().length;
  return (
    <main className="pb-24">
      <JsonLd data={collectionSchema("Topics on devchopra.life", "/topics", topics.map(({ topic }) => ({ title: topic.name, url: topicUrl(topic) })))} />
      <LibraryHeader
        eyebrow={`Topics · ${topics.length} topics · ${total} pieces`}
        title={<>Find it <span className="text-mute">by topic</span></>}
        intro="The whole library, sorted by what it is about. One piece can sit in two topics. For a list of every question answered here, open the questions directory."
      />
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-4 md:grid-cols-2">
          {topics.map(({ topic, docs }) => (
            <section key={topic.slug} className="flex flex-col rounded-3xl border border-line bg-card p-8">
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-2xl font-semibold tracking-tight">
                  <Link href={topicUrl(topic)} className="transition-colors duration-200 hover:text-soft">{topic.name}</Link>
                </h2>
                <p className="font-mono text-sm text-mute tabular-nums">{docs.length}</p>
              </div>
              <p className="mt-3 leading-relaxed text-mute">{topic.intro}</p>
              <ul className="mt-6 space-y-3 border-t border-line pt-6">
                {docs.slice(0, 4).map((d) => (
                  <li key={docUrl(d)}>
                    <Link href={docUrl(d)} className="leading-snug transition-colors duration-200 hover:text-soft">{d.title}</Link>
                  </li>
                ))}
              </ul>
              <Link href={topicUrl(topic)} className="mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-medium">
                All {docs.length} on {topic.name.toLowerCase()} <ArrowUpRight className="h-4 w-4" />
              </Link>
            </section>
          ))}
        </div>
        <Link href="/answers" className="mt-4 flex items-center justify-between gap-6 rounded-3xl bg-ink p-8 text-paper transition-colors duration-200 hover:bg-soft">
          <span>
            <span className="block text-2xl font-semibold tracking-tight">Questions directory</span>
            <span className="mt-1 block text-white/60">{allAnswers().length} questions about growth, GTM, AI search and AI agents, each linked to its answer</span>
          </span>
          <ArrowUpRight className="h-5 w-5 shrink-0" />
        </Link>
      </div>
    </main>
  );
}
