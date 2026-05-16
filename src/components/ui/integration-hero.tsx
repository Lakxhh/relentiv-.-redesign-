"use client";

import { Button } from "./button";
import React from "react";
import { ShimmerText } from "./shimmer-text";
import { FallingPattern } from "./falling-pattern";

const ICONS_ROW1 = [
  "https://cdn-icons-png.flaticon.com/512/5968/5968854.png", // Google
  "https://cdn-icons-png.flaticon.com/512/732/732221.png", // Microsoft
  "https://cdn-icons-png.flaticon.com/512/733/733609.png", // GitHub
  "https://cdn-icons-png.flaticon.com/512/732/732084.png", // JavaScript
  "https://cdn-icons-png.flaticon.com/512/5968/5968952.png", // Python
  "https://cdn-icons-png.flaticon.com/512/919/919851.png", // React
  "https://cdn-icons-png.flaticon.com/512/5968/5968322.png", // Node.js
  "https://cdn-icons-png.flaticon.com/512/5968/5968292.png", // MySQL
  "https://cdn-icons-png.flaticon.com/512/5968/5968534.png", // PHP
  "https://cdn-icons-png.flaticon.com/512/6124/6124995.png", // Docker
];

const ICONS_ROW2 = [
  "https://cdn-icons-png.flaticon.com/512/174/174857.png", // LinkedIn
  "https://cdn-icons-png.flaticon.com/512/906/906324.png", // Slack
  "https://cdn-icons-png.flaticon.com/512/888/888841.png", // Discord
  "https://cdn-icons-png.flaticon.com/512/5968/5968875.png", // Shopify
  "https://cdn-icons-png.flaticon.com/512/906/906361.png", // Salesforce
  "https://cdn-icons-png.flaticon.com/512/2111/2111370.png", // Dropbox
  "https://cdn-icons-png.flaticon.com/512/5968/5968382.png", // Stripe
  "https://cdn-icons-png.flaticon.com/512/5968/5968705.png", // Figma
  "https://cdn-icons-png.flaticon.com/512/5968/5968263.png", // Adobe
  "https://cdn-icons-png.flaticon.com/512/5968/5968704.png", // Trello
];

// Utility to repeat icons enough times for seamless scroll
const repeatedIcons = (icons: string[], repeat = 4) => Array.from({ length: repeat }).flatMap(() => icons);

export default function IntegrationHero() {
  return (
    <section className="relative py-32 overflow-hidden bg-black text-white">
      {/* Background Effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <FallingPattern 
          color="white" 
          backgroundColor="transparent" 
          duration={200} 
          density={1.2}
        />
      </div>

      {/* Radial grid background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:32px_32px]" />
      
      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 text-center z-10">
        <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-wider uppercase rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
          <ShimmerText className="text-gray-400">⚡ Infinite Ecosystem</ShimmerText>
        </span>
        <h2 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 text-white">
          Integrate with your<br />favorite tools
        </h2>
        <p className="mt-4 text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Connect Weavy with over 250+ industry-leading applications to automate your workflow and enhance your agentic capabilities.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Button variant="default" className="px-8 py-6 text-lg rounded-full bg-white text-black hover:bg-gray-200 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            Explore Integrations
          </Button>
          <Button variant="outline" className="px-8 py-6 text-lg rounded-full border-white/10 hover:bg-white/5 transition-all duration-300">
            View API Docs
          </Button>
        </div>

        {/* Carousel */}
        <div className="mt-20 overflow-hidden relative py-4">
          {/* Row 1 */}
          <div className="flex gap-12 whitespace-nowrap animate-scroll-left">
            {repeatedIcons(ICONS_ROW1, 6).map((src, i) => (
              <div key={i} className="group relative h-24 w-24 flex-shrink-0 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl flex items-center justify-center transition-all duration-500 hover:border-white/40 hover:bg-white/[0.08] hover:scale-110">
                {/* Outer Glow */}
                <div className="absolute inset-0 bg-white/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity blur-2xl" />
                {/* Soft Light Background for Dark Logos */}
                <div className="absolute inset-[20%] bg-white/40 rounded-full blur-2xl opacity-20" />
                <img 
                  src={src} 
                  alt="icon" 
                  className="h-12 w-12 object-contain relative z-10 transition-all duration-500 opacity-80 group-hover:opacity-100 drop-shadow-[0_4px_12px_rgba(255,255,255,0.1)]" 
                />
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div className="flex gap-12 whitespace-nowrap mt-12 animate-scroll-right">
            {repeatedIcons(ICONS_ROW2, 6).map((src, i) => (
              <div key={i} className="group relative h-24 w-24 flex-shrink-0 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl flex items-center justify-center transition-all duration-500 hover:border-white/40 hover:bg-white/[0.08] hover:scale-110">
                <div className="absolute inset-0 bg-white/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity blur-2xl" />
                <div className="absolute inset-[20%] bg-white/40 rounded-full blur-2xl opacity-20" />
                <img 
                  src={src} 
                  alt="icon" 
                  className="h-12 w-12 object-contain relative z-10 transition-all duration-500 opacity-80 group-hover:opacity-100 drop-shadow-[0_4px_12px_rgba(255,255,255,0.1)]" 
                />
              </div>
            ))}
          </div>

          {/* Fade overlays */}
          <div className="absolute left-0 top-0 h-full w-40 bg-gradient-to-r from-black via-black/80 to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 h-full w-40 bg-gradient-to-l from-black via-black/80 to-transparent z-20 pointer-events-none" />
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-scroll-left {
          animation: scroll-left 50s linear infinite;
        }
        .animate-scroll-right {
          animation: scroll-right 50s linear infinite;
        }
        .animate-scroll-left:hover, .animate-scroll-right:hover {
          animation-play-state: paused;
        }
      `}} />
    </section>
  );
}
