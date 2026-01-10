"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Menu, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const navLinks = [
    { name: "Work", href: "#projects" },
    { name: "Profile", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 40);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 w-full z-[100] px-6 py-6 pointer-events-none transition-all ${isScrolled ? "backdrop-blur-xl" : ""
                }`}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <motion.div
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="pointer-events-auto"
                >
                    <Link href="/" className="group flex items-center gap-3">
                        <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-aura-purple/60 transition-all font-black text-xl italic shadow-2xl">
                            AK
                        </div>
                        <div className="hidden md:block leading-tight">
                            <p className="text-[10px] font-black uppercase tracking-[0.35em] text-white/40 group-hover:text-aura-cyan transition-colors">
                                Computer Engineer
                            </p>
                            <p className="text-[8px] font-bold text-white/20">
                                Frontend · React / Next.js
                            </p>
                        </div>
                    </Link>
                </motion.div>

                {/* Desktop Navigation */}
                <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="hidden md:flex items-center gap-2 glass p-2 rounded-[2rem] border border-white/5 pointer-events-auto shadow-2xl"
                >
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest text-white/50 hover:text-white hover:bg-white/5 transition-all"
                        >
                            {link.name}
                        </Link>
                    ))}

                    <div className="w-px h-4 bg-white/10 mx-2" />

                    <div className="flex items-center gap-4 px-4">
                        <a
                            href="https://github.com/ashrafsohail42003"
                            target="_blank"
                            className="text-white/30 hover:text-white transition-colors"
                        >
                            <Github size={18} />
                        </a>
                        <a
                            href="https://linkedin.com/in/ashraf-kahlout-2b9932340/"
                            target="_blank"
                            className="text-white/30 hover:text-white transition-colors"
                        >
                            <Linkedin size={18} />
                        </a>
                    </div>
                </motion.div>

                {/* Availability Badge */}
                <motion.div
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="hidden lg:block pointer-events-auto"
                >
                    <Link
                        href="#contact"
                        className="group glass px-6 py-3 rounded-2xl border border-white/10 flex items-center gap-3 hover:border-aura-cyan/60 transition-all"
                    >
                        <div className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-aura-cyan opacity-70" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-aura-cyan" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-white/60 group-hover:text-white">
                            Available for Hire
                        </span>
                        <ArrowUpRight
                            size={14}
                            className="text-white/20 group-hover:text-aura-cyan transition-colors"
                        />
                    </Link>
                </motion.div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden glass w-12 h-12 flex items-center justify-center rounded-2xl border border-white/10 pointer-events-auto"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle Menu"
                >
                    {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        className="fixed inset-x-6 top-24 glass p-8 rounded-[3rem] border border-white/10 flex flex-col gap-8 md:hidden pointer-events-auto z-[200]"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-4xl font-black italic tracking-tight hover:text-aura-purple transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}

                        <div className="h-px w-full bg-white/5" />

                        <div className="flex gap-4">
                            <a
                                href="https://github.com/ashrafsohail42003"
                                className="flex-1 glass p-4 rounded-2xl flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest"
                            >
                                <Github size={18} /> GitHub
                            </a>
                            <a
                                href="https://linkedin.com/in/ashraf-kahlout-2b9932340/"
                                className="flex-1 glass p-4 rounded-2xl flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest"
                            >
                                <Linkedin size={18} /> LinkedIn
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
