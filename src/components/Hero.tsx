"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import SkyLayer from "./hero-layers/SkyLayer";
import CloudLayer from "./hero-layers/CloudLayer";
import OceanLayer from "./hero-layers/OceanLayer";
import GiantTypography from "./hero-layers/GiantTypography";
import BoatLayer from "./hero-layers/BoatLayer";
import CharacterLayer from "./hero-layers/CharacterLayer";
import BirdsLayer from "./hero-layers/BirdsLayer";
import LeftContent from "./hero-layers/LeftContent";
import AtmosphericOverlay from "./ui/AtmosphericOverlay";

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end start"]
  });

  return (
    <section 
      ref={container} 
      className="relative w-full h-[180vh] overflow-hidden bg-[#0A0D14]"
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <SkyLayer />
        
        {/* Layer 1: Slow Clouds */}
        <CloudLayer scrollYProgress={scrollYProgress} />
        
        {/* Layer 2: Ocean base */}
        <OceanLayer scrollYProgress={scrollYProgress} />
        
        {/* Layer 3: Giant Typography (Back and Front) */}
        {/* <GiantTypography scrollYProgress={scrollYProgress} /> */}
        
        {/* Layer 4: Boat and Character */}
        <BoatLayer scrollYProgress={scrollYProgress} />
        <CharacterLayer scrollYProgress={scrollYProgress} />
        
        {/* Layer 5: Birds */}
        <BirdsLayer scrollYProgress={scrollYProgress} />
        
        {/* Layer 6: Left UI Content */}
        <LeftContent />
        
        {/* Layer 7: Final Atmospheric Overlays */}
        <AtmosphericOverlay />
      </div>
    </section>
  );
}
