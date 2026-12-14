import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DocList, KindTabs, LibraryHeader } from "@/components/library/DocList";
import { KINDS, docUrl, getDocs, getLibrary } from "@/lib/library";
import { JsonLd, collectionSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Library: research, articles, case studies",
  description: "Everything Dev Chopra has written: research papers, articles, case studies and blog posts on product, growth, design and AI.",
  alternates: { canonical: "/writing" },
};

export default function Library() {
  const all = getLibrary();
  const words = all.reduce((n, d) => n + d.words, 0);
  return (
    <main className="pb-24">
      <JsonLd data={collectionSchema("The library of Dev Chopra", "/writing", all.map((d) => ({ title: d.title, url: docUrl(d) })))} />
      <LibraryHeader
        eyebrow={`Library · ${all.length} pieces · ${Math.round(words / 1000)}k words`}
        title={<>The library. <span className="font-serif font-normal italic text-cobalt">Read the thinking.</span></>}
        intro="Research papers, articles, case studies and notes on product, growth, design and AI. Sourced, dated and labelled for what they are."
      />
      <div className="mx-auto max-w-6xl px-6">
        <KindTabs />
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {KINDS.map((k) => {
            const n = getDocs(k.kind).length;
            return (
              <Link key={k.kind} href={`/${k.kind}`} className="group flex flex-col justify-between rounded-3xl border border-line bg-card p-7 transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(12,12,13,.25)]">
                <div className="flex items-start justify-between">
                  <p className="text-5xl font-semibold tracking-[-0.05em]">{n}</p>
                  <ArrowUpRight className="h-5 w-5 text-mute transition group-hover:rotate-45 group-hover:text-cobalt" />
                </div>
                <div className="mt-10">
                  <p className="text-lg font-semibold tracking-tight group-hover:text-cobalt">{k.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-mute">{k.blurb}</p>
                </div>
              </Link>
            );
          })}
        </div>
        <h2 className="mt-20 text-sm text-mute">Latest</h2>
        <div className="mt-4"><DocList docs={all} showKind /></div>
      </div>
    </main>
  );
}
