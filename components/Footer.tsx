import Link from "next/link";
import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-6 pb-10">
        <div className="flex flex-col justify-between gap-10 border-t border-white/10 pt-12 md:flex-row">
          <div className="max-w-sm">
            <p className="text-2xl font-semibold tracking-tight">Dev Chopra</p>
            <p className="mt-3 text-sm leading-relaxed text-white/50">{profile.oneLiner}</p>
          </div>
          <div className="grid grid-cols-2 gap-x-14 gap-y-3 text-sm text-white/60">
            <a href={`mailto:${profile.email}`} className="transition-colors duration-200 hover:text-white">{profile.email}</a>
            <a href={profile.socials.linkedin} rel="me" className="transition-colors duration-200 hover:text-white">LinkedIn</a>
            <Link href="/research" className="transition-colors duration-200 hover:text-white">Research</Link>
            <Link href="/articles" className="transition-colors duration-200 hover:text-white">Articles</Link>
            <Link href="/case-studies" className="transition-colors duration-200 hover:text-white">Case studies</Link>
            <Link href="/blog" className="transition-colors duration-200 hover:text-white">Blog</Link>
            <a href={profile.socials.github} rel="me" className="transition-colors duration-200 hover:text-white">GitHub</a>
            <a href={profile.socials.x} rel="me" className="transition-colors duration-200 hover:text-white">X</a>
            <Link href="/topics" className="transition-colors duration-200 hover:text-white">Topics</Link>
            <Link href="/answers" className="transition-colors duration-200 hover:text-white">Questions</Link>
            <Link href="/about" className="transition-colors duration-200 hover:text-white">About</Link>
            <a href="/llms.txt" className="transition-colors duration-200 hover:text-white">llms.txt</a>
          </div>
        </div>
        <p className="mt-14 text-xs text-white/35">© {new Date().getFullYear()} Dev Chopra · {profile.location}</p>
      </div>
    </footer>
  );
}
