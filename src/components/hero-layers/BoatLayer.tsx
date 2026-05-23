"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import Image from "next/image";

export default function BoatLayer({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  // Slight parallax for boat
  const yScroll = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <motion.div
      style={{ y: yScroll }}
     className="
absolute
right-[-60vw]
lg:right-[-20vw]

bottom-[-3vh]

z-30

w-[200vw]
lg:w-[115vw]

h-[110vh]

pointer-events-none
"
    >
      <motion.div
        animate={{
          y: ["0%", "-2%", "0%"],
          rotate: [-1, 1, -1]
        }}
        transition={{
          repeat: Infinity,
          duration: 6,
          ease: "easeInOut"
        }}
        className="relative w-full h-full"
      >
        <Image
          src="/boat_fi.png"
          alt="Boat"
          fill
          className="object-contain object-right-bottom"
          priority
        />
      </motion.div>
    </motion.div>
  );
}
