"use client";

import { SectionWrapper } from "@/components/ui/SectionWrapper";

const philosophies = [
    "Ship fast.",
    "Validate faster.",
    "Design for clarity.",
    "Growth is product.",
    "PMF is earned.",
];

export function Philosophy() {
    return (
        <section className="bg-black py-32 px-6 md:px-20">
            <div className="flex flex-col gap-12 sm:gap-16">
                {philosophies.map((item, index) => (
                    <SectionWrapper key={index} delay={index * 0.1}>
                        <h2 className="text-5xl font-bold tracking-tighter text-white sm:text-7xl md:text-8xl transition-colors duration-500 hover:text-accent-blue selection:bg-accent-blue cursor-default">
                            {item}
                        </h2>
                    </SectionWrapper>
                ))}
            </div>
        </section>
    );
}
