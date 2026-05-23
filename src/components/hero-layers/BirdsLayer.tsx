"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import Image from "next/image";

export default function BirdsLayer({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  // Independent subtle movement parallax
  const yScrollBack = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const yScrollFront = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  return (
    <>



      {/* Foreground Birds - Closer to camera (z-40) */}
      <motion.div
        style={{ y: yScrollFront }}
        className="absolute inset-0 z-26 pointer-events-none opacity-100 brightness-110
contrast-60
blur-[1.5px]"
      >
        <motion.div
          animate={{
            x: ["0%", "-10%", "0%"],
            y: ["0%", "5%", "0%"]
          }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          className="relative w-full h-full"
        >
          <Image
            src="/birds.png"
            alt="Foreground birds"
            fill
            className="object-contain object-top scale-110 origin-top-left translate-x-[-31vw]
lg:-translate-x-[2vw] -translate-y-[20vh]"
            priority
          />
        </motion.div>
      </motion.div>
    </>
  );
}
