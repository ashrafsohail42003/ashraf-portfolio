"use client";

import { motion } from "framer-motion";
import {
    Mail,
    Github,
    Linkedin,
    Send,
    Download,
    Sparkles,
    MapPin,
} from "lucide-react";

export default function Contact() {


    return (
        <section
            id="contact"
            className="py-24 px-6 relative bg-transparent overflow-hidden"
            aria-labelledby="contact-heading"
        >
            {/* Ambient Background */}
            <div
                className="absolute -bottom-40 -left-40 w-96 h-96 bg-aura-cyan/20 blur-[120px] rounded-full"
                aria-hidden="true"
            />

            <div className="max-w-7xl mx-auto">
                <div className="glass rounded-[4rem] border border-white/5 p-12 lg:p-24 relative overflow-hidden">
                    {/* Decorative Icon */}
                    <div
                        className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none"
                        aria-hidden="true"
                    >
                        <Sparkles size={120} />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 relative z-10">
                        {/* Left Content */}
                        <div>
                            <header className="mb-12">
                                <h2
                                    id="contact-heading"
                                    className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-[0.9] italic"
                                >
                                    Architecting the <br />
                                    <span className="text-gradient">Next Innovation</span>
                                </h2>
                                <p className="text-xl text-white/40 font-light mb-12 max-w-md">
                                    Ready to engineer high-impact front-end solutions and scalable digital products. Let's work together.
                                </p>
                            </header>

                            {/* Contact Info */}
                            <address className="not-italic flex flex-col gap-6 mb-16">
                                <div className="flex items-center gap-6 group">
                                    <div className="w-14 h-14 glass flex items-center justify-center rounded-2xl border border-white/10 group-hover:border-aura-purple/50 transition-all">
                                        <Mail size={24} className="text-aura-purple" />
                                    </div>
                                    <a
                                        href="mailto:ashrafsohail942003@gmail.com"
                                        className="text-xl font-bold text-white/80 group-hover:text-white transition-colors"
                                    >
                                        ashrafsohail942003@gmail.com
                                    </a>
                                </div>

                                <div className="flex items-center gap-6">
                                    <div className="w-14 h-14 glass flex items-center justify-center rounded-2xl border border-white/10">
                                        <MapPin size={24} className="text-aura-cyan" />
                                    </div>
                                    <span className="text-xl font-bold text-white/80">
                                        Gaza, Palestine · Remote
                                    </span>
                                </div>
                            </address>

                            {/* Actions */}
                            <div className="flex flex-wrap gap-4 items-center">

                                <nav
                                    className="flex gap-2"
                                    aria-label="Social profiles"
                                >
                                    <a
                                        href="https://github.com/ashrafsohail42003"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="GitHub profile"
                                        className="w-12 h-12 glass flex items-center justify-center rounded-xl border border-white/5 text-white/40 hover:text-white transition-all"
                                    >
                                        <Github size={20} />
                                    </a>
                                    <a
                                        href="https://linkedin.com/in/ashraf-kahlout-2b9932340/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="LinkedIn profile"
                                        className="w-12 h-12 glass flex items-center justify-center rounded-xl border border-white/5 text-white/40 hover:text-white transition-all"
                                    >
                                        <Linkedin size={20} />
                                    </a>
                                </nav>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <form
                            className="flex flex-col gap-8"
                            aria-label="Project inquiry form"
                        >
                            <div className="space-y-4">
                                <label
                                    htmlFor="subject"
                                    className="text-[10px] uppercase font-black tracking-[0.2em] text-white/30 ml-4"
                                >
                                    Project Context
                                </label>
                                <input
                                    id="subject"
                                    name="subject"
                                    type="text"
                                    placeholder="What problem are you solving?"
                                    required
                                    className="w-full bg-white/5 border border-white/10 rounded-[2rem] px-8 py-5 text-white font-bold placeholder:text-white/10 focus:outline-none focus:border-aura-purple/50 transition-all"
                                />
                            </div>

                            <div className="space-y-4">
                                <label
                                    htmlFor="message"
                                    className="text-[10px] uppercase font-black tracking-[0.2em] text-white/30 ml-4"
                                >
                                    Your Vision
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={6}
                                    placeholder="Describe your idea, scope, or challenge..."
                                    required
                                    className="w-full bg-white/5 border border-white/10 rounded-[2.5rem] px-8 py-6 text-white font-medium placeholder:text-white/10 focus:outline-none focus:border-aura-purple/50 transition-all resize-none"
                                />
                            </div>

                            <motion.button
                                type="submit"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full py-6 rounded-[2rem] bg-gradient-to-r from-aura-purple to-aura-blue text-white font-black text-lg flex items-center justify-center gap-3 border border-white/10 shadow-[0_0_40px_rgba(168,85,247,0.3)] focus:outline-none focus:ring-2 focus:ring-aura-purple"
                            >
                                Send Message <Send size={20} />
                            </motion.button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
