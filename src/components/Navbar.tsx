import React, { useState, useEffect } from 'react';
import { cn } from '../lib/utils';
import { Menu } from 'lucide-react';
import { siteConfig } from '../config/site';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.div 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "circOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4 pointer-events-none"
    >
      <nav className={cn(
        "pointer-events-auto flex items-center justify-between px-6 py-3 rounded-full border transition-all duration-500 w-full max-w-5xl",
        scrolled 
          ? "bg-black/40 backdrop-blur-2xl border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] scale-[0.98]" 
          : "bg-transparent border-transparent scale-100"
      )}>
        <div className="flex items-center gap-3">
          <motion.div 
            whileHover={{ rotate: 10 }}
            className="h-8 w-8 rounded-lg bg-white flex items-center justify-center font-bold text-black shadow-lg shadow-white/20 cursor-pointer"
          >
            {siteConfig.name.charAt(0)}
          </motion.div>
          <span className="font-semibold text-lg hidden sm:block tracking-tighter text-white uppercase">{siteConfig.name}</span>
        </div>

        <div className="hidden md:flex items-center space-x-10 text-[11px] font-bold text-gray-400 tracking-[0.2em]">
          {siteConfig.nav.map((item) => (
            <a 
              key={item.title} 
              href={item.href} 
              className="hover:text-white transition-all duration-300 relative group"
            >
              {item.title.toUpperCase()}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:flex bg-white text-black px-6 py-2 rounded-full font-bold text-sm hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all"
          >
            {siteConfig.cta.primary}
          </motion.button>
          <button className="md:hidden text-gray-400 hover:text-white">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </nav>
    </motion.div>
  );
}
