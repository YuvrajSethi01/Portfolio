"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import Image from "next/image";

export default function OceanLayer({
  scrollYProgress,
}: {
  scrollYProgress: MotionValue<number>;
}) {
  // Upward cinematic parallax
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  return (
    // FIXED viewport mask
    <motion.div
      className="
        absolute
        inset-0
        z-20
        overflow-hidden
        pointer-events-none
      "
    >
      {/* 
        Overscanned moving world
        Bigger than viewport so parallax never reveals edges
      */}
      <motion.div
        style={{ y }}
        className="
          relative
          w-[125%]
          h-[125%]
          -left-[12.5%]
          -top-[12.5%]
        "
      >
        {/* Main cinematic artwork */}
        <Image
          src="/ocean.png"
          alt="Ocean"
          fill
          priority
          className="
            object-cover
object-[82%_center]
lg:object-center
          "
        />

        {/* Cinematic shimmer overlay */}
        <motion.div
          animate={{ opacity: [0.25, 0.4, 0.25] }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: "easeInOut",
          }}
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-transparent
            via-white/10
            to-transparent
            mix-blend-overlay
            pointer-events-none
          "
        />
      </motion.div>
    </motion.div>
  );
}