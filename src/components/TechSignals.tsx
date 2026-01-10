"use client";

import { motion } from "framer-motion";
import { Activity, Brain, Zap, Target } from "lucide-react";

const signals = [
    {
        icon: <Code className="text-aura-purple" />,
        label: "Clean Code",
        value: "98%",
        desc: "SOLID & OOP Principles",
    },
    {
        icon: <Zap className="text-aura-cyan" />,
        label: "Performance",
        value: "<1.2s",
        desc: "Optimized LCP / TBT",
    },
    {
        icon: <Brain className="text-aura-blue" />,
        label: "AI Insight",
        value: "DL/ML",
        desc: "PyTorch & Math Found.",
    },
    {
        icon: <Target className="text-white" />,
        label: "Precision",
        value: "Pixel Perfect",
        desc: "Figma to React Logic",
    }
];

import { Code } from "lucide-react";

export default function TechSignals() {
    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 glass rounded-[2.5rem] border border-white/5">
            {signals.map((signal, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex flex-col items-center text-center p-4 rounded-3xl hover:bg-white/5 transition-colors group"
                >
                    <div className="p-3 bg-white/5 rounded-2xl mb-4 group-hover:bg-aura-purple/20 transition-colors">
                        {signal.icon}
                    </div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-white/30 mb-1">{signal.label}</p>
                    <h4 className="text-xl font-black mb-1">{signal.value}</h4>
                    <p className="text-[10px] text-white/50">{signal.desc}</p>
                </motion.div>
            ))}
        </div>
    );
}
