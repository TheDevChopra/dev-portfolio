"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/Button";

interface CaseStudy {
    id: string;
    title: string;
    outcome: string;
    details: {
        problem: string;
        insight: string;
        solution: string;
        execution: string;
        result: string;
    };
}

const caseStudies: CaseStudy[] = [
    {
        id: "narranova",
        title: "Narranova Labs",
        outcome: "Built a high-fidelity AI video platform from scratch.",
        details: {
            problem: "Existing AI video tools were fragmented and lacked cohesive workflow.",
            insight: "Creators need a DAW-like experience for AI generation, not just prompt boxes.",
            solution: "Developed a unified node-based editor for AI media generation.",
            execution: "Next.js frontend, Python backend, custom node engine in 3 weeks.",
            result: "Onboarded first 50 beta users, 40% retention week 1.",
        },
    },
    {
        id: "daw-system",
        title: "Track Console UI",
        outcome: "Designed a complex audio editing interface for web.",
        details: {
            problem: "Web-based audio editors suffer from latency and poor UX.",
            insight: "Keybindings and spatial memory are critical for pro users.",
            solution: "Implemented a canvas-based rendering engine for high performance.",
            execution: "Used React + WebGL, optimizing interaction to <16ms.",
            result: "Reduced editing time by 3x compared to competitors.",
        },
    },
    {
        id: "ai-ltv",
        title: "AI eCommerce Growth",
        outcome: "Automated LTV optimization using predictive AI.",
        details: {
            problem: "E-comm brands struggle to predict customer lifetime value early.",
            insight: "First-purchase data combined with behavioral signals predicts 90-day LTV.",
            solution: "Built a model to segment users and trigger personalized emails.",
            execution: "Integrated with Shopify API, processed 10k orders/day.",
            result: "Increased LTV by 25% for pilot clients.",
        },
    },
];

export function SelectedWork() {
    const [expandedId, setExpandedId] = useState<string | null>(null);

    return (
        <section className="bg-black py-20 px-6 md:px-20">
            <SectionWrapper>
                <h2 className="mb-16 text-4xl font-bold tracking-tight text-white md:text-5xl">
                    Selected Work
                </h2>
            </SectionWrapper>

            <div className="flex flex-col border-t border-white/20">
                {caseStudies.map((project) => (
                    <div key={project.id} className="border-b border-white/20">
                        <button
                            onClick={() => setExpandedId(expandedId === project.id ? null : project.id)}
                            className="group flex w-full flex-col justify-between py-12 text-left md:flex-row md:items-center"
                        >
                            <div className="space-y-2">
                                <h3 className="text-3xl font-bold text-white transition-colors group-hover:text-accent-blue md:text-4xl">
                                    {project.title}
                                </h3>
                                <p className="text-gray-400 group-hover:text-white transition-colors">
                                    {project.outcome}
                                </p>
                            </div>
                            <div className="mt-4 md:mt-0">
                                <span className={`text-sm tracking-widest uppercase transition-colors ${expandedId === project.id ? "text-accent-blue" : "text-white group-hover:text-accent-blue"}`}>
                                    {expandedId === project.id ? "Close" : "View Case Study"}
                                </span>
                            </div>
                        </button>

                        <AnimatePresence>
                            {expandedId === project.id && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
                                    className="overflow-hidden bg-white/5"
                                >
                                    <div className="grid gap-8 p-8 md:grid-cols-2 lg:grid-cols-3">
                                        <div className="space-y-4">
                                            <h4 className="text-sm font-bold uppercase tracking-wider text-accent-blue">Problem & Insight</h4>
                                            <p className="text-gray-300">{project.details.problem}</p>
                                            <p className="text-gray-300 italic">"{project.details.insight}"</p>
                                        </div>
                                        <div className="space-y-4">
                                            <h4 className="text-sm font-bold uppercase tracking-wider text-accent-green">Solution & Execution</h4>
                                            <p className="text-gray-300">{project.details.solution}</p>
                                            <p className="text-gray-300">{project.details.execution}</p>
                                        </div>
                                        <div className="space-y-4">
                                            <h4 className="text-sm font-bold uppercase tracking-wider text-accent-violet">Result</h4>
                                            <p className="text-white text-lg font-medium">{project.details.result}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>
        </section>
    );
}
