"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Code, Bot, Zap, Server, BarChart2, Terminal } from "lucide-react";
import GlassIcons from "./ui/GlassIcons";

const Lanyard = dynamic(() => import("./ui/Lanyard"), { ssr: false });

const SKILLS = [
  { icon: <Code />, color: 'blue', label: 'Full-Stack' },
  { icon: <Bot />, color: 'purple', label: 'AI Systems' },
  { icon: <Zap />, color: 'red', label: 'Automation' },
  { icon: <Server />, color: 'indigo', label: 'Backend' },
  { icon: <BarChart2 />, color: 'orange', label: 'Data Analytics' },
  { icon: <Terminal />, color: 'green', label: 'Languages' },
];

export default function AboutSection() {
  return (
    <section className="relative w-full min-h-screen bg-[#040814] overflow-hidden flex items-center py-32">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Central Radial Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[50vw] md:h-[50vw] bg-[#60A5FA] opacity-[0.05] blur-[120px] rounded-full" />
        
        {/* Floating Particles (CSS/Framer approach) */}
        <motion.div 
          animate={{ y: ["0%", "-5%", "0%"], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.02)_0%,_transparent_100%)] bg-[length:20px_20px]" 
        />

        {/* Existing grain from global css if available */}
        <div className="absolute inset-0 z-50 pointer-events-none noise-overlay mix-blend-overlay opacity-30" />
      </div>

      {/* Main Grid Layout (55/45 split) */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-8 md:px-16 lg:px-24 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
        
        {/* LEFT SIDE (55% -> col-span-7) */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-24">
          
          {/* About Me */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <p className="text-sm tracking-[0.3em] text-[#60A5FA] font-medium mb-6 uppercase">
              About Me
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display leading-[1.1] tracking-tight text-white mb-8">
              Engineering immersive digital systems.
            </h2>
            <p className="text-lg text-white/60 font-light leading-relaxed">
              I build scalable applications and AI-driven workflows that focus on beautiful execution and robust architecture. I merge high-end design sensibilities with complex backend systems to craft experiences that feel seamless, fast, and cinematic.
            </p>
          </motion.div>

          {/* Skills Section (GlassIcons) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <div className="relative p-8 rounded-3xl bg-white/[0.02] border border-white/[0.05] backdrop-blur-sm shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent rounded-3xl pointer-events-none" />
              <GlassIcons items={SKILLS} className="w-full" />
            </div>
          </motion.div>

        </div>

        {/* RIGHT SIDE (45% -> col-span-5) */}
        <div className="lg:col-span-5 h-[600px] lg:h-[800px] relative w-full flex items-center justify-center -mr-[5vw]">
          {/* ID Card Component */}
          <Lanyard position={[0, 0, 20]} gravity={[0, -40, 0]} />
        </div>

      </div>
    </section>
  );
}
