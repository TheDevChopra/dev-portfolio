"use client";

import { SectionWrapper } from "@/components/ui/SectionWrapper";

export function About() {
    return (
        <section className="bg-black py-20 px-6 md:px-20">
            <div className="mx-auto max-w-4xl text-center">
                <SectionWrapper>
                    <h2 className="text-3xl font-bold text-white md:text-4xl">Dev Chopra</h2>
                    <p className="mt-4 text-lg text-accent-blue">
                        Product Manager | Designer | Marketer
                    </p>
                </SectionWrapper>

                <SectionWrapper delay={0.2}>
                    <p className="mt-8 text-xl leading-relaxed text-gray-400 md:text-2xl">
                        I build early-stage products across strategy, UX, and growth. I thrive in zero-to-one environments where clarity, speed, and ownership matter.
                    </p>
                </SectionWrapper>
            </div>
        </section>
    );
}
