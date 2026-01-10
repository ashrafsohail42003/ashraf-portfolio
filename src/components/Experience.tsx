"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, MapPin } from "lucide-react";

const history = [
    {
        type: "work",
        title: "Software Engineer Intern",
        company: "Future Tech Solutions | Project Team",
        period: "Jul 2025 - Dec 2025",
        location: "Remote",
        description: "Architected and optimized mission-critical web interfaces using Next.js. Engineered seamless data synchronization layers with Supabase and collaborated within a high-velocity agile environment.",
        tags: ["Next.js", "Supabase", "Service Layer"],
    },
    {
        type: "work",
        title: "Frontend Engineering Specialist",
        company: "Academy Program & Personal Labs",
        period: "Feb 2025 - Jun 2025",
        location: "Gaza, Palestine",
        description: "Developed a library of reusable UI components and refined folder architectures for large-scale React applications. Focused on performance-driven development and pixel-perfect design-to-code methodology.",
        tags: ["React Core", "Architecture", "UI/UX"],
    },
    {
        type: "edu",
        title: "BSc in Computer Engineering",
        company: "Islamic University of Gaza",
        period: "2021 - 2026",
        location: "Gaza, Palestine",
        description: "Focusing on Software Engineering and AI. Graduating with Honored Distinction (GPA: 88%).",
        tags: ["High Honors", "AI/ML Base"],
    },
];

export default function Experience() {
    return (
        <section
            id="experience"
            className="py-24 px-6 relative"
            aria-labelledby="experience-heading"
        >
            <div className="max-w-4xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4 italic">
                        Professional <span className="text-gradient">Journey</span>
                    </h2>
                    <p className="text-white/40">From academic excellence to architecting web solutions.</p>
                </div>

                {/* Timeline */}
                <div className="relative space-y-12">
                    {/* Vertical Line */}
                    <div
                        className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-aura-purple via-aura-cyan to-transparent opacity-20 hidden md:block"
                        aria-hidden="true"
                    />

                    {history.map((item, i) => (
                        <motion.article
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`relative flex flex-col md:flex-row gap-8 ${i % 2 === 0 ? "md:flex-row-reverse" : ""
                                }`}
                        >

                            {/* Content Card */}
                            <div className="md:w-1/2 pl-16 md:pl-0">
                                <div
                                    className={`glass p-8 rounded-[2.5rem] border border-white/5 hover:border-white/10 transition-all group ${i % 2 === 0 ? "md:mr-12" : "md:ml-12"
                                        }`}
                                >
                                    {/* Meta Info */}
                                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                                        <div className="flex items-center gap-3 text-aura-cyan text-[10px] font-black uppercase tracking-widest">
                                            <Calendar size={14} aria-hidden="true" />
                                            <time>{item.period}</time>
                                        </div>
                                        <div className="flex items-center gap-2 text-white/30 text-[10px] font-bold uppercase tracking-widest">
                                            <MapPin size={12} aria-hidden="true" />
                                            <span>{item.location}</span>
                                        </div>
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-aura-purple transition-colors">
                                        {item.title}
                                    </h3>

                                    {/* Organization */}
                                    <p className="text-aura-blue font-bold text-sm mb-6 uppercase tracking-wider">
                                        {item.company}
                                    </p>

                                    {/* Description */}
                                    <p className="text-sm text-white/50 leading-relaxed font-light mb-8 italic">
                                        {item.description}
                                    </p>

                                    {/* Tags */}
                                    <ul className="flex flex-wrap gap-2">
                                        {item.tags.map((tag) => (
                                            <li
                                                key={tag}
                                                className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-widest text-white/30"
                                            >
                                                {tag}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
