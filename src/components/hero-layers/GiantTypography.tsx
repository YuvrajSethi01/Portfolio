"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

export default function GiantTypography({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  // Subtle cinematic horizontal drift
  const xBack = useTransform(scrollYProgress, [0, 1], ["0px", "-100px"]);
  const xFront = useTransform(scrollYProgress, [0, 1], ["0px", "-100px"]);

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-center items-center select-none font-display text-[#EAE6D9]">
      
      {/* Layer 1: BUILDING */}
      <motion.div 
        style={{ x: xBack }}
        className="
absolute

left-[15vw]
lg:left-auto

lg:right-[18vw]

top-[80vh]
lg:top-[15vh]

z-30

blur-[2px]
mix-blend-screen
scale-110
"
      >
        <h1 className="text-[16vw] lg:text-[9vw] md:text-[8vw] leading-none tracking-wider whitespace-nowrap text-glow-subtle">
          BUILDING
        </h1>
      </motion.div>

      {/* Layer 2: SYSTEMS */}
      <motion.div 
        style={{ x: xFront }}
        className="
absolute

left-[40px]
lg:left-auto

lg:right-[20vw]

top-[87.6vh]
lg:top-[36vh]

z-35

blur-[2px]
mix-blend-screen
"
      >
        <h1 className="text-[18vw] lg:text-[9vw] md:text-[8vw] leading-none tracking-wider whitespace-nowrap text-glow-subtle">
          SYSTEMS
        </h1>
      </motion.div>

    </div>
  );
}