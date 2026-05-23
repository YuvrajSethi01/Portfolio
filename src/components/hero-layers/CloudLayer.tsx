"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import Image from "next/image";

export default function CloudLayer({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  // Slow parallax for clouds
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);

  return (
    <motion.div
      style={{ y }}
    className="absolute top-0 left-0 w-full h-[55vh] blur-[1px]  z-25 pointer-events-none overflow-hidden"
    >
      {/* 
        Using unoptimized or standard Next Image for placeholder. 
        Will need exact dimensions and positioning when actual image is added.
      */}
      <div className="relative w-full h-full opacity-80 mix-blend-screen">
        <Image
          src="/clouds_fi.png"
          alt="Clouds"
          fill
          className="
object-contain
object-top

scale-[1.55]
lg:scale-170

translate-y-[15vh]
lg:translate-y-0
"
          priority
        />
      </div>

      {/* Subtle secondary moving clouds if desired */}

    </motion.div>
  );
}
