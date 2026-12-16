"use client";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

function Word({ w, i, n, p, accent }: { w: string; i: number; n: number; p: MotionValue<number>; accent: boolean }) {
  const start = i / n, end = start + 1 / n;
  const opacity = useTransform(p, [start, end], [0.12, 1]);
  const y = useTransform(p, [start, end], [6, 0]);
  return (
    <motion.span style={{ opacity, y }} className={`inline-block ${accent ? "text-ink" : ""}`}>{w}</motion.span>
  );
}

/** Each word fades in as the paragraph scrolls through the viewport. Words wrapped in *asterisks* are set in the primary text colour. */
export function WordReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  // a word is accented if an opening * appears at or before it and its closing * hasn't been passed yet
  const flags = words.map((_, i) => {
    let on = false;
    for (let k = 0; k <= i; k++) {
      if (words[k].startsWith("*")) on = true;
      if (k < i && words[k].endsWith("*")) on = false;
    }
    return on;
  });
  return (
    <p ref={ref} className={className}>
      {words.map((raw, i) => (
        <span key={i}>
          <Word w={raw.replace(/\*/g, "")} i={i} n={words.length} p={scrollYProgress} accent={flags[i]} />
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
