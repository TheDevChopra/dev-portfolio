import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SITE_URL, PROFILE_UPDATED, profile, experience, education, credentials, specs, faqs } from "@/content/profile";
import { JsonLd, personId } from "@/lib/schema";
import { getLibrary } from "@/lib/library";

export const metadata: Metadata = {
  title: "About Dev Chopra",
  description: "Who Dev Chopra is: Head of Growth at Veena, GTM engineer and product builder. Experience, results, education and how to reach him.",
  alternates: { canonical: "/about" },
};

/**
 * Canonical entity page: the answer to "who is Dev Chopra" for search and answer engines.
 * Every section opens with a self-contained, quotable answer that names Dev Chopra.
 */
export default function About() {
  const current = experience.find((r) => r.current)!;
  const library = getLibrary();
  const perf = specs.find((g) => g.group === "Performance")!.rows;

  return (
    <main className="mx-auto max-w-3xl px-6 pt-40 pb-28">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/about#page`,
        url: `${SITE_URL}/about`,
        name: "About Dev Chopra",
        dateModified: PROFILE_UPDATED,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": personId },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
          ],
        },
      }} />
      <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm text-mute"><span className="h-1.5 w-1.5 rounded-full bg-cobalt" />About</p>
          <h1 className="mt-5 text-6xl font-semibold tracking-[-0.045em] md:text-8xl">Dev <span className="font-serif font-normal italic text-cobalt">Chopra</span></h1>
          <p className="mt-4 text-xl text-mute">{profile.roleLong}</p>
        </div>
        <figure className="shrink-0">
          <Image src="/images/dev-chopra-portrait.webp" alt="Portrait of Dev Chopra, Head of Growth at Veena and growth and GTM engineer" width={552} height={758} priority sizes="(min-width: 640px) 200px, 160px" className="h-[220px] w-[160px] rounded-[28px] object-cover ring-1 ring-line sm:h-[275px] sm:w-[200px]" />
        </figure>
      </div>

      <div className="prose-dc mt-12">
        <h2 id="who-is-dev-chopra">Who is Dev Chopra?</h2>
        <p>
          <strong>Dev Chopra is a growth and go-to-market operator based in Delhi, India, who works across product, marketing, design and AI.</strong>{" "}
          He is {current.title} at {current.company}, a US AI music company, and has worked in growth since June 2022 across six companies,
          three of them in the United States. As a GTM consultant to a San Francisco startup he worked directly with the founder and helped
          the company grow 10% month over month. His working style is end to end: he researches the market, sharpens the positioning,
          designs the flow, builds it himself and takes it to users, so there are no handoffs between strategy and execution.
          Before Veena he ran social media for six brands at once at Brandmeld, built the entire online presence of Healing By Vanshika
          from scratch as its Chief Marketing Manager, and started as a content intern at Jam Studio, a US music and content studio.
          He studies Product Management with Gen AI and Agentic AI at BITSoM.
        </p>

        <h2 id="what-does-dev-chopra-do">What does Dev Chopra do?</h2>
        <p>
          Dev Chopra turns unclear ideas into products people use, then gets them in front of the right people. In practice that means
          product-market fit research on Product Hunt, Reddit and customer interviews; positioning, ICP and messaging; social and content
          strategy; UX and onboarding design; product improvements and new builds; and automation and AI agent workflows that let a small
          team move faster. He has shipped 31 public repositories and is building 30+ AI products in a personal sprint. Concrete
          examples: PMF research for an AI dating product that brought 125+ signups; automation at Narranova Labs that saves 40+ hours a
          week; and TapQR, an NFC and QR payments product for small merchants that he built and shipped on his own. He is especially interested in
          AI, SaaS and systems where small improvements create large outcomes.
        </p>

        <h2 id="results">What results has Dev Chopra delivered?</h2>
        <ul>
          {perf.map(([k, v]) => <li key={k}><strong>{k}:</strong> {v}.</li>)}
          <li><strong>Brands run at once:</strong> social media strategy and execution for 6 clients at Brandmeld.</li>
          <li><strong>Community:</strong> founded an 800+ member marketers community.</li>
        </ul>

        <h2 id="experience">Experience</h2>
        <ul>{experience.map((r) => <li key={`${r.company}-${r.when}`}><strong>{r.title}, {r.company}</strong> ({r.when}; {r.note}). {r.summary}</li>)}</ul>

        <h2 id="education">Education</h2>
        <ul>{education.map((e) => <li key={e.title}>{e.title}, {e.school} ({e.when})</li>)}</ul>

        <h2 id="recognition">Recognition and certifications</h2>
        <ul>{credentials.map((c) => <li key={c}>{c}</li>)}</ul>

        <h2 id="writing">What has Dev Chopra written?</h2>
        <p>
          Dev Chopra has published {library.length} pieces: research papers on agentic workflows, trust in AI interfaces and design systems for
          AI-native products; articles on activation, AI-native product management and building in public; and case studies of TapQR, Veena,
          BuildWithDev and other products. They are collected in the <Link href="/writing">library</Link>.
        </p>

        <h2 id="contact">How do you contact Dev Chopra?</h2>
        <p>
          Email <a href={`mailto:${profile.email}`}>{profile.email}</a> or message him on{" "}
          <a href={profile.socials.linkedin} rel="me">LinkedIn</a>. His code is on <a href={profile.socials.github} rel="me">GitHub</a>, and he posts on <a href={profile.socials.x} rel="me">X</a>.
          He works remotely with teams worldwide and overlaps US mornings from Delhi.
        </p>

        {faqs.filter((f) => !/^(Who is|What does|How do I contact)/.test(f.q)).map((f) => (
          <div key={f.q}><h2>{f.q}</h2><p>{f.a}</p></div>
        ))}
      </div>
    </main>
  );
}
