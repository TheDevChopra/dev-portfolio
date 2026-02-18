"use client";

import { SectionWrapper } from "@/components/ui/SectionWrapper";

export function Growth() {
    return (
        <section className="bg-black py-20 px-6 md:px-20">
            <div className="grid gap-12 lg:grid-cols-2">
                <SectionWrapper>
                    {/* Simple Diagram */}
                    <div className="flex h-full flex-col justify-center space-y-8 border-l border-white/10 pl-8">
                        {['Acquisition', 'Activation', 'Retention', 'Expansion'].map((step, index) => (
                            <div key={step} className="group relative">
                                <div className="absolute -left-[37px] top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-white bg-black transition-colors group-hover:bg-accent-blue group-hover:border-accent-blue" />
                                <h3 className="text-2xl font-bold text-gray-500 transition-colors group-hover:text-white group-hover:translate-x-2 duration-300 cursor-default">
                                    {step}
                                </h3>
                            </div>
                        ))}
                    </div>
                </SectionWrapper>

                <SectionWrapper delay={0.2} className="flex flex-col justify-center">
                    <h2 className="mb-6 text-3xl font-bold text-white md:text-4xl">
                        Growth is not marketing.<br />
                        It&apos;s product architecture.
                    </h2>
                    <p className="max-w-md text-lg text-gray-400">
                        I design onboarding flows, retention loops, and viral mechanics directly into the user experience.
                        Marketing brings them in; Product keeps them there.
                    </p>
                </SectionWrapper>
            </div>
        </section>
    );
}
