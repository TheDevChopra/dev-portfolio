import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { work, profile } from "@/content/profile";
import { getDoc } from "@/lib/library";
import { BeforeAfter } from "@/components/BeforeAfter";

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const w = work.find((x) => x.slug === slug);
  return w ? { title: `${w.name} · project overview`, description: w.summary, alternates: { canonical: `/work/${w.slug}` } } : {};
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = work.find((x) => x.slug === slug);
  if (!w) notFound();
  const tone = w.tone === "blue" ? "bg-ink text-paper" : w.tone === "ink" ? "bg-ink text-paper" : "bg-card text-ink border border-line";
  const rows = [["The problem", w.problem], ["The approach", w.approach], ["What exists", w.built]];
  return (
    <main className="mx-auto max-w-5xl px-6 pt-36 pb-28">
      <Link href="/#work" className="text-sm text-mute hover:text-ink">← All work</Link>
      <div className={`mt-8 rounded-[32px] p-8 md:p-14 ${tone}`}>
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs opacity-80 ring-1 ring-current/10">{w.kind} · {w.year}</span>
        <p className="mt-14 whitespace-pre-line font-serif text-[clamp(2.8rem,7vw,5.5rem)] leading-[1]">{w.headline}</p>
        <h1 className="mt-12 text-2xl font-semibold tracking-tight md:text-3xl">{w.name}</h1>
        <p className="mt-2 max-w-2xl text-lg opacity-70">{w.summary}</p>
        {w.metric && (
          <p className="mt-10 flex items-end gap-4"><span className="text-6xl font-semibold tracking-[-0.04em] md:text-7xl">{w.metric.value}</span><span className="pb-2 opacity-70">{w.metric.label}</span></p>
        )}
      </div>
      <div className="mt-10 grid gap-3 sm:grid-cols-2">
        <div className="rounded-3xl border border-line bg-card p-6"><p className="text-sm text-mute">Role</p><p className="mt-2 font-medium">{w.role}</p></div>
        <div className="rounded-3xl border border-line bg-card p-6"><p className="text-sm text-mute">Focus</p><p className="mt-2 font-medium">{w.tags.join(" · ")}</p></div>
      </div>
      <dl className="mt-10 divide-y divide-line border-y border-line">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-2 py-9 md:grid-cols-[200px_1fr]">
            <dt className="text-sm text-mute">{k}</dt>
            <dd className="text-lg leading-relaxed">{v}</dd>
          </div>
        ))}
      </dl>
      {w.compare && (
        <section className="mt-20">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Before and after</h2>
          <p className="mt-3 text-mute">Drag across each picture to compare.</p>
          <div className="mt-8 space-y-14">{w.compare.map((c) => <BeforeAfter key={c.title} {...c} />)}</div>
        </section>
      )}
      {w.film && (
        <figure className="mt-14">
          <video controls playsInline preload="none" poster={w.film.poster} aria-label={w.film.title} className="aspect-video w-full rounded-3xl bg-black">
            <source src={w.film.src} type="video/mp4" />
          </video>
          <figcaption className="mt-3 max-w-2xl"><span className="font-medium">{w.film.title}.</span> <span className="text-mute">{w.film.note}</span></figcaption>
        </figure>
      )}
      {w.system && (
        <section className="mt-20">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{w.system.title}</h2>
          <p className="mt-3 max-w-2xl text-mute">{w.system.intro}</p>
          <dl className="mt-8 grid gap-3 sm:grid-cols-2">
            {w.system.parts.map((p) => (
              <div key={p.name} className="rounded-3xl border border-line bg-card p-6"><dt className="font-medium">{p.name}</dt><dd className="mt-2 leading-relaxed text-mute">{p.what}</dd></div>
            ))}
          </dl>
        </section>
      )}
      {(() => {
        const cs = getDoc("case-studies", w.slug === "creator-economy" ? "creator-economy-thread" : w.slug);
        return cs ? (
          <Link href={`/case-studies/${cs.slug}`} className="mt-12 flex items-center justify-between gap-6 rounded-3xl bg-ink p-8 text-paper transition hover:bg-cobalt">
            <span>
              <span className="block text-sm text-white/60">Full case study · {cs.minutes} min read</span>
              <span className="mt-2 block text-xl font-semibold tracking-tight">{cs.title}</span>
            </span>
            <ArrowUpRight className="h-6 w-6 shrink-0" />
          </Link>
        ) : null;
      })()}
      {w.links && (
        <div className="mt-10 flex flex-wrap gap-3">
          {w.links.map((l) => (
            <a key={l.href} href={l.href} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-5 py-2.5 text-sm font-medium hover:border-ink/30">
              {l.label} <ArrowUpRight className="h-4 w-4" />
            </a>
          ))}
        </div>
      )}
      <a href={profile.bookingUrl} className="mt-14 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 font-medium text-paper hover:bg-cobalt">
        Want this for your team? Get Dev <ArrowUpRight className="h-4 w-4" />
      </a>
    </main>
  );
}
