import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function WorkflowToApp() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="relative bg-black py-32 overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 text-center z-20 relative">
        <p className="text-xl md:text-2xl text-gray-400 font-light mb-8 max-w-2xl mx-auto leading-relaxed">
          Maximize your team ability by automatically generating a simplified UI
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-5xl md:text-7xl font-bold tracking-tight">
          <span className="text-gray-800">From Workflow</span>
          
          <div className="w-16 h-8 bg-white/5 rounded-full flex items-center p-1 relative overflow-hidden border border-white/10 shadow-inner">
            <motion.div 
              className="w-6 h-6 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)]"
              animate={{ x: [0, 32, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            />
          </div>

          <span className="text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">to App Mode</span>
        </div>
      </div>

      {/* Floating UI Elements (Parallax) */}
      <div className="relative mt-24 h-[400px] w-full max-w-5xl mx-auto hidden md:block">
        <motion.img 
          style={{ y: y1, opacity }}
          src="https://cdn.prod.website-files.com/681b040781d5b5e278a69989/68262b7678811e48ff42f7db_Frame%20427321160.avif" 
          alt="" 
          className="absolute top-[10%] left-[10%] w-48 rounded-xl shadow-[0_0_50px_rgba(255,255,255,0.05)] border border-white/10 mix-blend-screen opacity-50 grayscale"
        />
        <motion.img 
          style={{ y: y2, opacity }}
          src="https://cdn.prod.website-files.com/681b040781d5b5e278a69989/68262b76a834003529b7f5d7_Group%207798.avif" 
          alt="" 
          className="absolute top-[30%] right-[10%] w-64 rounded-xl shadow-[0_0_50px_rgba(255,255,255,0.05)] border border-white/10 mix-blend-screen opacity-50 grayscale"
        />
        <motion.img 
          style={{ y: y1, opacity }}
          src="https://cdn.prod.website-files.com/681b040781d5b5e278a69989/68262b764367eac325e77daa_Frame%20427321158.avif" 
          alt="" 
          className="absolute bottom-[0%] left-[30%] w-56 rounded-xl shadow-[0_0_50px_rgba(255,255,255,0.05)] border border-white/10 mix-blend-screen opacity-50 grayscale"
        />
        <motion.div
           style={{ opacity }}
           className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-64 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent blur-3xl -z-10"
        ></motion.div>
      </div>
    </section>
  );
}
