import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DocList, KindTabs, LibraryHeader } from "@/components/library/DocList";
import { KINDS, docUrl, getDocs, type Doc } from "@/lib/library";
import { liveTopics, topicUrl, topicsOf } from "@/lib/topics";
import { JsonLd, collectionSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Blog: growth, GTM, AI search and AI agents news, answered",
  description: "Dev Chopra's blog: the week's growth, go-to-market, AI search and AI agent news, answered for founders and early teams. Sourced, dated, and new posts most days.",
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/feed.xml" } },
};

const month = (d: Doc) => new Date(d.published).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

export default function Page() {
  const meta = KINDS.find((k) => k.kind === "blog")!;
  const docs = getDocs("blog");
  const [lead, ...rest] = docs;
  const live = new Set(liveTopics().map((t) => t.topic.slug));
  const months: { name: string; docs: Doc[] }[] = [];
  for (const d of rest) {
    const m = month(d);
    if (months.at(-1)?.name !== m) months.push({ name: m, docs: [] });
    months.at(-1)!.docs.push(d);
  }

  return (
    <main className="pb-24">
      <JsonLd data={collectionSchema(`${meta.label} by Dev Chopra`, `/blog`, docs.map((d) => ({ title: d.title, url: docUrl(d) })))} />
      <LibraryHeader
        eyebrow={`${meta.label} · ${docs.length} posts`}
        title={<>The news, <span className="text-mute">answered</span></>}
        intro="What changed this week in growth, go-to-market, AI search and AI agents, and what a founder or early team should do about it. Every post is sourced and dated."
      />
      <div className="mx-auto max-w-6xl px-6">
        <KindTabs active="blog" />
        <nav aria-label="Blog topics" className="mt-4 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm text-mute">By topic</span>
          {liveTopics().map(({ topic }) => {
            const n = docs.filter((d) => topicsOf(d).some((t) => t.slug === topic.slug)).length;
            return n > 0 ? (
              <Link key={topic.slug} href={topicUrl(topic)} className="rounded-full bg-card px-4 py-2 text-sm ring-1 ring-line transition-shadow duration-200 hover:ring-ink/30">
                {topic.name} <span className="text-mute">· {n}</span>
              </Link>
            ) : null;
          })}
          <Link href="/answers" className="rounded-full bg-card px-4 py-2 text-sm ring-1 ring-line transition-shadow duration-200 hover:ring-ink/30">Questions directory</Link>
        </nav>

        {lead && (
          <Link href={docUrl(lead)} className="group mt-10 grid gap-6 rounded-3xl bg-ink p-8 text-paper transition-colors duration-200 hover:bg-soft md:grid-cols-[1fr_auto] md:p-12">
            <div>
              <p className="text-sm text-white/50">
                Latest · <time dateTime={lead.published}>{lead.dateLabel}</time> · {lead.minutes} min read
                {topicsOf(lead).filter((t) => live.has(t.slug))[0] && <> · {topicsOf(lead).filter((t) => live.has(t.slug))[0].name}</>}
              </p>
              <h2 className="mt-4 max-w-3xl text-balance text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold leading-[1.08] tracking-[-0.03em]">{lead.title}</h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-white/60">{lead.description}</p>
            </div>
            <ArrowUpRight className="hidden h-6 w-6 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:block" />
          </Link>
        )}

        {months.map((m) => (
          <section key={m.name} className="mt-14">
            <h2 className="font-mono text-sm text-mute">{m.name} · {m.docs.length}</h2>
            <div className="mt-4"><DocList docs={m.docs} /></div>
          </section>
        ))}
      </div>
    </main>
  );
}
