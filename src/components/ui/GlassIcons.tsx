"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import "./GlassIcons.css";

interface GlassItem {
  icon: React.ReactNode;
  color: string;
  label: string;
  customClass?: string;
}

interface GlassIconsProps {
  items: GlassItem[];
  className?: string;
}

// Config mapping for Z-depth and offsets to create structured asymmetry
const ASYMMETRY_CONFIG = [
  // Card 1: Full-Stack (Foreground Anchor, top-left)
  { xOffset: "2%", yOffset: "0px", depth: "foreground", rotateInit: -2, delay: 0.2 },
  // Card 2: AI Systems (Foreground Center-Right)
  { xOffset: "52%", yOffset: "30px", depth: "foreground", rotateInit: 3, delay: 0.5 },
  // Card 3: Automation (Muted Background, mid-left)
  { xOffset: "-3%", yOffset: "160px", depth: "background", rotateInit: -5, delay: 0.8 },
  // Card 4: Backend (Foreground Anchor, bottom-left)
  { xOffset: "4%", yOffset: "320px", depth: "foreground", rotateInit: 1, delay: 0.3 },
  // Card 5: Data Analytics (Foreground Offset, bottom-right)
  { xOffset: "50%", yOffset: "350px", depth: "foreground", rotateInit: 4, delay: 0.6 },
  // Card 6: Languages (Muted Background, mid-right)
  { xOffset: "56%", yOffset: "190px", depth: "background", rotateInit: -3, delay: 1.0 }
];

export default function GlassIcons({ items, className }: GlassIconsProps) {
  return (
    <div className={`relative w-full h-[520px] md:h-[580px] lg:h-[620px] ${className || ""}`}>
      {items.map((item, index) => {
        const config = ASYMMETRY_CONFIG[index] || { xOffset: "0%", yOffset: "0px", depth: "foreground", rotateInit: 0, delay: 0 };
        return (
          <GlassTile 
            key={index}
            item={item}
            config={config}
          />
        );
      })}
    </div>
  );
}

interface GlassTileProps {
  item: GlassItem;
  config: typeof ASYMMETRY_CONFIG[0];
}

function GlassTile({ item, config }: GlassTileProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  // Motion Values for Magnetic Pull
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Springs for expensive, buttery-smooth movement
  const springX = useSpring(mouseX, { stiffness: 120, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 18 });

  // 3D Tilt Rotations derived from mouse offset
  const tiltRange = config.depth === "foreground" ? 6 : 2; // Stronger tilt for foreground
  const pullRange = config.depth === "foreground" ? 14 : 4; // Stronger magnetic pull for foreground

  const rotateX = useTransform(springY, [-pullRange * 2, pullRange * 2], [tiltRange, -tiltRange]);
  const rotateY = useTransform(springX, [-pullRange * 2, pullRange * 2], [-tiltRange, tiltRange]);

  // Glow position for the shifting glass reflection overlay
  const [glowPos, setGlowPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate relative mouse coordinates from center of card
    const x = e.clientX - rect.left - width / 2;
    const y = e.clientY - rect.top - height / 2;

    // Apply magnetic pull toward the mouse
    mouseX.set(Math.max(-pullRange * 2, Math.min(pullRange * 2, x * 0.15)));
    mouseY.set(Math.max(-pullRange * 2, Math.min(pullRange * 2, y * 0.15)));

    // Track coordinates for the surface glass reflection
    setGlowPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    // Smoothly snap back to origin
    mouseX.set(0);
    mouseY.set(0);
  };

  // Color mappings for soft glow backdrop
  const getGlowColor = (color: string) => {
    switch (color) {
      case "blue": return "rgba(59, 130, 246, 0.08)";
      case "purple": return "rgba(139, 92, 246, 0.06)";
      case "red": return "rgba(239, 68, 68, 0.06)";
      case "indigo": return "rgba(79, 70, 229, 0.08)";
      case "orange": return "rgba(245, 158, 11, 0.05)";
      case "green": return "rgba(16, 185, 129, 0.05)";
      default: return "rgba(255, 255, 255, 0.04)";
    }
  };

  const isForeground = config.depth === "foreground";

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`absolute select-none cursor-grab active:cursor-grabbing ${
        isForeground ? "z-20 scale-100" : "z-10 scale-85 opacity-65 blur-[0.5px]"
      }`}
      style={{
        left: config.xOffset,
        top: config.yOffset,
      }}
      // Subtle independent floating animation based on depth rank
      animate={{
        y: isForeground ? [0, -12, 0] : [0, -6, 0],
        rotate: [config.rotateInit, config.rotateInit + (isForeground ? 1 : 0.5), config.rotateInit]
      }}
      transition={{
        duration: isForeground ? 5 + config.delay * 2 : 7 + config.delay * 2,
        repeat: Infinity,
        ease: "easeInOut",
        delay: config.delay
      }}
    >
      <motion.div
        style={{
          x: springX,
          y: springY,
          rotateX: rotateX,
          rotateY: rotateY,
          transformStyle: "preserve-3d",
        }}
        className="premium-glass-tile relative flex items-center gap-5 px-6 py-4 rounded-2xl border border-white/[0.04] bg-white/[0.02] backdrop-blur-[12px] shadow-2xl transition-colors duration-300 hover:border-white/[0.08] hover:bg-white/[0.04]"
      >
        {/* Soft Background Radial Light */}
        <div 
          className="absolute inset-0 rounded-2xl opacity-40 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at center, ${getGlowColor(item.color)} 0%, transparent 70%)`
          }}
        />

        {/* Dynamic Glass Shine Reflection Overlay following mouse */}
        {hovered && (
          <div
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(120px circle at ${glowPos.x}px ${glowPos.y}px, rgba(255, 255, 255, 0.08), transparent 80%)`,
            }}
          />
        )}

        {/* Front Surface Content */}
        <div className="relative z-10 flex items-center justify-center w-11 h-11 rounded-xl bg-white/[0.03] border border-white/[0.05] text-white/70 transition-all duration-300 hover:text-white hover:scale-105 hover:bg-white/[0.06] shadow-inner">
          <div className="w-5 h-5 flex items-center justify-center">
            {item.icon}
          </div>
        </div>

        {/* Typography */}
        <div className="relative z-10 flex flex-col justify-center">
          <span className="text-sm font-medium tracking-wider text-white/60 transition-colors duration-300 hover:text-white/90">
            {item.label}
          </span>
          <span className="text-[10px] tracking-widest uppercase text-white/30 font-semibold mt-0.5">
            {isForeground ? "Core Tech" : "Technical"}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
