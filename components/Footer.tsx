import Link from "next/link";
import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-3xl italic">Growth, engineered.</p>
          <p className="mt-2 max-w-sm text-sm text-mute">{profile.oneLiner}</p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-mute">
          <a href={`mailto:${profile.email}`} className="hover:text-paper">Email</a>
          <a href={profile.socials.linkedin} className="hover:text-paper" rel="me">LinkedIn</a>
          <a href={profile.socials.x} className="hover:text-paper" rel="me">X</a>
          <a href={profile.socials.github} className="hover:text-paper" rel="me">GitHub</a>
          <Link href="/writing" className="hover:text-paper">Writing</Link>
          <span>© {new Date().getFullYear()} {profile.name}</span>
        </div>
      </div>
    </footer>
  );
}
