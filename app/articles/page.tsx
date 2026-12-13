import type { Metadata } from "next";
import { DocList, KindTabs, LibraryHeader } from "@/components/library/DocList";
import { KINDS, getDocs } from "@/lib/library";

export const metadata: Metadata = {
  title: "Articles",
  description: "Articles by Dev Chopra on product management, growth, activation, design and AI: arguments with sources, written for founders and product teams.",
  alternates: { canonical: "/articles" },
};

export default function Page() {
  const meta = KINDS.find((k) => k.kind === "articles")!;
  const docs = getDocs("articles");
  return (
    <main className="pb-24">
      <LibraryHeader eyebrow={`${meta.label} · ${docs.length}`} title={<>Arguments, <span className="font-serif font-normal italic text-cobalt">with receipts.</span></>} intro={meta.blurb} />
      <div className="mx-auto max-w-6xl px-6">
        <KindTabs active="articles" />
        <div className="mt-10"><DocList docs={docs} /></div>
      </div>
    </main>
  );
}
