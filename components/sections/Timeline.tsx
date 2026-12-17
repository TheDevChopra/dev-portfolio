"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/content/profile";

/** Release notes: a version line that draws itself as you scroll; each node lights up as it is reached. */
export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div ref={ref} className="relative">
      <div aria-hidden="true" className="absolute left-[11px] top-2 bottom-2 w-px bg-line md:left-[231px]" />
      <motion.div aria-hidden="true" style={{ scaleY }} className="absolute left-[11px] top-2 bottom-2 w-[2px] origin-top bg-ink md:left-[230px]" />
      <ol className="relative">
      {experience.map((r, i) => {
        const v = experience.length - i;
        return (
          <motion.li
            key={`${r.company}-${r.when}`}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative grid gap-3 pb-14 pl-12 md:grid-cols-[200px_1fr] md:gap-16 md:pl-0"
          >
            <div className="md:pr-6 md:text-right">
              <p className={`inline-flex rounded-full px-3 py-1 font-mono text-sm ${r.current ? "bg-ink text-paper" : "bg-card text-ink ring-1 ring-line"}`}>
                v{v}.0{r.current ? " · current" : ""}
              </p>
              <p className="mt-2 text-sm text-mute">{r.when}</p>
            </div>
            <motion.span
              initial={{ backgroundColor: "#f6f5f1" }} whileInView={{ backgroundColor: "#0c0c0d" }} viewport={{ once: true, margin: "-30% 0px" }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-[4px] top-1.5 h-4 w-4 rounded-full border-2 border-ink md:left-[223px]"
            />
            <div>
              <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
                {r.title} <span className="font-normal text-mute">at</span> {r.company}
              </h3>
              <p className="mt-1 text-sm text-mute">{r.note}</p>
              <p className="mt-4 max-w-2xl leading-relaxed text-soft">{r.summary}</p>
            </div>
          </motion.li>
        );
      })}
      </ol>
    </div>
  );
}
