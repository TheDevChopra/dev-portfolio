import type { ReactNode } from "react";

export function Section({ id, label, title, intro, children, dark }: {
  id?: string; label: string; title: ReactNode; intro?: string; children: ReactNode; dark?: boolean;
}) {
  return (
    <section id={id} className={dark ? "bg-ink text-paper" : ""}>
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid gap-6 md:grid-cols-[220px_1fr] md:gap-12">
          <p className={`flex items-center gap-2 pt-3 text-sm ${dark ? "text-white/50" : "text-mute"}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-white/30" : "bg-ink/30"}`} />
            {label}
          </p>
          <div>
            <h2 className="max-w-3xl text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.035em] md:text-[56px]">{title}</h2>
            {intro && <p className={`mt-5 max-w-2xl text-lg leading-relaxed ${dark ? "text-white/60" : "text-mute"}`}>{intro}</p>}
          </div>
        </div>
        <div className="mt-16">{children}</div>
      </div>
    </section>
  );
}
