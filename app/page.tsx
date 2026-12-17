import Link from "next/link";
import { ArrowUpRight, ArrowDown, Plus } from "lucide-react";
import {
  profile, pitch, specs, proof, audiences, experience, industries, work, moreProjects, faqs,
} from "@/content/profile";
import { getLibrary, docUrl, KINDS } from "@/lib/library";
import { JsonLd, faqSchema } from "@/lib/schema";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { FactsLabel } from "@/components/FactsLabel";
import { CountUp } from "@/components/motion/CountUp";
import { WordReveal } from "@/components/motion/WordReveal";
import { GrowthLoop } from "@/components/GrowthLoop";
import { FeatureScroller } from "@/components/sections/FeatureScroller";
import { GrowthCurve } from "@/components/sections/GrowthCurve";
import { ProductFilm } from "@/components/sections/ProductFilm";
import { Timeline } from "@/components/sections/Timeline";
import { WorkCover } from "@/components/art/WorkCover";

const toneCls = {
  ink: "bg-ink text-paper hover:bg-soft",
  blue: "bg-ink text-paper hover:bg-soft",
  paper: "bg-card text-ink border border-line hover:border-ink/20",
} as const;

export default function Home() {
  const library = getLibrary();
  const posts = [...library.filter((d) => d.kind === "research").slice(0, 1), ...library.filter((d) => d.kind === "articles").slice(0, 2)];
  const current = experience.find((r) => r.current);

  return (
    <main>
      <JsonLd data={faqSchema()} />

      {/* HERO: the launch */}
      <section className="relative overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-6 pt-32 pb-16 md:pt-40 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          <div>
            <div className="hero-in">
              <p className="inline-flex items-center gap-2 text-sm text-mute">
                <span className="h-2 w-2 rounded-full bg-live" aria-hidden="true" />
                {profile.availability}
              </p>
            </div>
            <div className="hero-in" style={{ animationDelay: "0.05s" }}>
              <p className="mt-8 text-2xl font-medium tracking-[-0.02em] text-mute md:text-3xl">{pitch.eyebrow}</p>
              <h1 className="mt-1 text-[clamp(3.6rem,10vw,8rem)] font-semibold leading-[0.9] tracking-[-0.055em]">
                {pitch.headline}
              </h1>
            </div>
            <div className="hero-in" style={{ animationDelay: "0.12s" }}>
              <p className="mt-7 text-[clamp(1.5rem,2.6vw,2.1rem)] font-medium leading-tight tracking-[-0.02em]">
                The whole growth team,{" "}
                <span className="whitespace-nowrap font-serif font-normal italic">in one person</span>
              </p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">{pitch.intro}</p>
            </div>
            <div className="hero-in" style={{ animationDelay: "0.20s" }}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a href={profile.bookingUrl} className="group inline-flex items-center gap-2 rounded-full bg-cobalt px-6 py-3.5 font-medium text-white transition-[background-color,transform] duration-200 ease-out hover:bg-cobalt-deep active:scale-[.98]">
                  Get Dev
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <Link href="#specs" className="group inline-flex items-center gap-2 rounded-full border border-line bg-card px-6 py-3.5 font-medium transition-[border-color,transform] duration-200 ease-out hover:border-ink/30 active:scale-[.98]">
                  See the specs <ArrowDown className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-y-0.5" />
                </Link>
              </div>
              {current && (
                <p className="mt-8 flex items-center gap-2.5 text-sm text-mute">
                  <span>Currently shipping as <span className="text-ink">{current.title}</span> at{" "}
                  <span className="text-ink">{current.company}</span>, {current.note}.</span>
                </p>
              )}
            </div>
          </div>
          <div className="hero-in mt-8 flex justify-center lg:mt-0 lg:justify-end" style={{ animationDelay: "0.16s" }}>
            <FactsLabel />
          </div>
        </div>

        {/* industries */}
        <div className="relative border-y border-line bg-card/60">
          <div className="mx-auto grid max-w-6xl gap-3 px-6 py-6 md:grid-cols-[220px_1fr] md:gap-12">
            <p className="font-mono text-xs leading-6 text-mute">{industries.length} industries</p>
            <p className="text-[15px] leading-6 text-soft">{industries.join(" · ")}</p>
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
          {proof.map((p, i) => (
            <Reveal key={p.label} delay={(i % 4) * 0.05} className="bg-card p-7 md:p-8">
              <CountUp value={p.value} className="block whitespace-nowrap text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-none tracking-[-0.045em] tabular-nums" />
              <p className="mt-3 text-sm leading-snug text-mute">{p.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WHAT IS IT */}
      <Section id="overview" label="What it is" title={<>Not an agency. Not a consultant. <span className="text-mute">A product</span></>}>
        <div className="grid items-center gap-16 lg:grid-cols-[1.2fr_1fr]">
          <WordReveal
            text="Simple in theory. Hard in practice. Take a *messy, unclear idea* and turn it into something people *actually use,* then make sure they find it."
            className="font-serif text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.12] tracking-[-0.01em] text-mute"
          />
          <Reveal className="flex justify-center">
            <GrowthLoop />
          </Reveal>
        </div>
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {[
            ["Product", "Designs the flow, improves the product, and starts new ones from scratch."],
            ["Growth", "Finds the users, tells the story, and runs the engine week after week."],
            ["AI", "Builds automations and agent workflows so the engine runs faster than the team."],
          ].map(([h, b], i) => (
            <Reveal key={h} delay={i * 0.06} className="rounded-3xl border border-line bg-card p-8">
              <p className="font-mono text-xs text-mute">0{i + 1}</p>
              <p className="mt-6 text-2xl font-semibold tracking-tight">{h}</p>
              <p className="mt-2 leading-relaxed text-mute">{b}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* FEATURES: pinned scrollytelling */}
      <FeatureScroller />

      {/* PERFORMANCE: compounding chart */}
      <GrowthCurve />

      {/* THE FILM */}
      <ProductFilm />

      {/* IN THE FIELD */}
      <Section id="work" label="In the field" title="Where it's been deployed" intro="Products, roles and experiments, each labelled for what it is.">
        <div className="grid gap-4 md:grid-cols-2">
          {work.map((w, i) => {
            const wide = i === 0 || (i === work.length - 1 && i % 2 === 1);
            return (
              <Reveal key={w.slug} delay={(i % 2) * 0.06} className={wide ? "md:col-span-2" : ""}>
                  <Link href={`/work/${w.slug}`} className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-8 transition-colors duration-200 ease-out md:p-10 ${toneCls[w.tone]} ${wide ? "min-h-[440px]" : "min-h-[420px]"}`}>
                    <div className="flex items-start justify-between gap-4">
                      <span className={`rounded-full px-3 py-1 text-xs ${w.tone === "paper" ? "bg-paper text-mute" : "bg-white/10 text-white/80"}`}>{w.kind}</span>
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${w.tone === "paper" ? "bg-ink text-paper" : "bg-white text-ink"}`}>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                    <div className={`my-8 flex items-center gap-8 ${wide ? "md:justify-between" : "flex-col items-start"}`}>
                      <p className={`whitespace-pre-line font-serif leading-[1.02] tracking-[-0.01em] ${wide ? "text-[clamp(2.4rem,5vw,4.4rem)]" : "text-[clamp(2rem,3.4vw,2.8rem)]"}`}>
                        {w.headline}
                      </p>
                      <div className={wide ? "w-full max-w-[380px]" : "w-full"}>
                        <WorkCover slug={w.slug} light={w.tone === "paper"} />
                      </div>
                    </div>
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
          <p className="text-sm text-mute">Also shipped</p>
          <div className="mt-5 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {moreProjects.map((m) => (
              <a key={m.name} href={m.href} className="group flex items-start justify-between gap-3 bg-card p-6 transition-colors duration-200 ease-out hover:bg-paper">
                <span>
                  <span className="block font-semibold tracking-tight">{m.name}</span>
                  <span className="mt-1 block text-sm text-mute">{m.note}</span>
                </span>
                <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-mute transition-colors duration-200 group-hover:text-ink" />
              </a>
            ))}
          </div>
        </div>
      </Section>

      {/* SPECS */}
      <Section id="specs" label="Tech specs" title={<>Every number <span className="text-mute">checks out</span></>}>
        <div className="divide-y divide-line border-y border-line">
          {specs.map((g) => (
            <Reveal key={g.group} className="grid gap-6 py-10 md:grid-cols-[220px_1fr] md:gap-12">
              <p className="text-2xl font-semibold tracking-tight">{g.group}</p>
              <dl className="grid gap-x-12 gap-y-7 sm:grid-cols-2">
                {g.rows.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-sm text-mute">{k}</dt>
                    <dd className="mt-2 text-lg leading-snug">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* RELEASE NOTES */}
      <Section id="experience" label="Release notes" title={<>Seven versions <span className="text-mute">since 2022</span></>} intro="Every role shipped an upgrade. Newest first.">
        <Timeline />
      </Section>

      {/* AVAILABLE FOR EVERYONE */}
      <Section dark label="Compatibility" title={<>Available for everyone <span className="text-white/50">who needs to grow</span></>}>
        <div className="grid gap-4 md:grid-cols-2">
          {audiences.map((a, i) => (
            <Reveal key={a.who} delay={(i % 2) * 0.06} className="rounded-3xl border border-white/10 p-8 md:p-10">
              <p className="text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight tracking-[-0.02em]">
                <span className="font-semibold">{a.who}</span> <span className="text-white/55">{a.why}</span>
              </p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* LIBRARY */}
      <Section id="library" label="Library" title={<>The thinking <span className="text-mute">behind the work</span></>} intro={`${library.length} research papers, articles, case studies and notes. Sourced, dated and labelled for what they are.`}>
        <div className="grid gap-4 md:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={docUrl(p)} delay={i * 0.06}>
              <Link href={docUrl(p)} className={`group flex h-full flex-col justify-between rounded-3xl p-8 transition-colors duration-200 ease-out ${i === 0 ? "bg-ink text-paper hover:bg-soft" : "border border-line bg-card hover:border-ink/20"}`}>
                <p className={`text-xs ${i === 0 ? "text-white/50" : "text-mute"}`}>{KINDS.find((k) => k.kind === p.kind)?.singular} · {p.minutes} min read</p>
                <h3 className="mt-8 text-2xl font-semibold leading-snug tracking-tight">{p.title}</h3>
                <p className={`mt-3 text-[15px] leading-relaxed ${i === 0 ? "text-white/60" : "text-mute"}`}>{p.description}</p>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-2">
          {KINDS.map((k) => (
            <Link key={k.kind} href={`/${k.kind}`} className="rounded-full bg-card px-4 py-2 text-sm ring-1 ring-line transition-shadow duration-200 hover:ring-ink/30">
              {k.label} <span className="text-mute">· {library.filter((d) => d.kind === k.kind).length}</span>
            </Link>
          ))}
          <Link href="/writing" className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm text-paper transition-colors duration-200 hover:bg-soft">Open the library <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" label="FAQ" title="Questions about the product">
        <div className="divide-y divide-line rounded-3xl border border-line bg-card px-6 md:px-10">
          {faqs.map((f) => (
            <details key={f.q} className="group py-7">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium tracking-tight">
                {f.q}
                <Plus className="h-5 w-5 shrink-0 text-mute transition-transform duration-200 ease-out group-open:rotate-45" />
              </summary>
              <p className="mt-4 max-w-3xl leading-relaxed text-mute">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-ink px-6 pt-28 pb-24 text-paper md:pt-40">
        <div className="relative mx-auto max-w-6xl rounded-[32px] border border-white/10 px-8 py-20 text-center md:py-28">
          <Reveal>
            <h2 className="text-[clamp(3rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
              Available now
            </h2>
            <p className="mx-auto mt-8 max-w-xl text-lg text-white/70">
              Building something interesting, or need someone who moves fast across product and growth? Let&apos;s talk.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a href={profile.bookingUrl} className="group inline-flex items-center gap-2 rounded-full bg-cobalt px-8 py-4 font-medium text-white transition-[background-color,transform] duration-200 ease-out hover:bg-cobalt-deep active:scale-[.98]">
                Get Dev <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href={profile.socials.linkedin} rel="me" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 font-medium text-white transition-[background-color,transform] duration-200 ease-out hover:bg-white/10 active:scale-[.98]">
                Message on LinkedIn
              </a>
            </div>
            <p className="mt-6 font-mono text-sm text-white/50">{profile.email}</p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
