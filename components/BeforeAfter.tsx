"use client";
import Image from "next/image";
import { useState } from "react";

export type Compare = { title: string; note: string; before: string; after: string; beforeLabel: string; afterLabel: string };

/** Two same-size screenshots with a draggable divider. The range input makes it work by keyboard and touch. */
export function BeforeAfter({ title, note, before, after, beforeLabel, afterLabel }: Compare) {
  const [x, setX] = useState(50);
  return (
    <figure>
      <div className="relative aspect-[964/602] overflow-hidden rounded-3xl border border-line bg-ink has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-cobalt">
        <Image src={after} alt={`${title}, after: ${afterLabel}`} fill sizes="(min-width: 1024px) 976px, 100vw" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>
          <Image src={before} alt={`${title}, before: ${beforeLabel}`} fill sizes="(min-width: 1024px) 976px, 100vw" className="object-cover" />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${x}%` }}>
          <span className="absolute top-1/2 left-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-sm text-ink shadow-lg">↔</span>
        </div>
        <input
          type="range" min={0} max={100} value={x} onChange={(e) => setX(Number(e.target.value))}
          aria-label={`${title}: slide between before and after`}
          className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>
      <div className="mt-3 flex justify-between text-xs text-mute"><span>Before · {beforeLabel}</span><span>After · {afterLabel}</span></div>
      <figcaption className="mt-3 max-w-2xl"><span className="font-medium">{title}.</span> <span className="text-mute">{note}</span></figcaption>
    </figure>
  );
}
