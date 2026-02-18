"use client";

import { SectionWrapper } from "@/components/ui/SectionWrapper";

const fitItems = [
    "Async-first",
    "Fast iteration cycles",
    "No ego around pivots",
    "Clear communication",
    "High output",
    "Founder mentality",
];

export function FounderFit() {
    return (
        <section className="bg-black py-20 px-6 md:px-20">
            <SectionWrapper>
                <h2 className="mb-16 text-4xl font-bold tracking-tight text-white md:text-5xl">
                    Built for Early-Stage Chaos.
                </h2>
            </SectionWrapper>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {fitItems.map((item, index) => (
                    <SectionWrapper key={index} delay={index * 0.1}>
                        <div className="group flex h-32 items-center justify-center border border-white/10 bg-neutral-900/10 transition-colors duration-300 hover:border-accent-blue/50 hover:bg-neutral-900/30">
                            <span className="text-xl font-medium text-gray-400 transition-colors group-hover:text-accent-blue">
                                {item}
                            </span>
                        </div>
                    </SectionWrapper>
                ))}
            </div>
        </section>
    );
}
