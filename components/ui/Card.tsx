"use client";

import { motion } from "framer-motion";

interface CardProps {
    title: string;
    items: string[];
    delay?: number;
}

export function Card({ title, items, delay = 0 }: CardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay }}
            className="group relative border border-white p-8 transition-all duration-500 hover:-translate-y-2 hover:border-accent-blue"
        >
            <h3 className="mb-6 text-xl font-bold text-white transition-colors duration-300 group-hover:text-accent-blue">
                {title}
            </h3>
            <ul className="space-y-3">
                {items.map((item, index) => (
                    <li key={index} className="text-sm text-gray-300 group-hover:text-white transition-colors">
                        {item}
                    </li>
                ))}
            </ul>
            {/* Subtle glow effect on hover could be added here if needed */}
        </motion.div>
    );
}
