"use client";

import { motion } from "framer-motion";
import { Terminal, Layout, Cpu, Database, Settings } from "lucide-react";

const skillStacks = [
    {
        title: "Front-End",
        icon: <Layout size={20} className="text-aura-purple" />,
        skills: ["React 19", "Next.js 15", "Material UI (MUI)", "Tailwind CSS", "TypeScript"],
        color: "from-aura-purple/20"
    },
    {
        title: "Core & Data",
        icon: <Database size={20} className="text-aura-cyan" />,
        skills: ["Supabase", "Java / OOP", "PostgreSQL", "Data Structures", "NoSQL Foundations"],
        color: "from-aura-cyan/20"
    },
    {
        title: "AI & Tools",
        icon: <Cpu size={20} className="text-aura-blue" />,
        skills: ["Python", "PyTorch Basics", "Machine Learning", "Git / GitHub", "Linux Basics"],
        color: "from-aura-blue/20"
    }
];

export default function Skills() {
    return (
        <section id="skills" className="relative bg-transparent">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4 italic">
                        Technical <span className="text-gradient">Stacks</span>
                    </h2>
                    <p className="text-white/40">Architecting robust solutions across the stack.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {skillStacks.map((stack, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className={`glass p-10 rounded-[3rem] border border-white/5 relative group overflow-hidden`}
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${stack.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />

                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-8 border border-white/10 group-hover:border-aura-purple/30 transition-all">
                                    {stack.icon}
                                </div>
                                <h3 className="text-2xl font-black mb-8 italic">{stack.title}</h3>
                                <div className="flex flex-col gap-4">
                                    {stack.skills.map(skill => (
                                        <div key={skill} className="flex items-center gap-4 text-white/50 group-hover:text-white/90 transition-colors">
                                            <div className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-aura-cyan transition-all" />
                                            <span className="text-sm font-bold tracking-tight">{skill}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="absolute top-10 right-10 flex gap-2">
                                <Settings size={14} className="text-white/10" />
                                <div className="w-1 h-1 rounded-full bg-white/10" />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Soft Skills Overlay */}
                <div className="mt-16 py-8 border-y border-white/5 flex flex-wrap justify-center gap-12 font-black uppercase text-[10px] tracking-[0.4em] text-white/20">
                    <span>Problem Solving</span>
                    <div className="w-1 h-1 bg-white/10 rounded-full" />
                    <span>Independent Work</span>
                    <div className="w-1 h-1 bg-white/10 rounded-full" />
                    <span>Technical Communication</span>
                    <div className="w-1 h-1 bg-white/10 rounded-full" />
                    <span>Time Management</span>
                </div>
            </div>
        </section>
    );
}
