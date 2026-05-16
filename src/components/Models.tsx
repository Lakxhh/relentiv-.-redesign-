import React, { useEffect, useRef } from 'react';
import { siteConfig } from '../config/site';

export default function Models() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.gsap) return;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    
    if (ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    let mm = gsap.matchMedia();

    mm.add("(min-width: 601px)", () => {
      const bgVideos = document.querySelectorAll('.models_bg-image-layer');
      
      if (bgVideos.length === 0) return;

      bgVideos.forEach((bg, index) => {
        if (index === 0) return;
        gsap.to(bg, {
          scrollTrigger: {
            trigger: `.models_trigger.is-${index + 1}`,
            start: 'top center',
            end: 'bottom center',
            scrub: 1,
          },
          opacity: 1
        });
      });

      for (let i = 1; i <= 3; i++) {
        gsap.to(`.models_trigger.is-${i} .models_left-wrapp`, {
          scrollTrigger: {
            trigger: `.models_trigger.is-${i}`,
            start: 'top center',
            end: 'bottom center',
            scrub: 1,
          },
          opacity: 1,
          filter: 'blur(0px)'
        });
        
        if (i < 3) {
          gsap.to(`.models_trigger.is-${i} .models_left-wrapp`, {
            scrollTrigger: {
              trigger: `.models_trigger.is-${i + 1}`,
              start: 'top center',
              end: 'bottom center',
              scrub: 1,
            },
            opacity: 0.2,
            filter: 'blur(3px)'
          });
        }
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section className="section_models bg-black relative overflow-hidden" ref={containerRef}>
      <div className="models_bg-video absolute inset-0 w-full h-full">
        <div className="models_bg-image-layer is-1 absolute inset-0 bg-black/50"></div>
        <div className="models_bg-image-layer is-2 absolute inset-0" style={{ opacity: 0 }}>
          <div className="div-block-6 w-full h-full">
            <video autoPlay loop muted playsInline disablePictureInPicture preload="auto" style={{ width: '100%', height: '100%', objectFit: 'cover' }} id="bg-video-2">
              <source src="https://assets.weavy.ai/homepage/models/hero_video_1.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="noise-layer absolute inset-0 mix-blend-overlay opacity-30"></div>
        </div>
        <div className="models_bg-image-layer is-3 absolute inset-0" style={{ opacity: 0 }}>
          <div className="div-block-6 w-full h-full">
            <video autoPlay loop muted playsInline disablePictureInPicture preload="auto" style={{ width: '100%', height: '100%', objectFit: 'cover' }} id="bg-video-3">
              <source src="https://assets.weavy.ai/homepage/models/hero_video_2.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="noise-layer absolute inset-0 mix-blend-overlay opacity-30"></div>
        </div>
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      <div className="models_content-layer relative z-10 text-white max-w-7xl mx-auto px-6 py-32">
        {siteConfig.models.map((model, idx) => {
          const colors = ['#FF3B30', '#FFCC00', '#34C759'];
          const chipColor = colors[idx % colors.length];
          return (
            <div key={idx} className={`models_trigger is-${idx + 1} min-h-[80vh] flex items-center w-full`}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full max-w-7xl mx-auto px-6">
                <div className={`models_left-wrapp is-${idx + 1} md:col-span-4`} style={{ opacity: idx === 0 ? 1 : 0.2, filter: idx === 0 ? 'blur(0px)' : 'blur(3px)' }}>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="super-chip font-bold px-3 py-1 rounded-full text-sm border border-white/10" style={{ backgroundColor: chipColor, color: idx === 1 ? '#000' : '#fff' }}>{idx + 1}</div>
                    <div className="font-bold text-gray-400 tracking-wider text-sm uppercase">Capability</div>
                  </div>
                  <h2 className="text-5xl font-bold mb-6 text-white drop-shadow-md">{model.name}</h2>
                </div>
                <div className="models_center-content md:col-span-8 bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 shadow-2xl">
                  <div className="space-y-6">
                    <div className="border-b border-white/5 pb-4">
                      <div className="flex justify-between items-center w-full">
                        <p className="text-gray-400 text-lg">Architecture</p>
                        <p className="text-white font-medium text-lg text-right">{model.architecture}</p>
                      </div>
                    </div>
                    <div className="border-b border-white/5 pb-4">
                      <div className="flex justify-between items-center w-full">
                        <p className="text-gray-400 text-lg">Stack</p>
                        <p className="text-white font-medium text-lg text-right">{model.parameters}</p>
                      </div>
                    </div>
                    <div className="border-b border-white/5 pb-4">
                      <div className="flex justify-between items-center w-full">
                        <p className="text-gray-400 text-lg">Outcome</p>
                        <p className="text-white font-medium text-lg text-right">{model.speed}</p>
                      </div>
                    </div>
                    <div className="">
                      <div className="flex justify-between items-center w-full">
                        <p className="text-gray-400 text-lg">Value</p>
                        <p className="text-white font-medium text-lg text-right">{model.adherence}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
