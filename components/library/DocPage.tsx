import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SITE_URL, profile } from "@/content/profile";
import { JsonLd, personId } from "@/lib/schema";
import { KINDS, STATUS_LABEL, docByUrl, docUrl, getDoc, getDocs, type Kind } from "@/lib/library";
import { relatedDocs, topicUrl, topicsOf, liveTopics } from "@/lib/topics";
import { ReadingProgress } from "./ReadingProgress";

export function docParams(kind: Kind) {
  return getDocs(kind).map((d) => ({ slug: d.slug }));
}

export async function docMetadata(kind: Kind, params: Promise<{ slug: string }>): Promise<Metadata> {
  const d = getDoc(kind, (await params).slug);
  if (!d) return {};
  let title = d.seoTitle;
  if (title.length > 60) title = title.split(/[:—]/)[0].trim();
  if (title.length > 60) title = title.slice(0, 57).replace(/\s+\S*$/, "") + "…";
  const full = title.length <= 46 ? `${title} · Dev Chopra` : title;
  const description = d.description.length > 160 ? d.description.slice(0, 157).replace(/\s+\S*$/, "") + "…" : d.description;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: docUrl(d) },
    authors: [{ name: profile.name, url: SITE_URL }],
    keywords: d.tags,
    openGraph: { type: "article", title: d.title, description: d.description, publishedTime: d.published, authors: [profile.name], tags: d.tags, url: docUrl(d) },
    twitter: { card: "summary_large_image", title: d.title, description: d.description },
  };
}

export async function DocPage({ kind, params }: { kind: Kind; params: Promise<{ slug: string }> }) {
  const d = getDoc(kind, (await params).slug);
  if (!d) notFound();
  const meta = KINDS.find((k) => k.kind === kind)!;
  const url = `${SITE_URL}${docUrl(d)}`;
  const related = d.related.map(docByUrl).filter(Boolean).slice(0, 3);
  const more = related.length ? related : relatedDocs(d, 3);
  const live = new Set(liveTopics().map((t) => t.topic.slug));
  const topics = topicsOf(d).filter((t) => live.has(t.slug));
  const schemaType = kind === "research" ? "ScholarlyArticle" : kind === "blog" ? "BlogPosting" : "Article";

  return (
    <main className="pb-24">
      <ReadingProgress />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": schemaType,
            "@id": `${url}#article`,
            headline: d.title,
            description: d.description,
            abstract: d.abstract,
            datePublished: d.published,
            dateModified: d.updated ?? d.published,
            wordCount: d.words,
            timeRequired: `PT${d.minutes}M`,
            keywords: d.tags.join(", "),
            articleSection: d.category,
            inLanguage: "en",
            url,
            mainEntityOfPage: url,
            author: { "@id": personId },
            publisher: { "@id": personId },
            isPartOf: { "@id": `${SITE_URL}/#website` },
            breadcrumb: { "@id": `${url}#breadcrumb` },
            image: `${url}/opengraph-image`,
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "[data-speakable]"] },
          },
          {
            "@type": "BreadcrumbList",
            "@id": `${url}#breadcrumb`,
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "Library", item: `${SITE_URL}/writing` },
              { "@type": "ListItem", position: 3, name: meta.label, item: `${SITE_URL}/${kind}` },
              { "@type": "ListItem", position: 4, name: d.title, item: url },
            ],
          },
        ],
      }} />

      <header className="relative overflow-hidden border-b border-line">
        <div className="grid-bg pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-6 pt-36 pb-16 md:pt-44">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-mute">
            <Link href={`/${kind}`} className="inline-flex items-center gap-1.5 hover:text-ink"><ArrowLeft className="h-4 w-4" />{meta.label}</Link>
          </nav>
          <div className="mt-8 flex flex-wrap items-center gap-2 text-[13px]">
            <span className="rounded-full bg-cobalt px-3 py-1 text-white">{meta.singular}</span>
            {d.category && <span className="rounded-full bg-card px-3 py-1 ring-1 ring-line">{d.category}</span>}
            {STATUS_LABEL[d.status] && kind === "case-studies" && <span className="rounded-full bg-card px-3 py-1 text-mute ring-1 ring-line">{STATUS_LABEL[d.status]}</span>}
          </div>
          <h1 className="mt-6 max-w-4xl text-balance text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[1.02] tracking-[-0.04em]">{d.title}</h1>
          <p data-speakable className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">{d.description}</p>
          <p className="mt-8 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-mute">
            By <Link href="/about" rel="author" className="text-ink hover:text-cobalt">{profile.name}</Link> · <time dateTime={d.published}>{d.dateLabel}</time>{d.updated && <> · Updated <time dateTime={d.updated}>{d.updatedLabel}</time></>} · {d.minutes} min read
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 pt-14 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          {d.toc.length > 2 && (
            <nav aria-label="Contents" className="sticky top-28">
              <p className="text-sm font-medium text-mute">Contents</p>
              <ol className="mt-4 space-y-2.5 border-l border-line">
                {d.toc.map((t) => (
                  <li key={t.id}><a href={`#${t.id}`} className="-ml-px block border-l border-transparent pl-4 text-sm leading-snug text-mute transition hover:border-cobalt hover:text-ink">{t.text}</a></li>
                ))}
              </ol>
            </nav>
          )}
        </aside>
        <div className="min-w-0">
          <article className="prose-dc max-w-[720px]" dangerouslySetInnerHTML={{ __html: d.html }} />
          {topics.length > 0 && (
            <nav aria-label="Topics" className="mt-14 flex max-w-[720px] flex-wrap items-center gap-2">
              <span className="mr-1 text-sm text-mute">Filed under</span>
              {topics.map((t) => (
                <Link key={t.slug} href={topicUrl(t)} className="rounded-full bg-card px-3 py-1 text-sm ring-1 ring-line transition-shadow duration-200 hover:ring-ink/30">{t.name}</Link>
              ))}
            </nav>
          )}
          <div className="mt-14 max-w-[720px] rounded-[28px] bg-ink p-8 text-paper md:p-10">
            <p className="text-2xl font-semibold tracking-tight">Written by Dev Chopra</p>
            <p className="mt-3 leading-relaxed text-white/60">{profile.oneLiner}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={profile.bookingUrl} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-cobalt hover:text-white">Get Dev <ArrowUpRight className="h-4 w-4" /></a>
              <Link href="/about" className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium transition hover:bg-white/10">About Dev</Link>
            </div>
          </div>
        </div>
      </div>

      {more.length > 0 && (
        <section className="mx-auto mt-24 max-w-6xl px-6">
          <p className="text-sm text-mute">Keep reading</p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {more.map((x) => x && (
              <Link key={docUrl(x)} href={docUrl(x)} className="group rounded-3xl border border-line bg-card p-7 transition-colors duration-200 hover:border-ink/20">
                <p className="text-xs text-mute">{KINDS.find((k) => k.kind === x.kind)?.singular} · {x.minutes} min</p>
                <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight group-hover:text-cobalt">{x.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
