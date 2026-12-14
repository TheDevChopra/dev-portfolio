"use client";
import { animate, useInView, useMotionValue, useTransform, motion } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * Animates the numeric part of a value like "125+", "10%", "4+ yrs" or "Top 40".
 * The server HTML carries the final number (crawlers and AI assistants don't run JS); the count-up runs in the browser.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const m = value.match(/^(\D*)(\d+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const n = useMotionValue(m ? Number(m[2]) : 0);
  const text = useTransform(n, (v) => (m ? `${m[1]}${Math.round(v)}${m[3]}` : value));
  useEffect(() => {
    if (!m || !inView) return;
    n.set(0);
    const c = animate(n, Number(m[2]), { duration: 1.6, ease: [0.16, 1, 0.3, 1] });
    return () => c.stop();
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps
  return <motion.span ref={ref} className={className}>{m ? text : value}</motion.span>;
}
