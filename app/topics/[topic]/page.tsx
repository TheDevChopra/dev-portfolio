import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { DocList, LibraryHeader } from "@/components/library/DocList";
import { SITE_URL } from "@/content/profile";
import { docUrl } from "@/lib/library";
import { allAnswers, liveTopics, topicUrl, topicsOf } from "@/lib/topics";
import { JsonLd, collectionSchema } from "@/lib/schema";

type P = { params: Promise<{ topic: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => liveTopics().map(({ topic }) => ({ topic: topic.slug }));

const find = (slug: string) => liveTopics().find((x) => x.topic.slug === slug);

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const t = find((await params).topic);
  if (!t) return {};
  return {
    title: `${t.topic.name}: ${t.docs.length} posts and guides`,
    description: t.topic.intro.length > 158 ? t.topic.intro.slice(0, 155).replace(/\s+\S*$/, "") + "…" : t.topic.intro,
    alternates: { canonical: topicUrl(t.topic) },
  };
}

export default async function TopicPage({ params }: P) {
  const t = find((await params).topic);
  if (!t) notFound();
  const { topic, docs } = t;
  const url = `${SITE_URL}${topicUrl(topic)}`;
  const questions = allAnswers().filter((a) => topicsOf(a.doc).some((x) => x.slug === topic.slug)).slice(0, 12);
  const others = liveTopics().filter((x) => x.topic.slug !== topic.slug);
  return (
    <main className="pb-24">
      <JsonLd data={collectionSchema(`${topic.name} by Dev Chopra`, topicUrl(topic), docs.map((d) => ({ title: d.title, url: docUrl(d) })))} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Topics", item: `${SITE_URL}/topics` },
          { "@type": "ListItem", position: 3, name: topic.name, item: url },
        ],
      }} />
      <LibraryHeader eyebrow={`Topic · ${docs.length} pieces`} title={topic.name} intro={topic.intro} />
      <div className="mx-auto max-w-6xl px-6">
        {questions.length > 0 && (
          <section className="mb-14 rounded-3xl border border-line bg-card p-8">
            <h2 className="text-sm text-mute">Questions answered on {topic.name.toLowerCase()}</h2>
            <ul className="mt-5 grid gap-x-10 gap-y-3 md:grid-cols-2">
              {questions.map((q) => (
                <li key={q.question}>
                  <Link href={`${docUrl(q.doc)}#${q.anchor}`} className="leading-snug transition-colors duration-200 hover:text-soft">{q.question}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <DocList docs={docs} showKind />
        {others.length > 0 && (
          <nav aria-label="Other topics" className="mt-14 flex flex-wrap gap-2">
            <Link href="/topics" className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm text-paper transition-colors duration-200 hover:bg-soft"><ArrowLeft className="h-4 w-4" />All topics</Link>
            {others.map(({ topic: o, docs: od }) => (
              <Link key={o.slug} href={topicUrl(o)} className="rounded-full bg-card px-4 py-2 text-sm ring-1 ring-line transition-shadow duration-200 hover:ring-ink/30">
                {o.name} <span className="text-mute">· {od.length}</span>
              </Link>
            ))}
          </nav>
        )}
      </div>
    </main>
  );
}
