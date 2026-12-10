import Link from "next/link";
import { profile } from "@/content/profile";

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-ink/70 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          Dev Chopra<span className="text-signal">.</span>
        </Link>
        <div className="flex items-center gap-6 text-sm text-mute">
          <Link href="/#work" className="hidden hover:text-paper sm:block">Work</Link>
          <Link href="/#services" className="hidden hover:text-paper sm:block">Services</Link>
          <Link href="/writing" className="hidden hover:text-paper sm:block">Writing</Link>
          <Link href="/about" className="hidden hover:text-paper sm:block">About</Link>
          <a href={profile.bookingUrl} className="rounded-full bg-paper px-4 py-2 font-medium text-ink transition hover:bg-signal">
            Book a call
          </a>
        </div>
      </nav>
    </header>
  );
}
