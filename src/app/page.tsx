"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ProjectsBento from "@/components/ProjectsBento";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="relative w-full overflow-x-hidden bg-black text-white">
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="relative z-10">
        <Hero />

        {/* Soft Divider */}
        <SectionDivider />

        <About />

        <SectionDivider />

        <ProjectsBento />

        <SectionDivider />

        <Skills />

        <SectionDivider />

        <Experience />

        <SectionDivider />

        <Contact />
      </main>

      {/* Footer */}
      <footer className="py-24 border-t border-white/5 text-center px-6 relative overflow-hidden bg-black/20">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-aura-purple/50 to-transparent" />

        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20 mb-6">
          Handcrafted by Ashraf Kahlout © 2026
        </p>

        <div className="flex flex-wrap justify-center gap-6 text-white/5 text-[8px] font-black uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-aura-cyan/40" />
            LATENCY: 14MS
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-aura-purple/40" />
            FPS: 60.0
          </div>
          <div className="flex items-center gap-2">
            STACK: NEXT.JS CORE 2.0
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ---------- Components ---------- */

function SectionDivider() {
  return (
    <div className="relative my-32">
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );
}

function FooterStat({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color?: "cyan" | "purple";
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`w-1.5 h-1.5 rounded-full ${color === "cyan"
          ? "bg-aura-cyan animate-pulse"
          : color === "purple"
            ? "bg-aura-purple"
            : "bg-white/30"
          }`}
      />
      <span>
        {label}: {value}
      </span>
    </div>
  );
}
