import React, { useEffect, useRef } from 'react';
import { siteConfig } from '../config/site';
import { gsap } from 'gsap';
import { ShimmerText } from './ui/shimmer-text';
import { BackgroundGradientAnimation } from './ui/background-gradient-animation';

interface HeroProps {
  onIntroComplete: () => void;
}

export default function Hero({ onIntroComplete }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const splineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial state setup for intro sequence
    gsap.set(taglineRef.current, { opacity: 0, y: 20 });
    gsap.set(bottomRef.current, { opacity: 0, y: 20 });
    gsap.set(titleRef.current, { scale: 1.1, opacity: 0, y: 50 });
    gsap.set(splineRef.current, { scale: 1.4, opacity: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(() => {
          onIntroComplete();
        }, 100);
      }
    });

    // 1. Reveal Company Name and Robot first
    tl.to(titleRef.current, { scale: 1, opacity: 1, y: 0, duration: 1.8, ease: "expo.out" }, "+=0.2")
      .to(splineRef.current, { scale: 1, opacity: 1, duration: 3, ease: "expo.out" }, "-=1.5")
      // 2. Pause
      .to({}, { duration: 0.8 })
      // 3. Animate the rest
      .to([taglineRef.current, bottomRef.current], {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power4.out"
      }, "-=0.5");

  }, [onIntroComplete]);

  return (
    <section ref={containerRef} className="section-hero relative w-full h-screen min-h-[900px] overflow-hidden bg-black pt-32 pb-16 flex flex-col items-center justify-between">
      {/* Background Effect */}
      <div className="absolute inset-0 opacity-20 pointer-events-none z-0">
        <BackgroundGradientAnimation 
          firstColor="100, 100, 100"
          secondColor="50, 50, 50"
          pointerColor="255, 255, 255"
        />
      </div>

      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.03] rounded-full blur-[150px] pointer-events-none z-0"></div>
      
      {/* Top Section: Title */}
      <div className="z-10 text-center px-6 w-full max-w-5xl">
        <h1 ref={titleRef} className="text-7xl md:text-9xl font-bold text-white tracking-tighter drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
          {siteConfig.name}<span className="text-white/40">.</span>
        </h1>
        <div ref={taglineRef}>
          <ShimmerText duration={2.5} delay={0.5} className="text-white opacity-40 font-bold tracking-[0.3em] uppercase mt-6 text-xs md:text-sm">
            {siteConfig.tagline}
          </ShimmerText>
        </div>
      </div>
      
      {/* Middle Section: Spline 3D Robot Asset */}
      <div ref={splineRef} className="flex-1 w-full relative z-20 my-4 cursor-grab active:cursor-grabbing will-change-transform">
        {/* @ts-ignore */}
        <spline-viewer 
          url="https://prod.spline.design/p0659aglgNE6oKpn/scene.splinecode" 
          style={{ width: '100%', height: '100%' }}
          loading-anim-type="spinner-small-light"
        >
        {/* @ts-ignore */}
        </spline-viewer>
      </div>

      {/* Bottom Section: Text & CTA */}
      <div ref={bottomRef} className="z-30 text-center px-6 max-w-3xl">
        <p className="text-lg md:text-xl text-gray-500 font-medium leading-relaxed mb-10 tracking-tight">
          {siteConfig.description}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a href={siteConfig.cta.primaryUrl} className="bg-white text-black px-10 py-5 rounded-full font-bold hover:bg-gray-100 transition-all shadow-[0_10px_40px_rgba(255,255,255,0.15)] hover:shadow-[0_15px_60px_rgba(255,255,255,0.25)] hover:-translate-y-1 active:translate-y-0 text-sm w-full sm:w-auto text-center inline-block uppercase tracking-widest">
            {siteConfig.cta.primary}
          </a>
          <a href={siteConfig.cta.secondaryUrl} className="bg-black/80 backdrop-blur-md text-white border border-white/10 hover:border-white/30 px-10 py-5 rounded-full font-bold hover:bg-white/5 transition-all hover:-translate-y-1 active:translate-y-0 text-sm w-full sm:w-auto shadow-lg text-center inline-block uppercase tracking-widest">
            {siteConfig.cta.secondary}
          </a>
        </div>
      </div>
    </section>
  );
}
