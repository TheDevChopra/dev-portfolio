"use client";
import { motion, useScroll } from "framer-motion";

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div style={{ scaleY: scrollYProgress }} className="fixed left-0 top-0 z-40 hidden h-screen w-[3px] origin-top bg-cobalt/70 lg:block" />;
}
