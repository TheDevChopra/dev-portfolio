import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description: "Essays by Dev Chopra on growth engineering, go-to-market, marketing and AI.",
  alternates: { canonical: "/writing" },
};

export default function Writing() {
  const posts = getPosts();
  return (
    <main className="mx-auto max-w-4xl px-6 pt-36 pb-24">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal">Writing</p>
      <h1 className="mt-4 text-5xl font-semibold tracking-tight md:text-7xl">Notes on growth.</h1>
      <div className="mt-16 divide-y divide-line border-y border-line">
        {posts.map((p) => (
          <Link key={p.slug} href={`/writing/${p.slug}`} className="group block py-8">
            <p className="font-mono text-xs text-mute">{p.date}</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight group-hover:text-signal">{p.title}</h2>
            <p className="mt-2 text-mute">{p.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
