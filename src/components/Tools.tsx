import React, { useEffect, useRef } from 'react';
import { siteConfig } from '../config/site';

declare global {
  interface Window {
    Splide: any;
    gsap: any;
  }
}

export default function Tools() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.gsap || !window.Splide) return;

    let mm = window.gsap.matchMedia();
    
    mm.add("(min-width: 601px)", () => {
      const desktopSplideElement = document.querySelector('.splide.tools-image');
      if (!desktopSplideElement) return;

      const toolsImageSplide = new window.Splide(desktopSplideElement, {
        type: 'fade',
        rewind: true,
        pagination: false,
        arrows: false,
        drag: false,
        speed: 400
      }).mount();

      const toolItems = document.querySelectorAll('.tools-list_item');

      toolItems.forEach((item, index) => {
        item.addEventListener('mouseenter', () => {
          toolItems.forEach(el => el.classList.remove('is-active'));
          item.classList.add('is-active');
          toolsImageSplide.go(index);
        });
      });
      
      return () => {
        toolsImageSplide.destroy();
      };
    });

    mm.add("(max-width: 600px)", () => {
      const mobileSplideElement = document.querySelector('.splide.tools-mobile');
      if (!mobileSplideElement) return;

      const mobileSplide = new window.Splide(mobileSplideElement, {
        perPage: 1,
        focus: 'center',
        arrows: false,
        pagination: true,
        gap: '1rem',
        padding: '2rem'
      }).mount();

      return () => {
        mobileSplide.destroy();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section className="section_tools bg-[#0a0a0f] py-32 text-white relative" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <div className="mx-auto">
            <h2 className="text-5xl font-bold text-white drop-shadow-md">
              Weave everything <br />
              together
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="tools-content-wrapp">
            <div className="tools-list space-y-4">
              {siteConfig.tools.map((tool, idx) => (
                <div key={idx} data-tools-id={idx + 1} className={`tools-list_item ${idx === 0 ? 'is-active' : ''} p-6 rounded-2xl cursor-pointer hover:bg-[#141420]/70 transition-all border border-transparent hover:border-[rgba(232,160,79,0.15)]`}>
                  <h3 className="text-2xl font-semibold mb-2 text-white">{tool.title}</h3>
                  <p className="text-[#8a8a9a]">{tool.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="tools-visual-wrapp hidden md:block">
            <div className="splide tools-image is-desktop">
              <div className="splide__track rounded-3xl overflow-hidden shadow-2xl border border-[rgba(232,160,79,0.1)]">
                <ul className="splide__list">
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <li key={num} className="splide__slide">
                      <img src={`https://cdn.prod.website-files.com/681b040781d5b5e278a69989/68375${[
                        '49cdbb438dd8950d035_tools_1',
                        '532cbe77726973909ad_tools_2',
                        '551c070f80bc23249fb_tools_3',
                        '58ec940656a87b1c31c_tools_4',
                        '5a98bf614917a1f5926_tools_5',
                        '5cb4741f2378f44ff53_tools_6'
                      ][num - 1]}.avif`} loading="lazy" alt="" className="tools_img w-full h-auto object-cover" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Tools Splide */}
      <div className="splide tools-mobile is-mobile md:hidden mt-12">
        <div className="splide__track">
          <ul className="splide__list">
            {siteConfig.tools.map((tool, idx) => (
              <li key={idx} className="splide__slide">
                <div className="tools_card bg-[#141420] rounded-2xl overflow-hidden border border-[rgba(232,160,79,0.1)]">
                  <img src={`https://cdn.prod.website-files.com/681b040781d5b5e278a69989/68375${[
                        '49cdbb438dd8950d035_tools_1',
                        '532cbe77726973909ad_tools_2',
                        '551c070f80bc23249fb_tools_3',
                        '58ec940656a87b1c31c_tools_4',
                        '5a98bf614917a1f5926_tools_5',
                        '5cb4741f2378f44ff53_tools_6'
                      ][idx]}.avif`} loading="lazy" alt="" className="tools_card-img w-full" />
                  <div className="tools_card-info p-6">
                    <h3 className="text-size-regular is-semi-bold text-xl font-bold mb-2">{tool.title}</h3>
                    <p className="text-size-small opacity-0-5 text-[#8a8a9a]">{tool.desc}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
