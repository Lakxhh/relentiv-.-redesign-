import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import TechStack from './components/TechStack';
import IntegrationHero from './components/ui/integration-hero';
import Process from './components/Process';
import Work from './components/Work';
import FAQ from './components/FAQ';
import SocialCarousel from './components/SocialCarousel';
import Footer from './components/Footer';

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const l = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.1,
      touchMultiplier: 2,
    });
    setLenis(l);

    function raf(time: number) {
      l.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      l.destroy();
    };
  }, []);

  useEffect(() => {
    if (lenis) {
      if (!introComplete) {
        lenis.stop();
      } else {
        lenis.start();
        setTimeout(() => {
          window.dispatchEvent(new Event('resize'));
        }, 100);
      }
    }
  }, [lenis, introComplete]);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black flex flex-col overflow-x-hidden relative">
      
      {/* Navbar fades and slides down once intro is complete */}
      <div className={`fixed top-0 w-full z-[100] transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${introComplete ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
        <Navbar />
      </div>

      <Hero onIntroComplete={() => setIntroComplete(true)} />
      
      {/* Rest of the website fades in once intro is complete */}
      <div className={`transition-all duration-1000 delay-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] ${introComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20 pointer-events-none invisible'}`}>
        <Services />
        <TechStack />
        <IntegrationHero />
        <Process />
        <Work />
        <FAQ />
        <SocialCarousel />
        <Footer />
      </div>
    </div>
  );
}
