"use client";

import { motion } from "framer-motion";
import TechSignals from "./TechSignals";

export default function About() {
    return (
        <section id="about" className="relative overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="inline-block px-3 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] uppercase font-bold tracking-widest text-aura-cyan mb-6">
                        Introduction
                    </div>
                    <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-8 italic">
                        Engineering the <span className="text-gradient">Digital Front .</span>
                    </h2>
                    <div className="space-y-8 text-lg text-white/60 font-light leading-relaxed">
                        <p>
                            I graduated from the <span className="keyword">Computer Engineering</span> program at the Islamic University of Gaza, with a passion for building high-quality, scalable web applications.
                        </p>
                        <p>
                            My expertise lies in <span className="keyword">React.js</span> and <span className="keyword">Next.js</span>, where I focus on performance, clean code architecture, and pixel-perfect user experiences. My strong mathematical foundation drives my emerging interest in <span className="keyword">Deep Learning</span> and AI.
                        </p>
                        <p>
                            I believe in <span className="keyword">continuous learning</span> through real-world projects, bridging the gap between theoretical engineering and modern software craftsmanship.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-12">
                        {[
                            "Clean Code & Best Practices",
                            "Performance & Accessibility",
                            "Problem Solving",
                            "Continuous Learning"
                        ].map((value, i) => (
                            <div key={i} className="flex items-center gap-3 text-white/80">
                                <div className="w-1.5 h-1.5 rounded-full bg-aura-cyan shadow-[0_0_8px_#06b6d4]" />
                                <span className="text-xs font-bold">{value}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <div className="p-1 glass rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl">
                        <TechSignals />
                    </div>
                    <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-aura-purple/20 blur-[60px] rounded-full" />
                </motion.div>
            </div>
        </section>
    );
}
