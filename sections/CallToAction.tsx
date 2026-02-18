"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function CallToAction() {
    return (
        <section className="flex min-h-[60vh] flex-col items-center justify-center bg-black px-6 text-center">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-5xl font-bold tracking-tighter text-white sm:text-7xl md:text-8xl"
            >
                Building something ambitious?
            </motion.h2>

            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 1 }}
                className="mt-8 text-2xl text-gray-500 italic"
            >
                Let&apos;s build it properly.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="mt-12"
            >
                <Button variant="primary" className="text-lg px-10 py-4">
                    Start a Conversation
                </Button>
            </motion.div>
        </section>
    );
}
