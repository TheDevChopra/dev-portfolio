import type { Metadata } from "next";
import { DocList, KindTabs, LibraryHeader } from "@/components/library/DocList";
import { KINDS, docUrl, getDocs } from "@/lib/library";
import { JsonLd, collectionSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Case studies",
  description: "Case studies by Dev Chopra: TapQR, Veena, BuildWithDev, Hublix, TripPilot AI and more.",
  alternates: { canonical: "/case-studies" },
};

export default function Page() {
  const meta = KINDS.find((k) => k.kind === "case-studies")!;
  const docs = getDocs("case-studies");
  return (
    <main className="pb-24">
      <JsonLd data={collectionSchema(`${meta.label} by Dev Chopra`, `/case-studies`, docs.map((d) => ({ title: d.title, url: docUrl(d) })))} />
      <LibraryHeader eyebrow={`${meta.label} · ${docs.length}`} title={<>The work, <span className="font-serif font-normal italic text-cobalt">labelled honestly.</span></>} intro={meta.blurb} />
      <div className="mx-auto max-w-6xl px-6">
        <KindTabs active="case-studies" />
        <div className="mt-10"><DocList docs={docs} /></div>
      </div>
    </main>
  );
}
