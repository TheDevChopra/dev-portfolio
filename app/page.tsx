import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { profile, pillars, offers, process, caseStudies, faqs } from "@/content/profile";
import { getPosts } from "@/lib/posts";
import { JsonLd, faqSchema } from "@/lib/schema";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";

export default function Home() {
  const posts = getPosts().slice(0, 3);

  return (
    <main>
      <JsonLd data={faqSchema()} />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 right-[-10%] h-[600px] w-[600px] rounded-full bg-signal/10 blur-[140px]" />
        <div className="mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-center px-6 pt-28 pb-16">
          <Reveal>
            <p className="mb-8 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-mute">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal" />
              {profile.availability}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-[13vw] font-semibold leading-[0.92] tracking-[-0.045em] md:text-[8.5rem]">
              Growth,
              <br />
              <span className="font-serif font-normal italic tracking-tight text-signal">engineered.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-10 max-w-2xl text-lg leading-relaxed text-paper/75 md:text-xl">
              I&apos;m <strong className="font-medium text-paper">Dev Chopra</strong>, a growth engineer for B2B and AI
              startups. I combine marketing, GTM, engineering and AI to find what&apos;s holding your growth back and build
              the system that fixes it.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={profile.bookingUrl}
                className="group inline-flex items-center gap-2 rounded-full bg-signal px-7 py-4 font-medium text-ink transition hover:bg-paper"
              >
                Book a 30-min growth call
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <Link href="#work" className="px-4 py-4 text-paper/70 underline-offset-4 hover:text-paper hover:underline">
                See the work
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PILLARS */}
      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.k} delay={i * 0.05} className="border-line p-6 md:border-l md:p-8 md:first:border-l-0">
              <p className="font-mono text-xs text-mute">{p.k}</p>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* POSITIONING */}
      <Section
        eyebrow="The problem"
        title={
          <>
            Most startups don&apos;t have a marketing problem.{" "}
            <span className="font-serif font-normal italic text-paper/60">They have a growth system problem.</span>
          </>
        }
      >
        <div className="grid gap-10 md:grid-cols-3">
          {[
            ["Agencies run campaigns.", "Then they leave, and the learning leaves with them."],
            ["Consultants hand over decks.", "Someone still has to build every recommendation."],
            ["Full-time hires take 4 months.", "And a senior growth lead runs $250k+ a year, fully loaded."],
          ].map(([h, b], i) => (
            <Reveal key={h} delay={i * 0.08}>
              <p className="text-xl font-medium">{h}</p>
              <p className="mt-2 text-mute">{b}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <p className="mt-16 max-w-3xl border-l-2 border-signal pl-6 font-serif text-2xl italic leading-snug md:text-3xl">
            I do all three: the strategy, the build and the operating rhythm, as one person who answers for the result.
          </p>
        </Reveal>
      </Section>

      {/* WORK */}
      <Section id="work" eyebrow="Selected work" title="Systems that moved the number.">
        <div className="divide-y divide-line border-y border-line">
          {caseStudies.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.05}>
              <Link
                href={`/work/${c.slug}`}
                className="group grid items-center gap-6 py-10 md:grid-cols-[1fr_auto_auto] md:gap-12"
              >
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-mute">{c.client}</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight transition group-hover:text-signal md:text-3xl">
                    {c.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {c.tags.map((t) => (
                      <span key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-mute">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="md:text-right">
                  <p className="font-serif text-5xl italic text-signal">{c.metric.value}</p>
                  <p className="text-sm text-mute">{c.metric.label}</p>
                </div>
                <ArrowUpRight className="hidden h-6 w-6 text-mute transition group-hover:text-signal md:block" />
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* PROCESS */}
      <Section eyebrow="How I work" title="Diagnose. Build. Compound.">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.08} className="bg-ink p-8 md:p-10">
              <p className="font-mono text-xs text-signal">0{i + 1}</p>
              <h3 className="mt-8 text-3xl font-semibold tracking-tight">{p.step}</h3>
              <p className="mt-3 leading-relaxed text-mute">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* SERVICES */}
      <Section id="services" eyebrow="Ways to work together" title="Three ways in. One outcome: revenue.">
        <div className="grid gap-6 lg:grid-cols-3">
          {offers.map((o, i) => (
            <Reveal key={o.name} delay={i * 0.08}>
              <div
                className={`flex h-full flex-col rounded-2xl border p-8 ${
                  o.featured ? "border-signal/60 bg-signal/[0.04]" : "border-line"
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="font-mono text-xs uppercase tracking-widest text-mute">{o.duration}</p>
                  {o.featured && (
                    <span className="rounded-full bg-signal px-2.5 py-0.5 text-xs font-medium text-ink">Most chosen</span>
                  )}
                </div>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">{o.name}</h3>
                <p className="mt-1 text-paper/60">{o.price}</p>
                <p className="mt-5 leading-relaxed text-mute">{o.summary}</p>
                <ul className="mt-6 space-y-2.5 text-sm">
                  {o.includes.map((x) => (
                    <li key={x} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                      {x}
                    </li>
                  ))}
                </ul>
                <a
                  href={profile.bookingUrl}
                  className="mt-auto pt-8 text-sm font-medium text-paper underline-offset-4 hover:text-signal hover:underline"
                >
                  Start with a call →
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* WRITING */}
      {posts.length > 0 && (
        <Section eyebrow="Writing" title="Notes on growth, GTM and AI.">
          <div className="grid gap-6 md:grid-cols-3">
            {posts.map((p) => (
              <Link
                key={p.slug}
                href={`/writing/${p.slug}`}
                className="group rounded-2xl border border-line p-7 transition hover:border-paper/30"
              >
                <p className="font-mono text-xs text-mute">{p.date}</p>
                <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight group-hover:text-signal">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{p.description}</p>
              </Link>
            ))}
          </div>
        </Section>
      )}

      {/* FAQ: also emitted as FAQPage schema for answer engines */}
      <Section eyebrow="FAQ" title="Questions people ask.">
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium">
                {f.q}
                <span className="text-2xl text-mute transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 max-w-3xl leading-relaxed text-mute">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-32 text-center md:py-44">
          <Reveal>
            <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.04em] md:text-8xl">
              Need growth?
              <br />
              <span className="font-serif font-normal italic text-signal">Talk to Dev.</span>
            </h2>
            <p className="mx-auto mt-8 max-w-xl text-lg text-mute">
              30 minutes. You bring the numbers, I bring a point of view on where your next 10× is hiding. No pitch deck.
            </p>
            <a
              href={profile.bookingUrl}
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-paper px-8 py-4 font-medium text-ink transition hover:bg-signal"
            >
              Book a call <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
