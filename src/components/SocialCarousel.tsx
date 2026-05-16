import React from 'react';
import { Linkedin, Twitter, Instagram, Github, Youtube, MessageSquare } from 'lucide-react';

const SOCIALS = [
  { name: 'LinkedIn', icon: <Linkedin className="w-6 h-6" />, href: 'https://linkedin.com' },
  { name: 'Twitter', icon: <Twitter className="w-6 h-6" />, href: 'https://twitter.com' },
  { name: 'Instagram', icon: <Instagram className="w-6 h-6" />, href: 'https://instagram.com' },
  { name: 'GitHub', icon: <Github className="w-6 h-6" />, href: 'https://github.com' },
  { name: 'YouTube', icon: <Youtube className="w-6 h-6" />, href: 'https://youtube.com' },
  { name: 'Discord', icon: <MessageSquare className="w-6 h-6" />, href: 'https://discord.com' },
];

const repeatedSocials = [...SOCIALS, ...SOCIALS, ...SOCIALS, ...SOCIALS];

export default function SocialCarousel() {
  return (
    <section className="bg-black py-20 border-t border-b border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <p className="text-white opacity-40 font-medium tracking-[0.3em] uppercase text-xs mb-2">Connect with our team</p>
        <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Join our global ecosystem</h2>
      </div>

      <div className="relative">
        {/* Infinite Scroll Container */}
        <div className="flex gap-12 md:gap-24 whitespace-nowrap animate-social-scroll px-12">
          {repeatedSocials.map((social, index) => (
            <a 
              key={index} 
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-white/40 hover:text-white transition-all duration-300 group"
            >
              <div className="p-3 rounded-full bg-white/5 border border-white/10 group-hover:border-white/30 group-hover:bg-white/10 transition-all">
                {social.icon}
              </div>
              <span className="text-xl font-bold tracking-tighter uppercase italic">{social.name}</span>
            </a>
          ))}
        </div>

        {/* Fade Overlays */}
        <div className="absolute left-0 top-0 h-full w-40 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 h-full w-40 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes social-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-social-scroll {
          animation: social-scroll 40s linear infinite;
        }
        .animate-social-scroll:hover {
          animation-play-state: paused;
        }
      `}} />
    </section>
  );
}
