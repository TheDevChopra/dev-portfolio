import type { ReactNode } from "react";

export function Section({ id, eyebrow, title, children }: { id?: string; eyebrow: string; title: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-signal">{eyebrow}</p>
        <h2 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">{title}</h2>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}
