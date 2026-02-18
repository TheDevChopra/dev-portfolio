"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function Hero() {
    return (
        <section className="relative flex min-h-screen flex-col justify-center px-6 pt-20 md:px-20">
            <div className="max-w-5xl">
                <motion.h1
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-6xl font-bold tracking-tighter sm:text-8xl md:text-9xl selection:bg-accent-blue selection:text-white"
                >
                    Zero &rarr; One <br /> Product Builder
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="mt-8 max-w-2xl text-xl text-gray-400 md:text-2xl"
                >
                    I help early-stage startups turn ideas into usable, lovable, scalable products. <br />
                    <span className="text-white">Product Strategy. Design Systems. Growth Architecture.</span>
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="mt-12 flex items-center gap-6"
                >
                    <Button variant="primary">View Work</Button>
                    <Button variant="minimal">Let&apos;s Build</Button>
                </motion.div>
            </div>
        </section>
    );
}
