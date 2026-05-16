import React from 'react';
import { Twitter, Instagram, Linkedin, Mail, MapPin, ArrowUp } from 'lucide-react';
import { siteConfig } from '../config/site';
import { motion } from 'motion/react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white pt-40 pb-20 border-t border-white/5 px-6 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-white/[0.02] rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start mb-32 gap-16">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-8xl font-bold leading-[0.9] tracking-tighter mb-10">
              Engineering the<br />
              <span className="text-white/40">Future.</span>
            </h2>
            <p className="text-gray-500 text-lg md:text-xl font-medium tracking-tight leading-relaxed max-w-lg">
              {siteConfig.longDescription}
            </p>
          </div>
          
          <motion.button 
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="p-8 rounded-full border border-white/10 bg-white/5 hover:bg-white hover:text-black transition-all duration-500 group"
          >
            <ArrowUp className="w-8 h-8 transition-transform group-hover:-translate-y-1" />
          </motion.button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-32">
          {/* Column 1: Brand */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center font-bold text-black shadow-2xl shadow-white/20">
                {siteConfig.name.charAt(0)}
              </div>
              <span className="font-bold text-2xl tracking-tighter text-white uppercase">{siteConfig.name}</span>
            </div>
            <a href={siteConfig.cta.primaryUrl} className="inline-block bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-all text-sm tracking-widest uppercase">
              {siteConfig.cta.primary}
            </a>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="text-white/20 uppercase tracking-[0.2em] text-[10px] font-bold mb-10">Navigation</h4>
            <ul className="space-y-6">
              {siteConfig.nav.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="text-gray-500 hover:text-white transition-all duration-300 font-bold tracking-tight text-lg relative group">
                    {link.title}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h4 className="text-white/20 uppercase tracking-[0.2em] text-[10px] font-bold mb-10">Legal</h4>
            <ul className="space-y-6">
              <li><a href="#" className="text-gray-500 hover:text-white transition-all duration-300 font-bold tracking-tight text-lg relative group">Terms</a></li>
              <li><a href="#" className="text-gray-500 hover:text-white transition-all duration-300 font-bold tracking-tight text-lg relative group">Privacy</a></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-white/20 uppercase tracking-[0.2em] text-[10px] font-bold mb-10">Connect</h4>
            <ul className="space-y-6">
              <li>
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 text-gray-500 hover:text-white transition-all duration-300 font-bold tracking-tight text-lg group">
                  <Mail size={18} className="text-white/20 group-hover:text-white" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-500 font-bold tracking-tight text-lg">
                <MapPin size={18} className="mt-1 text-white/20" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5 gap-8">
          <span className="text-white/20 font-bold text-[10px] uppercase tracking-[0.2em]">{siteConfig.footer.copyright}</span>

          <div className="flex items-center gap-8 text-white/20">
            <a href={siteConfig.socials.linkedin} className="hover:text-white transition-all duration-300"><Linkedin size={20} /></a>
            <a href={siteConfig.socials.instagram} className="hover:text-white transition-all duration-300"><Instagram size={20} /></a>
            <a href={siteConfig.socials.twitter} className="hover:text-white transition-all duration-300"><Twitter size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
