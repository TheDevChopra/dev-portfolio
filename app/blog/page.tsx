import type { Metadata } from "next";
import { DocList, KindTabs, LibraryHeader } from "@/components/library/DocList";
import { KINDS, getDocs } from "@/lib/library";

export const metadata: Metadata = {
  title: "Blog",
  description: "Blog posts by Dev Chopra on growth, go-to-market and building products: shorter notes from the work, for founders and early teams.",
  alternates: { canonical: "/blog" },
};

export default function Page() {
  const meta = KINDS.find((k) => k.kind === "blog")!;
  const docs = getDocs("blog");
  return (
    <main className="pb-24">
      <LibraryHeader eyebrow={`${meta.label} · ${docs.length}`} title={<>Notes <span className="font-serif font-normal italic text-cobalt">from the build.</span></>} intro={meta.blurb} />
      <div className="mx-auto max-w-6xl px-6">
        <KindTabs active="blog" />
        <div className="mt-10"><DocList docs={docs} /></div>
      </div>
    </main>
  );
}
