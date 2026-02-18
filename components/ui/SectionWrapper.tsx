"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils"; // We need to create lib/utils or just inline cn
import { ReactNode } from "react";

// Just in case lib/utils doesn't exist yet, I'll inline cn here or import from a utility file I should create.
// I will create lib/utils.ts next.

interface SectionWrapperProps {
    children: ReactNode;
    className?: string;
    delay?: number;
}

export function SectionWrapper({ children, className, delay = 0 }: SectionWrapperProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
