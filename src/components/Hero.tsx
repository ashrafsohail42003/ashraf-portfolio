"use client";

import { motion } from "framer-motion";
import HeroScene from "./HeroScene";
import { Github, Linkedin, Mail, FileText, ArrowRight } from "lucide-react";

export default function Hero() {
    const handleDownloadResume = () => {
        const link = document.createElement("a");
        link.href = "/Ashraf_Kahlout_Resume.pdf";
        link.download = "Ashraf_Kahlout_Resume.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Dynamic Background */}
            <div className="absolute inset-0 z-0 opacity-40">
                <HeroScene />
            </div>

            {/* Grid Overlay for Engineering Feel */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

            {/* Content */}
            <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    {/* Status Badge */}
                    <div className="flex justify-center mb-8">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-xs font-bold tracking-widest uppercase text-aura-cyan">
                            <span className="relative flex h-1.5 w-1.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-aura-cyan opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-aura-cyan"></span>
                            </span>
                            Next-Gen Front-End Architect 2026
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6 leading-[0.9]">
                        Ashraf S. <br />
                        <span className="text-gradient">AL Kahlout</span>
                    </h1>

                    <h2 className="text-xl md:text-2xl font-medium text-white/80 mb-8 max-w-3xl mx-auto">
                        Front-End / React & Next.js Specialist
                    </h2>

                    <p className="text-lg md:text-xl text-white/50 max-w-3xl mx-auto mb-12 leading-relaxed font-light">
                        I build high-performance, scalable web interfaces with <span className="keyword">Next.js</span>.
                        Blending engineering precision with modern aesthetics, I also explore practical <span className="keyword">AI & Machine Learning</span> integrations.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4">
                        {/* CTA: Resume */}
                        <motion.button
                            onClick={handleDownloadResume}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="group relative px-8 py-5 rounded-2xl bg-white text-black font-black text-lg flex items-center gap-3 transition-all hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
                        >
                            <FileText size={20} />
                            Download Resume
                            <div className="absolute inset-0 rounded-2xl border-2 border-white group-hover:scale-110 opacity-0 group-hover:opacity-100 transition-all" />
                        </motion.button>

                        {/* Icons */}
                        <div className="flex items-center gap-3">
                            {[
                                { icon: Github, href: "https://github.com/ashrafsohail42003" },
                                { icon: Linkedin, href: "https://linkedin.com/in/ashraf-kahlout-2b9932340/" },
                                { icon: Mail, href: "mailto:ashrafsohail942003@gmail.com" }
                            ].map((social, i) => (
                                <motion.a
                                    key={i}
                                    href={social.href}
                                    target="_blank"
                                    whileHover={{ scale: 1.1, y: -5 }}
                                    className="w-14 h-14 glass flex items-center justify-center rounded-2xl border border-white/10 text-white/60 hover:text-white hover:border-aura-purple/50 transition-all"
                                >
                                    <social.icon size={22} />
                                </motion.a>
                            ))}
                        </div>

                        <motion.a
                            href="#contact"
                            whileHover={{ x: 5 }}
                            className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors ml-4"
                        >
                            CONTACT WITH ME.  <ArrowRight size={16} className="text-aura-cyan" />
                        </motion.a>
                    </div>
                </motion.div>
            </div>

            {/* Floating Insights Sidebar (Desktop) */}
            <div className="hidden xl:flex absolute right-12 top-1/2 -translate-y-1/2 flex-col gap-6">
                {[
                    { label: "Location", value: "Gaza / Global" },
                    { label: "Availability", value: "Open for 2026" },
                    { label: "Focus", value: "Deep Learning" }
                ].map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1 + i * 0.1 }}
                        className="glass p-4 rounded-2xl border-l-4 border-l-aura-purple w-40"
                    >
                        <p className="text-[10px] uppercase font-bold text-white/30 mb-1">{item.label}</p>
                        <p className="text-xs font-bold text-white">{item.value}</p>
                    </motion.div>
                ))}
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <div className="w-1 h-12 rounded-full bg-gradient-to-b from-aura-cyan to-transparent opacity-50" />
            </motion.div>
        </section>
    );
}
