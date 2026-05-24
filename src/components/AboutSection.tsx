"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Code, Bot, Zap, Server, BarChart2, ChevronDown } from "lucide-react";
import StarBorder from "./ui/StarBorder";

const Lanyard = dynamic(() => import("./ui/Lanyard"), { ssr: false });

/* ── Primary Skills (always visible) ──────────────────────────── */
const PRIMARY_SKILLS = [
  {
    title: "Frontend",
    color: "rgba(129, 140, 248, 0.3)",
    speed: "1.5s",
    items: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
    icon: <Code className="w-3.5 h-3.5" />,
    priority: "high" as const
  },
  {
    title: "Backend",
    color: "rgba(45, 212, 191, 0.3)",
    speed: "1.5s",
    items: ["Node.js", "FastAPI", "PostgreSQL", "REST APIs"],
    icon: <Server className="w-3.5 h-3.5" />,
    priority: "high" as const
  },
  {
    title: "AI Systems",
    color: "rgba(34, 211, 238, 0.35)",
    speed: "1.5s",
    items: ["LangChain", "Agentic AI", "RAG", "OpenAI APIs"],
    icon: <Bot className="w-3.5 h-3.5" />,
    priority: "high" as const
  },
  {
    title: "Data",
    color: "rgba(192, 132, 252, 0.3)",
    speed: "1.5s",
    items: ["Pandas", "Power BI", "Scikit-learn"],
    icon: <BarChart2 className="w-3 h-3" />,
    priority: "normal" as const
  },
  {
    title: "Tools",
    color: "rgba(251, 113, 133, 0.3)",
    speed: "1.5s",
    items: ["Docker", "Git", "n8n"],
    icon: <Zap className="w-3 h-3" />,
    priority: "normal" as const
  }
];

/* ── Secondary Skills (hidden behind "Show More") ─────────────── */
const SECONDARY_SKILLS = [
  "TypeScript", "JavaScript", "C++", "Python",
  "Express.js", "Firebase", "GraphQL",
  "Generative AI", "LLM APIs", "Prompt Engineering", "NLP", "Multi-Agent Systems",
  "NumPy", "Matplotlib", "Plotly", "Excel", "Power Query",
  "Jupyter", "React Flow"
];

export default function AboutSection() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="relative w-full bg-[#040814] overflow-hidden pb-32 -mt-[80vh] z-20">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[50vw] md:h-[50vw] bg-[#60A5FA] opacity-[0.05] blur-[120px] rounded-full" />
        <motion.div
          animate={{ y: ["0%", "-5%", "0%"], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.02)_0%,_transparent_100%)] bg-[length:20px_20px]"
        />
        <div className="absolute inset-0 z-50 pointer-events-none noise-overlay mix-blend-overlay opacity-30" />
      </div>

      {/* Main Grid Layout (55/45 split) */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-8 md:px-16 lg:px-24 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-start pt-16">

        {/* LEFT SIDE (55% -> col-span-7) */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-12">

          {/* About Me Title & Paragraph */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl font-satoshi"
          >
            <p className="text-base tracking-[0.3em] text-[#60A5FA] font-bold mb-6 uppercase">
              About Me
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white mb-8">
              Engineering immersive digital systems.
            </h2>
            <p className="text-xl text-white/70 font-medium leading-relaxed">
              I build scalable applications and AI-driven workflows that focus on beautiful execution and robust architecture. I merge high-end design sensibilities with complex backend systems to craft experiences that feel seamless, fast, and cinematic.
            </p>
          </motion.div>

          {/* Premium Vertical Editorial Skills Display */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className="w-full relative flex flex-col max-w-2xl font-satoshi"
          >
            {/* ── Primary Categories ── */}
            <div className="flex flex-col space-y-7">
              {PRIMARY_SKILLS.map((category, catIdx) => {
                const isHigh = category.priority === "high";
                return (
                  <div
                    key={catIdx}
                    className={`flex flex-col pb-5 border-b border-white/[0.03] last:border-0 last:pb-0 ${isHigh ? "space-y-3.5" : "space-y-2.5"}`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`rounded-full opacity-50 bg-[#60A5FA]/80 ${isHigh ? "w-1.5 h-1.5" : "w-1 h-1"}`} />
                      <h3 className={`font-bold tracking-[0.2em] text-[#60A5FA]/70 uppercase select-none ${isHigh ? "text-xs" : "text-[10px]"}`}>
                        {category.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2.5 items-center">
                      {category.items.map((skill, skillIdx) => (
                        <motion.div
                          key={skillIdx}
                          whileHover={{ y: -2, scale: 1.02 }}
                          transition={{ type: "spring", stiffness: 500, damping: 25 }}
                        >
                          <StarBorder
                            as="div"
                            color={category.color}
                            speed={category.speed}
                            className="group cursor-default hover:shadow-[0_0_15px_rgba(96,165,250,0.1)] transition-shadow duration-300"
                          >
                            <span className="text-white/30 group-hover:text-[#60A5FA] transition-colors duration-300 shrink-0 [&>svg]:w-4 [&>svg]:h-4">
                              {category.icon}
                            </span>
                            <span className={`font-medium text-white/90 select-none ${isHigh ? "text-base" : "text-sm"}`}>{skill}</span>
                          </StarBorder>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ── Show More / Less Toggle ── */}
            <motion.button
              onClick={() => setShowMore(!showMore)}
              className="mt-8 flex items-center gap-2 text-xs font-semibold tracking-[0.15em] text-white/40 hover:text-[#60A5FA]/80 uppercase transition-colors duration-300 cursor-pointer group select-none"
              whileHover={{ x: 2 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <span>{showMore ? "Show Less" : "More Technologies"}</span>
              <motion.span
                animate={{ rotate: showMore ? 180 : 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex"
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </motion.span>
            </motion.button>

            {/* ── Secondary Skills (expandable) ── */}
            <AnimatePresence>
              {showMore && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-wrap gap-2.5 items-center pt-6 pb-2">
                    {SECONDARY_SKILLS.map((skill, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        transition={{ delay: idx * 0.025, duration: 0.35, ease: "easeOut" }}
                      >
                        <motion.div
                          whileHover={{ y: -2, scale: 1.02 }}
                          transition={{ type: "spring", stiffness: 500, damping: 25 }}
                        >
                          <StarBorder
                            as="div"
                            color="rgba(148, 163, 184, 0.2)"
                            speed="1.5s"
                            className="group cursor-default hover:shadow-[0_0_12px_rgba(96,165,250,0.08)] transition-shadow duration-300"
                          >
                            <span className="text-sm font-medium text-white/70 select-none">{skill}</span>
                          </StarBorder>
                        </motion.div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>

        {/* RIGHT SIDE (45% -> col-span-5) */}
        <div className="lg:col-span-5 h-[600px] lg:h-[800px] relative w-full flex items-center justify-center -mr-[5vw]">
          <Lanyard position={[0, 0, 20]} gravity={[0, -40, 0]} />
        </div>

      </div>
    </section>
  );
}
