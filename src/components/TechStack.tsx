import React from 'react';
import { siteConfig } from '../config/site';
import { FallingPattern } from './ui/falling-pattern';
import { motion } from 'motion/react';

export default function TechStack() {
  return (
    <section id="services" className="bg-black py-40 text-white relative border-t border-white/5 overflow-hidden">
      {/* Background Falling Pattern */}
      <div className="absolute inset-0 opacity-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent)] pointer-events-none z-0">
        <FallingPattern 
          color="white" 
          backgroundColor="transparent" 
          duration={200} 
          density={1.2}
          blurIntensity="0px"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-24">
          <p className="text-white/40 font-bold tracking-[0.4em] uppercase text-[10px] mb-6">Foundations</p>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">
            Engineered for scale
          </h2>
          <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto font-medium tracking-tight leading-relaxed">
            We use a battle-tested stack to build systems that are fast, secure, and ready for the future of AI.
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {siteConfig.techStack.map((category, cidx) => (
            <motion.div 
              key={cidx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: cidx * 0.1, duration: 0.8, ease: "circOut" }}
              className="group"
            >
              <div className="bg-white/[0.02] rounded-3xl p-8 border border-white/5 hover:border-white/20 transition-all duration-500 hover:bg-white/[0.05] h-full flex flex-col">
                <h3 className="text-white/30 text-[10px] font-bold uppercase tracking-[0.2em] mb-8">{category.category}</h3>
                <ul className="space-y-4 flex-1">
                  {category.items.map((item, iidx) => (
                    <li key={iidx} className="text-gray-500 text-sm font-semibold tracking-tight group-hover:text-white transition-colors duration-300">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 h-1 w-0 bg-white/20 transition-all duration-500 group-hover:w-full" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
