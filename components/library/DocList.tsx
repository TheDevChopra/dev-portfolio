import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { KINDS, STATUS_LABEL, docUrl, type Doc } from "@/lib/library";

export function DocList({ docs, showKind = false }: { docs: Doc[]; showKind?: boolean }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {docs.map((d) => (
        <Link key={docUrl(d)} href={docUrl(d)} className="group grid gap-3 py-8 md:grid-cols-[170px_1fr_auto] md:gap-10">
          <div className="text-sm text-mute">
            <time dateTime={d.published}>{d.dateLabel}</time>
            <p className="mt-1">{d.minutes} min read</p>
          </div>
          <div>
            <p className="flex flex-wrap gap-2 text-xs">
              {showKind && <span className="rounded-full bg-cobalt px-2.5 py-0.5 text-white">{KINDS.find((k) => k.kind === d.kind)?.singular}</span>}
              {d.category && <span className="rounded-full bg-card px-2.5 py-0.5 ring-1 ring-line">{d.category}</span>}
              {d.kind === "case-studies" && STATUS_LABEL[d.status] && <span className="rounded-full bg-card px-2.5 py-0.5 text-mute ring-1 ring-line">{STATUS_LABEL[d.status]}</span>}
            </p>
            <h2 className="mt-3 text-2xl font-semibold leading-snug tracking-tight transition group-hover:text-cobalt">{d.title}</h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-mute">{d.description}</p>
          </div>
          <ArrowUpRight className="hidden h-5 w-5 text-mute transition group-hover:rotate-45 group-hover:text-cobalt md:block" />
        </Link>
      ))}
    </div>
  );
}

export function LibraryHeader({ eyebrow, title, intro }: { eyebrow: string; title: React.ReactNode; intro: string }) {
  return (
    <header className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-6 pt-36 pb-12 md:pt-44">
        <p className="flex items-center gap-2 text-sm text-mute"><span className="h-1.5 w-1.5 rounded-full bg-cobalt" />{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-[clamp(2.8rem,7vw,6rem)] font-semibold leading-[0.95] tracking-[-0.05em]">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">{intro}</p>
      </div>
    </header>
  );
}

export function KindTabs({ active }: { active?: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Link href="/writing" className={`rounded-full px-4 py-2 text-sm transition ${!active ? "bg-ink text-paper" : "bg-card ring-1 ring-line hover:ring-ink/30"}`}>Everything</Link>
      {KINDS.map((k) => (
        <Link key={k.kind} href={`/${k.kind}`} className={`rounded-full px-4 py-2 text-sm transition ${active === k.kind ? "bg-ink text-paper" : "bg-card ring-1 ring-line hover:ring-ink/30"}`}>{k.label}</Link>
      ))}
    </div>
  );
}
