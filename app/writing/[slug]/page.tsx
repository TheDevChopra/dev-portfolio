import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPosts } from "@/lib/posts";
import { SITE_URL, profile } from "@/content/profile";
import { JsonLd, personId } from "@/lib/schema";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug);
  return p
    ? { title: { absolute: p.title }, description: p.description, alternates: { canonical: `/writing/${p.slug}` },
        openGraph: { type: "article", title: p.title, description: p.description, publishedTime: p.date, authors: [profile.name] } }
    : {};
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  return (
    <main className="mx-auto max-w-2xl px-6 pt-40 pb-24">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description,
        datePublished: p.date, url: `${SITE_URL}/writing/${p.slug}`, author: { "@id": personId, name: profile.name },
      }} />
      <Link href="/writing" className="text-sm text-mute hover:text-paper">← Writing</Link>
      <p className="mt-10 text-sm text-mute">{p.date} · {profile.name}</p>
      <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">{p.title}</h1>
      <article className="prose-dc mt-10" dangerouslySetInnerHTML={{ __html: p.html }} />
      <div className="mt-16 rounded-2xl border border-line bg-card p-8">
        <p className="font-serif text-2xl italic">Working on growth at a startup?</p>
        <p className="mt-2 text-mute">{profile.oneLiner}</p>
        <a href={profile.bookingUrl} className="mt-5 inline-block font-medium text-cobalt hover:underline">Book a 30-min call →</a>
      </div>
    </main>
  );
}
