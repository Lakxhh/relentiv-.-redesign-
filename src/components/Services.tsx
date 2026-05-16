import React from 'react';
import FlowArt, { FlowSection } from './ui/story-scroll';
import { siteConfig } from '../config/site';

export default function Services() {
  const colors = [
    { bg: '#FF3B30', text: '#ffffff', accent: '#ffffff' }, // Red
    { bg: '#FFCC00', text: '#000000', accent: '#000000' }, // Yellow
    { bg: '#34C759', text: '#ffffff', accent: '#ffffff' }, // Green
    { bg: '#007AFF', text: '#ffffff', accent: '#ffffff' }, // Blue
    { bg: '#AF52DE', text: '#ffffff', accent: '#ffffff' }, // Purple
  ];

  return (
    <section id="services" className="relative w-full overflow-hidden">
      <FlowArt aria-label="Our Services Flow">
        {siteConfig.services.map((service, idx) => {
          const colorSet = colors[idx % colors.length];
          return (
            <FlowSection 
              key={idx} 
              aria-label={service.title} 
              style={{ backgroundColor: colorSet.bg, color: colorSet.text }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: colorSet.accent }}>
                0{idx + 1} — {service.title}
              </p>
            <hr className="my-[2vw] border-none border-t" style={{ borderColor: colorSet.text === '#000000' ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.2)' }} />
            
            <div className="flex flex-col md:flex-row gap-8 items-start justify-between">
              <h2 className="text-[clamp(3.5rem,8vw,10rem)] font-bold leading-[0.85] tracking-tight max-w-[60%]">
                {service.title.split(' ').map((word, i) => (
                  <React.Fragment key={i}>
                    {word}
                    <br />
                  </React.Fragment>
                ))}
              </h2>
            </div>
            
            <hr className="my-[2vw] border-none border-t" style={{ borderColor: colorSet.text === '#000000' ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.2)' }} />
            
            <div className="flex flex-col lg:flex-row gap-[4vw] justify-between">
              <p className="max-w-[50ch] text-[clamp(1rem,2vw,1.5rem)] font-normal leading-relaxed opacity-80">
                <strong className="block mb-2">{service.subtitle}</strong>
                {service.desc}
              </p>
              
              <div className="flex flex-col gap-[2vw]">
                {service.bullets.map((bullet, bidx) => (
                  <div key={bidx} className="min-w-[200px]">
                    <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-70 border-l-2 pl-4 py-1" style={{ borderColor: colorSet.accent }}>
                      {bullet}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            
            {idx === siteConfig.services.length - 1 && (
              <>
                <hr className="my-[2vw] border-none border-t" style={{ borderColor: colorSet.text === '#000000' ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.2)' }} />
                <div className="mt-auto ml-auto">
                  <a href={siteConfig.cta.primaryUrl} 
                     className="inline-block border px-8 py-4 rounded-full font-bold uppercase tracking-widest transition-all hover:bg-black hover:text-white"
                     style={{ borderColor: colorSet.text, color: colorSet.text }}
                  >
                    {siteConfig.cta.primary}
                  </a>
                </div>
              </>
            )}
          </FlowSection>
        );
      })}
      </FlowArt>
    </section>
  );
}
