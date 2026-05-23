"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import Image from "next/image";

export default function CharacterLayer({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  // Almost static, slightly faster than boat to give tiny depth separation between character and boat
  const yScroll = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <motion.div 
      style={{ y: yScroll }}
      className="
absolute

right-[-58vw]
lg:right-[-22vw]

bottom-[-2.5vh]

z-35

w-[145vw]
lg:w-[80vw]

h-[105vh]

pointer-events-none
"
    >
      <motion.div
        animate={{ 
          y: ["0%", "-2.2%", "0%"],
          rotate: [-1.2, 0.8, -1.2]
        }}
        transition={{ 
          repeat: Infinity, 
          duration: 6, 
          ease: "easeInOut",
          delay: 0.1 // Slight offset from boat
        }}
        className="relative w-full h-full"
      >
        <Image 
          src="/Gemini_Generated_Image_2pavai2pavai2pav-Photoroom.png" 
          alt="Character" 
          fill
          className="object-contain object-bottom"
          priority
        />
      </motion.div>
    </motion.div>
  );
}
