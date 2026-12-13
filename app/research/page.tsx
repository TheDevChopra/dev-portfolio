import type { Metadata } from "next";
import { DocList, KindTabs, LibraryHeader } from "@/components/library/DocList";
import { KINDS, getDocs } from "@/lib/library";

export const metadata: Metadata = {
  title: "Research",
  description: "Research papers by Dev Chopra on AI-native products, agentic workflows, trust and design systems.",
  alternates: { canonical: "/research" },
};

export default function Page() {
  const meta = KINDS.find((k) => k.kind === "research")!;
  const docs = getDocs("research");
  return (
    <main className="pb-24">
      <LibraryHeader eyebrow={`${meta.label} · ${docs.length}`} title={<>Papers, <span className="font-serif font-normal italic text-cobalt">properly sourced.</span></>} intro={meta.blurb} />
      <div className="mx-auto max-w-6xl px-6">
        <KindTabs active="research" />
        <div className="mt-10"><DocList docs={docs} /></div>
      </div>
    </main>
  );
}
