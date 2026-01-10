"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Code, Shield, GraduationCap, X, ChevronRight } from "lucide-react";
import Image from "next/image";

interface Project {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    longDescription: string;
    tags: string[];
    span: string;
    icon: React.ReactNode;
    image: string;
    github: string;
    live?: string;
    techDetails: string[];
}

const projects: Project[] = [
    {
        id: "ecommerce",
        title: "E-Commerce Core",
        subtitle: "Enterprise Solution",
        description: "Multi-store platform with smart search, buyer dashboards, and advanced state management.",
        longDescription: "A comprehensive e-commerce front-end engine built for scale. It features a modular cart system, dynamic search with filters, and a secure buyer dashboard. Developed with a focus on performant rendering and clean architectural boundaries.",
        tags: ["Next.js", "React", "Tailwind", "MUI"],
        span: "bento-col-2 bento-row-2",
        icon: <Code className="text-aura-purple" />,
        image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1000",
        github: "https://github.com/ashrafsohail42003",
        techDetails: ["App Router Architecture", "Context API & State Management", "Bespoke UI Components", "Optimized SEO Layer"]
    },
    {
        id: "lockedin",
        title: "LOCKED_IN",
        subtitle: "Security & Management",
        description: "A task management ecosystem with refined security and folder-based architecture.",
        longDescription: "A productivity tool that emphasizes local-first security and organized workflows. This project involved complex state synchronization and a highly responsive dashboard interface.",
        tags: ["Next.js", "PHP", "Security"],
        span: "bento-col-2 bento-row-1",
        icon: <Shield className="text-aura-blue" />,
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000",
        github: "https://github.com/ashrafsohail42003",
        techDetails: ["Secure Auth Implementation", "Folder System Logic", "Responsive Dashboard", "Agile Task Flow"]
    },
    {
        id: "studymate",
        title: "StudyMate",
        subtitle: "Academic OS",
        description: "An intelligent platform for academic task management and study planning.",
        longDescription: "Designed to help students organize their academic life, StudyMate uses an intuitive UI to manage deadlines, grades, and resources. Built with a focus on accessibility and ease of use.",
        tags: ["React", "Supabase", "UX"],
        span: "bento-col-2 bento-row-1",
        icon: <GraduationCap className="text-aura-cyan" />,
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1000",
        github: "https://github.com/ashrafsohail42003",
        techDetails: ["Supabase Real-time DB", "Personalized Scheduling", "Modular UI Library", "Performance Audited"]
    }
];

export default function ProjectsBento() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    return (
        <section id="projects" className="relative">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4 italic">
                            Featured <span className="text-gradient">Artifacts</span>
                        </h2>
                        <p className="text-white/40 max-w-xl">
                            Selected works proving engineering precision and modern web aesthetics.
                        </p>
                    </div>
                </div>

                <div className="bento-grid">
                    {projects.map((item, i) => (
                        <motion.div
                            key={item.id}
                            onClick={() => setSelectedProject(item)}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`glass group relative overflow-hidden p-8 rounded-[2.5rem] border border-white/5 flex flex-col justify-between ${item.span} cursor-pointer hover:border-aura-purple/30 transition-all duration-500`}
                        >
                            {/* Background Transition */}
                            <div className="absolute inset-0 bg-gradient-to-br from-aura-purple/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-aura-purple/20 transition-colors duration-500">
                                        {item.icon}
                                    </div>
                                    <div className="flex gap-2">
                                        {item.tags.map(tag => (
                                            <span key={tag} className="text-[10px] font-black uppercase tracking-widest bg-white/5 text-white/40 px-3 py-1 rounded-lg border border-white/5">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <p className="text-[10px] uppercase font-bold tracking-[0.3em] text-aura-cyan mb-2">{item.subtitle}</p>
                                    <h3 className="text-3xl font-black tracking-tight group-hover:text-white transition-colors">{item.title}</h3>
                                </div>
                            </div>

                            <div className="relative z-10 mt-8">
                                <p className="text-white/50 text-base font-light leading-relaxed mb-6 line-clamp-2">
                                    {item.description}
                                </p>
                                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-white/20 group-hover:text-aura-cyan transition-colors">
                                    Click to explore <ChevronRight size={14} />
                                </div>
                            </div>

                            {/* Decorative Circle */}
                            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-aura-purple/5 blur-[50px] rounded-full group-hover:bg-aura-purple/20 transition-all duration-700" />
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Project Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6 md:p-12">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedProject(null)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-xl"
                        />

                        <motion.div
                            layoutId={selectedProject.id}
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-5xl glass rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl overflow-y-auto max-h-[90vh]"
                        >
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-8 right-8 z-50 w-12 h-12 glass rounded-2xl flex items-center justify-center border border-white/10 hover:border-white/30 transition-all"
                            >
                                <X size={20} />
                            </button>

                            <div className="grid grid-cols-1 md:grid-cols-2">
                                <div className="relative h-64 md:h-full min-h-[400px]">
                                    <Image
                                        src={selectedProject.image}
                                        alt={selectedProject.title}
                                        fill
                                        className="object-cover opacity-60"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent hidden md:block" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent md:hidden" />
                                </div>

                                <div className="p-10 md:p-16 flex flex-col justify-center">
                                    <span className="text-xs font-black uppercase tracking-[0.3em] text-aura-cyan mb-4">Project Deep-Dive</span>
                                    <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6 italic">{selectedProject.title}</h2>

                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {selectedProject.tags.map(tag => (
                                            <span key={tag} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-white/60">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <p className="text-lg text-white/60 font-light leading-relaxed mb-10">
                                        {selectedProject.longDescription}
                                    </p>

                                    <div className="space-y-4 mb-12">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-white/30">Technical Implementation</p>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {selectedProject.techDetails.map(detail => (
                                                <div key={detail} className="flex items-center gap-3">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-aura-purple shadow-[0_0_8px_#a855f7]" />
                                                    <span className="text-xs font-bold text-white/70">{detail}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <a
                                            href={selectedProject.github}
                                            target="_blank"
                                            className="flex-1 py-4 glass rounded-2xl border border-white/10 flex items-center justify-center gap-3 font-black text-xs uppercase tracking-widest hover:bg-white/5 transition-all"
                                        >
                                            <Github size={18} /> Source Code
                                        </a>
                                        {selectedProject.live && (
                                            <a
                                                href={selectedProject.live}
                                                target="_blank"
                                                className="flex-1 py-4 bg-white text-black rounded-2xl flex items-center justify-center gap-3 font-black text-xs uppercase tracking-widest hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all"
                                            >
                                                <ExternalLink size={18} /> Live Demo
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
