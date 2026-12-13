import Link from "next/link";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import {
  profile, proof, capabilities, offers, principles, experience, education, credentials, tools, industries, work, moreProjects, faqs,
} from "@/content/profile";
import { getPosts } from "@/lib/posts";
import { JsonLd, faqSchema } from "@/lib/schema";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { GrowthLoop } from "@/components/GrowthLoop";

const toneCls = {
  ink: "bg-ink text-paper",
  blue: "bg-cobalt text-white",
  paper: "bg-card text-ink border border-line",
} as const;

export default function Home() {
  const posts = getPosts().slice(0, 3);

  return (
    <main>
      <JsonLd data={faqSchema()} />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pt-36 pb-20 md:pt-44 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 text-[13px] text-mute shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cobalt/60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cobalt" />
                </span>
                {profile.availability}
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-8 text-[clamp(3.2rem,8vw,6.6rem)] font-semibold leading-[0.93] tracking-[-0.05em]">
                Growth,
                <br />
                <span className="font-serif font-normal italic tracking-[-0.02em] text-cobalt">engineered.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-mute md:text-xl">
                I&apos;m <span className="font-medium text-ink">Dev Chopra</span>, a growth marketing engineer for early-stage
                startups. I find the one loop that moves revenue, then build it myself: positioning, funnels, onboarding,
                tracking and AI workflows.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a href={profile.bookingUrl} className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-medium text-paper transition hover:bg-cobalt">
                  Book a 30-min diagnostic
                  <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <Link href="#work" className="rounded-full border border-line bg-card px-6 py-3.5 font-medium transition hover:border-ink/30">
                  See the work
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="flex justify-center lg:justify-end">
            <GrowthLoop />
          </Reveal>
        </div>

        {/* industries ticker */}
        <div className="relative border-y border-line bg-card/60 py-5">
          <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
            <div className="ticker flex shrink-0 gap-12 pr-12 text-[15px] text-mute">
              {[...industries, ...industries].map((x, i) => (
                <span key={i} className="flex items-center gap-12 whitespace-nowrap">
                  {x}<span className="text-ink/20">✦</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
          {proof.map((p, i) => (
            <Reveal key={p.label} delay={i * 0.05} className="bg-card p-7 md:p-9">
              <p className="whitespace-nowrap text-[clamp(1.9rem,3.4vw,3rem)] font-semibold tracking-[-0.04em]">{p.value}</p>
              <p className="mt-2 text-sm leading-snug text-mute">{p.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* POSITIONING */}
      <Section
        label="Why me"
        title={<>Most startups don&apos;t have a marketing problem. <span className="font-serif font-normal italic text-mute">They have a growth system problem.</span></>}
      >
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Agencies run campaigns", "Then they leave, and the learning leaves with them."],
            ["Consultants hand over decks", "Someone still has to build every recommendation."],
            ["Senior hires take months", "And a full-time US growth lead costs well into six figures."],
          ].map(([h, b], i) => (
            <Reveal key={h} delay={i * 0.06} className="rounded-3xl border border-line bg-card p-8">
              <p className="text-lg font-semibold tracking-tight">{h}</p>
              <p className="mt-2 leading-relaxed text-mute">{b}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15}>
          <p className="mt-14 max-w-3xl font-serif text-3xl leading-[1.2] md:text-[40px]">
            I do all three: the strategy, the build and the weekly rhythm, as <em className="text-cobalt">one person who answers for the result.</em>
          </p>
        </Reveal>
      </Section>

      {/* WORK */}
      <Section id="work" label="Selected work" title="Things I've researched, positioned and shipped." intro="Every project is labelled for what it is: a role, a live product, a capstone or an experiment.">
        <div className="grid gap-4 md:grid-cols-2">
          {work.map((w, i) => {
            const wide = i === 0 || (i === work.length - 1 && i % 2 === 1);
            return (
            <Reveal key={w.slug} delay={(i % 2) * 0.06} className={wide ? "md:col-span-2" : ""}>
              <Link href={`/work/${w.slug}`} className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] p-8 transition duration-500 hover:-translate-y-1 md:p-10 ${toneCls[w.tone]} ${wide ? "min-h-[420px]" : "min-h-[380px]"}`}>
                <div className="flex items-start justify-between gap-4">
                  <span className={`rounded-full px-3 py-1 text-xs ${w.tone === "paper" ? "bg-paper text-mute" : "bg-white/10 text-white/80"}`}>{w.kind}</span>
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition group-hover:rotate-45 ${w.tone === "paper" ? "bg-ink text-paper" : "bg-white text-ink"}`}>
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <p className={`my-10 whitespace-pre-line font-serif leading-[1.02] tracking-[-0.01em] ${wide ? "text-[clamp(2.6rem,6vw,5rem)]" : "text-[clamp(2.2rem,4vw,3.2rem)]"}`}>
                  {w.headline}
                </p>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="max-w-md">
                    <p className="text-xl font-semibold tracking-tight">{w.name}</p>
                    <p className={`mt-1 text-sm leading-relaxed ${w.tone === "paper" ? "text-mute" : "text-white/65"}`}>{w.summary}</p>
                  </div>
                  {w.metric ? (
                    <div className="text-right">
                      <p className="text-4xl font-semibold tracking-[-0.04em]">{w.metric.value}</p>
                      <p className={`text-xs ${w.tone === "paper" ? "text-mute" : "text-white/60"}`}>{w.metric.label}</p>
                    </div>
                  ) : (
                    <p className={`text-sm ${w.tone === "paper" ? "text-mute" : "text-white/50"}`}>{w.year}</p>
                  )}
                </div>
              </Link>
            </Reveal>
            );
          })}
        </div>
        <div className="mt-14">
          <p className="text-sm text-mute">More builds</p>
          <div className="mt-5 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {moreProjects.map((m) => (
              <a key={m.name} href={m.href} className="group flex items-start justify-between gap-3 bg-card p-6 transition hover:bg-paper">
                <span>
                  <span className="block font-semibold tracking-tight group-hover:text-cobalt">{m.name}</span>
                  <span className="mt-1 block text-sm text-mute">{m.note}</span>
                </span>
                <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-mute group-hover:text-cobalt" />
              </a>
            ))}
          </div>
        </div>
      </Section>

      {/* CAPABILITIES */}
      <Section dark label="What I do" title={<>Four disciplines. <span className="font-serif font-normal italic text-white/60">One operator.</span></>}>
        <div className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2">
          {capabilities.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.05} className="bg-ink p-8 md:p-10">
              <h3 className="text-2xl font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-white/60">{c.body}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {c.detail.map((d) => (
                  <span key={d} className="rounded-full border border-white/15 px-3 py-1 text-sm text-white/75">{d}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* SERVICES */}
      <Section id="services" label="Work together" title="Three ways in. One outcome: revenue." intro="Every engagement is scoped on a short call around your numbers.">
        <div className="grid gap-4 lg:grid-cols-3">
          {offers.map((o, i) => (
            <Reveal key={o.name} delay={i * 0.06}>
              <div className={`flex h-full flex-col rounded-[28px] p-8 ${o.featured ? "bg-ink text-paper shadow-[0_30px_60px_-30px_rgba(43,68,255,.55)]" : "border border-line bg-card"}`}>
                <div className="flex items-center justify-between">
                  <p className={`text-sm ${o.featured ? "text-white/50" : "text-mute"}`}>{o.duration}</p>
                  {o.featured && <span className="rounded-full bg-cobalt px-3 py-1 text-xs font-medium text-white">Most chosen</span>}
                </div>
                <h3 className="mt-8 text-2xl font-semibold tracking-tight">{o.name}</h3>
                <p className={`mt-5 leading-relaxed ${o.featured ? "text-white/60" : "text-mute"}`}>{o.summary}</p>
                <ul className="mt-6 space-y-3 text-[15px]">
                  {o.includes.map((x) => (
                    <li key={x} className="flex items-start gap-3">
                      <Check className={`mt-0.5 h-4 w-4 shrink-0 ${o.featured ? "text-white" : "text-cobalt"}`} />
                      {x}
                    </li>
                  ))}
                </ul>
                <a href={profile.bookingUrl} className={`mt-auto inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 pt-3 text-sm font-medium transition ${o.featured ? "mt-10 bg-white text-ink hover:bg-cobalt hover:text-white" : "mt-10 bg-ink text-paper hover:bg-cobalt"}`}>
                  Start with a call <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* EXPERIENCE */}
      <Section id="experience" label="Experience" title="Three years owning growth inside four startups.">
        <div className="divide-y divide-line border-y border-line">
          {experience.map((r, i) => (
            <Reveal key={r.company} delay={i * 0.04}>
              <div className="grid gap-3 py-9 md:grid-cols-[220px_1fr_auto] md:gap-12">
                <p className="text-sm text-mute">{r.when}</p>
                <div>
                  <p className="text-xl font-semibold tracking-tight">{r.title} <span className="font-normal text-mute">· {r.company}</span></p>
                  <p className="mt-3 max-w-2xl leading-relaxed text-mute">{r.summary}</p>
                </div>
                <p className="text-sm text-mute md:text-right">{r.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          <div className="rounded-3xl border border-line bg-card p-8">
            <p className="text-sm text-mute">Education</p>
            {education.map((e) => (
              <div key={e.title} className="mt-6">
                <p className="font-semibold leading-snug tracking-tight">{e.title}</p>
                <p className="mt-1 text-sm text-mute">{e.school} · {e.when}</p>
              </div>
            ))}
          </div>
          <div className="rounded-3xl border border-line bg-card p-8">
            <p className="text-sm text-mute">Recognition</p>
            <ul className="mt-6 space-y-3">
              {credentials.map((c) => (
                <li key={c} className="flex gap-3 leading-snug"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt" />{c}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-cobalt p-8 text-white">
            <p className="text-sm text-white/60">Daily stack</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {tools.map((t) => (
                <span key={t} className="rounded-full bg-white/12 px-3 py-1.5 text-sm ring-1 ring-white/20">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* PRINCIPLES */}
      <Section dark label="How I work" title={<>Diagnose. Build. <span className="font-serif font-normal italic text-cobalt">Compound.</span></>}>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05} className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
              <p className="font-serif text-4xl italic text-white/30">{["i", "ii", "iii", "iv"][i]}</p>
              <h3 className="mt-8 text-lg font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/55">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* WRITING */}
      {posts.length > 0 && (
        <Section label="Writing" title="Notes on growth, GTM and AI.">
          <div className="grid gap-4 md:grid-cols-3">
            {posts.map((p) => (
              <Link key={p.slug} href={`/writing/${p.slug}`} className="group rounded-3xl border border-line bg-card p-8 transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(12,12,13,.25)]">
                <p className="text-sm text-mute">{p.date}</p>
                <h3 className="mt-5 text-xl font-semibold leading-snug tracking-tight group-hover:text-cobalt">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mute">{p.description}</p>
              </Link>
            ))}
          </div>
        </Section>
      )}

      {/* FAQ */}
      <Section label="FAQ" title="Questions founders ask.">
        <div className="divide-y divide-line rounded-3xl border border-line bg-card px-6 md:px-10">
          {faqs.map((f) => (
            <details key={f.q} className="group py-7">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium tracking-tight">
                {f.q}
                <Plus className="h-5 w-5 shrink-0 text-mute transition group-open:rotate-45" />
              </summary>
              <p className="mt-4 max-w-3xl leading-relaxed text-mute">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-ink px-6 pt-28 pb-24 text-paper md:pt-40">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] bg-cobalt px-8 py-20 text-center md:py-28">
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-white/20 blur-[120px]" />
          <Reveal>
            <h2 className="relative text-[clamp(3rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
              Need growth?
              <br />
              <span className="font-serif font-normal italic">Talk to Dev.</span>
            </h2>
            <p className="relative mx-auto mt-8 max-w-xl text-lg text-white/75">
              30 minutes. You bring the numbers, I bring a clear view of where your next stage of growth is hiding.
            </p>
            <a href={profile.bookingUrl} className="relative mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-medium text-ink transition hover:bg-ink hover:text-white">
              Book a diagnostic <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="relative mt-5 text-sm text-white/60">or email {profile.email}</p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
