"use client";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { features } from "@/content/profile";
import { featureArt } from "@/components/art/FeatureArt";

/** Pinned scrollytelling: the illustration stays put while the four features scroll past it. */
export function FeatureScroller() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(features.length - 1, Math.floor(v * features.length))));
  const Art = featureArt[active];

  return (
    <section id="features" className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-6 pt-24 md:pt-32">
        <p className="flex items-center gap-2 text-sm text-white/50"><span className="h-1.5 w-1.5 rounded-full bg-cobalt" />Features</p>
        <h2 className="mt-5 max-w-3xl text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.035em] md:text-[64px]">
          Four things it does <span className="font-serif font-normal italic text-cobalt">out of the box.</span>
        </h2>
      </div>

      {/* desktop: pinned */}
      <div ref={ref} className="relative hidden md:block" style={{ height: `${features.length * 90}vh` }}>
        <div className="sticky top-0 mx-auto grid h-screen max-w-6xl grid-cols-[1fr_1.05fr] items-center gap-16 px-6">
          <ol className="space-y-9">
            {features.map((f, i) => (
              <li key={f.name} className="transition-all duration-500" style={{ opacity: i === active ? 1 : 0.28, transform: `translateX(${i === active ? 0 : -8}px)` }}>
                <p className="font-mono text-xs text-white/40">Feature 0{i + 1}</p>
                <h3 className="mt-2 text-3xl font-semibold tracking-[-0.03em]">{f.name}</h3>
                <div className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: i === active ? "1fr" : "0fr" }}>
                  <div className="overflow-hidden">
                    <p className="mt-3 max-w-md leading-relaxed text-white/60">{f.body}</p>
                    <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/80">
                      <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />{f.proof}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div className="relative aspect-square w-full rounded-[40px] bg-paper p-6 text-ink shadow-[0_60px_120px_-40px_rgba(43,68,255,.45)]">
            <AnimatePresence mode="wait">
              <motion.div key={active} className="h-full w-full"
                initial={{ opacity: 0, scale: 0.96, rotate: -1.5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 1.03, rotate: 1 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
                <Art />
              </motion.div>
            </AnimatePresence>
            <div className="absolute bottom-6 right-6 flex gap-1.5">
              {features.map((_, i) => <span key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-cobalt" : "w-1.5 bg-ink/20"}`} />)}
            </div>
          </div>
        </div>
      </div>

      {/* mobile: stacked */}
      <div className="space-y-14 px-6 py-16 md:hidden">
        {features.map((f, i) => {
          const A = featureArt[i];
          return (
            <div key={f.name}>
              <div className="aspect-square rounded-[28px] bg-paper p-4"><A /></div>
              <p className="mt-6 font-mono text-xs text-white/40">Feature 0{i + 1}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">{f.name}</h3>
              <p className="mt-3 leading-relaxed text-white/60">{f.body}</p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/80">
                <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />{f.proof}
              </p>
            </div>
          );
        })}
      </div>
      <div className="h-16 md:h-24" />
    </section>
  );
}
