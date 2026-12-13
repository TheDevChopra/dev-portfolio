import Link from "next/link";
import { profile } from "@/content/profile";

const links = [
  ["Features", "/#features"],
  ["Work", "/#work"],
  ["Specs", "/#specs"],
  ["Releases", "/#experience"],
  ["Writing", "/writing"],
  ["About", "/about"],
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-line bg-paper/75 pl-5 pr-2 shadow-[0_1px_0_rgba(255,255,255,.8)_inset,0_8px_30px_-12px_rgba(12,12,13,.18)] backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-ink font-serif text-[15px] italic text-paper">d</span>
          Dev Chopra
        </Link>
        <div className="hidden items-center gap-7 text-[14px] text-mute md:flex">
          {links.map(([l, h]) => (
            <Link key={h} href={h} className="transition hover:text-ink">{l}</Link>
          ))}
        </div>
        <a href={profile.bookingUrl} className="rounded-full bg-ink px-4 py-2 text-[14px] font-medium text-paper transition hover:bg-cobalt">
          Get Dev
        </a>
      </nav>
    </header>
  );
}
