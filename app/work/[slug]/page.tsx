import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, profile } from "@/content/profile";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  return c ? { title: `${c.title}: case study`, description: c.summary, alternates: { canonical: `/work/${c.slug}` } } : {};
}

export default async function Work({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) notFound();
  const rows = [["The problem", c.problem], ["The insight", c.insight], ["What we built", c.solution], ["How", c.execution], ["Result", c.result]];
  return (
    <main className="mx-auto max-w-4xl px-6 pt-36 pb-24">
      <Link href="/#work" className="text-sm text-mute hover:text-paper">← All work</Link>
      <p className="mt-10 font-mono text-xs uppercase tracking-widest text-signal">{c.client}</p>
      <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight md:text-6xl">{c.title}</h1>
      <div className="mt-12 flex items-end gap-6 border-y border-line py-10">
        <p className="font-serif text-7xl italic text-signal md:text-8xl">{c.metric.value}</p>
        <p className="pb-3 text-mute">{c.metric.label}</p>
      </div>
      <dl className="mt-6 divide-y divide-line">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-2 py-8 md:grid-cols-[200px_1fr]">
            <dt className="font-mono text-xs uppercase tracking-widest text-mute">{k}</dt>
            <dd className="text-lg leading-relaxed">{v}</dd>
          </div>
        ))}
      </dl>
      <a href={profile.bookingUrl} className="mt-12 inline-block rounded-full bg-signal px-7 py-4 font-medium text-ink hover:bg-paper">
        Want results like this? Book a call →
      </a>
    </main>
  );
}
