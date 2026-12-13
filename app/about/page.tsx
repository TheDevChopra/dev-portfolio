import type { Metadata } from "next";
import { profile, faqs, experience, education, credentials } from "@/content/profile";

export const metadata: Metadata = {
  title: "About Dev Chopra",
  description: profile.metaDescription,
  alternates: { canonical: "/about" },
};

/** Canonical entity page: the answer to "who is Dev Chopra" for search and answer engines. */
export default function About() {
  return (
    <main className="mx-auto max-w-3xl px-6 pt-40 pb-28">
      <p className="flex items-center gap-2 text-sm text-mute"><span className="h-1.5 w-1.5 rounded-full bg-cobalt" />About</p>
      <h1 className="mt-5 text-6xl font-semibold tracking-[-0.045em] md:text-8xl">Dev <span className="font-serif font-normal italic text-cobalt">Chopra</span></h1>
      <p className="mt-4 text-xl text-mute">{profile.roleLong}</p>
      <div className="prose-dc mt-12">
        <p><strong>{profile.oneLiner}</strong></p>
        <p>{profile.shortBio}</p>
        <h2>Experience</h2>
        <ul>{experience.map((r) => <li key={`${r.company}-${r.when}`}><strong>{r.title}</strong>, {r.company} ({r.when}). {r.summary}</li>)}</ul>
        <h2>Education</h2>
        <ul>{education.map((e) => <li key={e.title}>{e.title}, {e.school} ({e.when})</li>)}</ul>
        <h2>Recognition</h2>
        <ul>{credentials.map((c) => <li key={c}>{c}</li>)}</ul>
        <h2>Quick facts</h2>
        <ul>
          <li><strong>Based in:</strong> {profile.location}. {profile.timezoneNote}.</li>
          <li><strong>Works with:</strong> any founder or team that needs to grow, remote and worldwide</li>
          <li><strong>Contact:</strong> <a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><strong>Elsewhere:</strong> <a href={profile.socials.linkedin} rel="me">LinkedIn</a> · <a href={profile.socials.github} rel="me">GitHub</a></li>
        </ul>
        {faqs.slice(1).map((f) => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}
      </div>
    </main>
  );
}
