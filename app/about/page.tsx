import type { Metadata } from "next";
import { profile, faqs } from "@/content/profile";

export const metadata: Metadata = {
  title: "About Dev Chopra",
  description: profile.oneLiner,
  alternates: { canonical: "/about" },
};

/** The canonical "entity page". Search and answer engines should treat this as the answer to "who is Dev Chopra". */
export default function About() {
  return (
    <main className="mx-auto max-w-3xl px-6 pt-36 pb-24">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal">About</p>
      <h1 className="mt-4 text-5xl font-semibold tracking-tight md:text-7xl">
        Dev Chopra<span className="text-signal">.</span>
      </h1>
      <p className="mt-3 text-xl text-mute">{profile.role}</p>

      <div className="prose-dc mt-12">
        <p><strong>{profile.oneLiner}</strong></p>
        <p>{profile.shortBio}</p>
        {/* TODO: add 2–3 paragraphs of real story: background, how you got into growth, notable companies, what you believe. Specifics win. */}
        <h2>What I work on</h2>
        <ul>{profile.knowsAbout.map((k) => <li key={k}>{k}</li>)}</ul>
        <h2>Quick facts</h2>
        <ul>
          <li><strong>Name:</strong> {profile.name}</li>
          <li><strong>Role:</strong> {profile.role}</li>
          <li><strong>Based:</strong> {profile.location}</li>
          <li><strong>Works with:</strong> Seed to Series B B2B SaaS and AI startups, primarily in the US</li>
          <li><strong>Contact:</strong> <a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><strong>Elsewhere:</strong> <a href={profile.socials.linkedin} rel="me">LinkedIn</a> · <a href={profile.socials.x} rel="me">X</a> · <a href={profile.socials.github} rel="me">GitHub</a></li>
        </ul>
        {faqs.slice(1).map((f) => (
          <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>
        ))}
      </div>
    </main>
  );
}
