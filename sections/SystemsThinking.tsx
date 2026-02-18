"use client";

import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { motion } from "framer-motion";

export function SystemsThinking() {
    return (
        <section className="bg-black py-20 px-6 md:px-20">
            <SectionWrapper>
                <h2 className="mb-12 text-4xl font-bold tracking-tight text-white md:text-5xl">
                    I Think in Systems, Not Screens.
                </h2>
            </SectionWrapper>

            <div className="relative mt-12 w-full overflow-hidden border border-white/20 bg-neutral-900/50 p-8 md:p-16">
                {/* Wireframe mock visual */}
                <div className="grid grid-cols-12 gap-4 h-[400px] md:h-[600px] relative">

                    {/* Sidebar */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="col-span-3 border border-dashed border-white/30 p-4"
                    >
                        <div className="mb-8 h-8 w-24 bg-white/10" />
                        <div className="space-y-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="h-4 w-full bg-white/5" />
                            ))}
                        </div>
                        <div className="absolute bottom-4 left-4 right-4 h-12 bg-white/10" />
                        <span className="absolute top-2 right-2 text-xs text-accent-blue font-mono">Navigation</span>
                    </motion.div>

                    {/* Main Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="col-span-9 flex flex-col gap-4"
                    >
                        {/* Header */}
                        <div className="h-16 w-full border border-dashed border-white/30 p-4 flex items-center justify-between">
                            <div className="h-4 w-32 bg-white/10" />
                            <div className="h-8 w-8 rounded-full bg-white/10" />
                            <span className="absolute top-2 right-2 text-xs text-accent-green font-mono">Controls</span>
                        </div>

                        {/* Dynamic Content Area */}
                        <div className="flex-1 border border-dashed border-white/30 p-6 relative">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="grid grid-cols-2 gap-8 w-full max-w-lg">
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.6 }}
                                        className="h-32 border border-white/10 bg-white/5 p-4"
                                    >
                                        <span className="text-xs text-gray-500 font-mono">Input Loop</span>
                                    </motion.div>
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.7 }}
                                        className="h-32 border border-white/10 bg-white/5 p-4"
                                    >
                                        <span className="text-xs text-gray-500 font-mono">Feedback Output</span>
                                    </motion.div>
                                </div>
                            </div>
                            <span className="absolute bottom-2 right-2 text-xs text-accent-violet font-mono">Feedback Loops</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
