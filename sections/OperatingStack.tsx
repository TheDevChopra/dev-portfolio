"use client";

import { Card } from "@/components/ui/Card";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export function OperatingStack() {
    return (
        <section className="bg-black py-20 px-6 md:px-20">
            <SectionWrapper>
                <h2 className="mb-16 text-4xl font-bold tracking-tight text-white md:text-5xl">
                    Operating Stack
                </h2>
            </SectionWrapper>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                <Card
                    title="Product Strategy"
                    items={[
                        "MVP scoping",
                        "User validation",
                        "Feature prioritization",
                        "Founder collaboration",
                    ]}
                    delay={0}
                />
                <Card
                    title="Product Design"
                    items={[
                        "Systems thinking",
                        "Interaction architecture",
                        "Auto Layout mastery",
                        "Prototype velocity",
                    ]}
                    delay={0.2}
                />
                <Card
                    title="Product Marketing"
                    items={[
                        "Positioning clarity",
                        "Landing architecture",
                        "Growth loops",
                        "Conversion logic",
                    ]}
                    delay={0.4}
                />
            </div>
        </section>
    );
}
