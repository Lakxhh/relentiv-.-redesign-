import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function Outcome() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imgY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const floatY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section ref={containerRef} className="bg-[#0a0a0f] py-24 md:py-40 relative border-t border-[rgba(232,160,79,0.08)]">
      <div className="max-w-7xl mx-auto px-6 mb-16 md:mb-24 text-center">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-[#c4c4d4]">
          Control the Outcome
        </h2>
        <p className="text-xl md:text-2xl text-[#8a8a9a] font-light max-w-3xl mx-auto leading-relaxed">
          Layers, type, and blends—all the tools to bring your wildest ideas to life. Your creativity, our compositing power.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Main UI Image Viewport */}
        <div className="relative w-full rounded-[40px] overflow-hidden border border-[rgba(232,160,79,0.08)] shadow-[0_0_60px_rgba(232,160,79,0.04)] bg-[#0d0d18]">
          <motion.img 
            style={{ y: imgY }}
            src="https://cdn.prod.website-files.com/681b040781d5b5e278a69989/682ee0eea4106dbd4133065d_Weavy%20UI.avif" 
            alt="UI Setup" 
            className="w-full h-auto hidden md:block scale-110 opacity-90 mix-blend-screen"
          />
          <motion.img 
            style={{ y: imgY }}
            src="https://cdn.prod.website-files.com/681b040781d5b5e278a69989/6832d528427b6216d40fb699_ui_mobile%20screen%20s.avif" 
            alt="Mobile UI Setup" 
            className="w-full h-auto block md:hidden scale-110 opacity-90 mix-blend-screen"
          />
        </div>

        {/* Decorative Floating Astro (Parallax effect inside the section) */}
        <motion.div 
          style={{ y: floatY }}
          className="absolute -bottom-20 -right-10 md:bottom-10 md:right-10 w-48 md:w-80 pointer-events-none drop-shadow-[0_0_50px_rgba(232,160,79,0.2)] mix-blend-screen opacity-80"
        >
          <img 
            src="https://cdn.prod.website-files.com/681b040781d5b5e278a69989/682ee1e4018d126165811a7b_Astro.avif" 
            alt="Astro" 
            className="w-full h-auto"
          />
        </motion.div>
      </div>
    </section>
  );
}
