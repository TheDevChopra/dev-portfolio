"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { ReactNode } from "react";

/** 3D tilt toward the cursor, with a moving sheen. */
export function Tilt({ children, className, max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  const px = useMotionValue(0.5), py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 160, damping: 18 });
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 160, damping: 18 });
  const sheen = useTransform([px, py] as never, ([a, b]: number[]) => `radial-gradient(600px circle at ${a * 100}% ${b * 100}%, rgba(255,255,255,.18), transparent 40%)`);
  return (
    <div style={{ perspective: 1200 }} className={className}>
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="relative h-full"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width); py.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => { px.set(0.5); py.set(0.5); }}
      >
        {children}
        <motion.div style={{ background: sheen }} className="pointer-events-none absolute inset-0 rounded-[28px]" />
      </motion.div>
    </div>
  );
}
