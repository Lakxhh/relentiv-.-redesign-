import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { BackgroundGradientAnimation } from './ui/background-gradient-animation';
import { cn } from '../lib/utils';

const FAQS = [
  {
    question: "What is your pricing model for engineering projects?",
    answer: "We typically operate on a value-based fixed-price model or a sprint-based retainer. We provide a detailed architectural roadmap and fixed quote after the initial discovery phase."
  },
  {
    question: "How long does a typical product development cycle take?",
    answer: "An MVP (Minimum Viable Product) usually takes 6–12 weeks. Large-scale enterprise systems are built in modular phases, with the first major release typically around the 3-month mark."
  },
  {
    question: "Do you offer post-launch maintenance and scaling?",
    answer: "Yes. Most of our clients enter a long-term partnership for infrastructure monitoring, performance scaling, and feature iteration as their user base grows."
  },
  {
    question: "What is your core tech stack?",
    answer: "We are specialists in the TypeScript ecosystem (React, Next.js, Node.js), Python for AI/ML pipelines, and Unity/WebGL for high-performance interactive experiences."
  },
  {
    question: "Can you work with our existing in-house engineering team?",
    answer: "Absolutely. We often act as an 'Elite Engineering Force,' integrating into your existing CI/CD pipelines and providing architectural leadership or specialized feature delivery."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-black py-40 text-white border-t border-white/5 relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none z-0">
        <BackgroundGradientAnimation />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <p className="text-white/40 font-bold tracking-[0.4em] uppercase text-[10px] mb-6">Common Inquiries</p>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">Frequently asked</h2>
        </div>

        <div className="space-y-6">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className={cn(
                  "border rounded-3xl overflow-hidden transition-all duration-500",
                  isOpen ? "border-white/20 bg-white/[0.03] shadow-[0_0_50px_rgba(255,255,255,0.02)]" : "border-white/5 bg-transparent"
                )}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-10 text-left group"
                >
                  <span className={cn(
                    "text-xl md:text-2xl font-bold tracking-tight transition-colors duration-500",
                    isOpen ? "text-white" : "text-gray-400 group-hover:text-white"
                  )}>
                    {faq.question}
                  </span>
                  <div className={cn(
                    "p-3 rounded-full border transition-all duration-500",
                    isOpen ? "bg-white border-white rotate-180" : "bg-transparent border-white/10 group-hover:border-white/30"
                  )}>
                    {isOpen ? (
                      <Minus className="w-5 h-5 text-black" />
                    ) : (
                      <Plus className="w-5 h-5 text-white" />
                    )}
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                      <div className="px-10 pb-10 text-gray-500 text-lg md:text-xl font-medium leading-relaxed max-w-3xl">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
