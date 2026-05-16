import React from 'react';
import { siteConfig } from '../config/site';
import { cn } from '../lib/utils';
import { 
  HoverSlider, 
  HoverSliderImage, 
  HoverSliderImageWrap, 
  TextStaggerHover,
} from './ui/animated-slideshow';
import { motion } from 'motion/react';
import { BackgroundGradientAnimation } from './ui/background-gradient-animation';

const PROCESS_IMAGES = [
  "/images/discovery.png",  // Discovery
  "/images/development.png", // Development
  "/images/qa.png",          // QA
  "/images/deployment.png",  // Deployment
];

// Context is needed for the custom trigger
import { useHoverSliderContext } from './ui/animated-slideshow';

export default function Process() {
  return (
    <section id="process" className="bg-black py-32 text-white relative border-t border-white/5 overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <BackgroundGradientAnimation 
          firstColor="100, 100, 100"
          secondColor="50, 50, 50"
          pointerColor="255, 255, 255"
        />
      </div>

      {/* Subtle glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-white/[0.01] rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <p className="text-white opacity-60 font-medium tracking-widest uppercase text-sm mb-4">How We Work</p>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Our engagement model
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Designed to deliver precision-engineered digital products with complete transparency at every step.
          </p>
        </div>

        <HoverSlider className="flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-24">
          {/* Text Content */}
          <div className="flex flex-col space-y-8 w-full lg:w-1/2">
            {siteConfig.process.map((step, index) => {
              const colors = ['#FF3B30', '#FFCC00', '#34C759', '#007AFF'];
              const stepColor = colors[index % colors.length];
              
              return (
                <ProcessStep 
                  key={index} 
                  step={step} 
                  index={index} 
                  stepColor={stepColor} 
                />
              );
            })}
          </div>

          {/* Image Content */}
          <div className="w-full lg:w-1/2 relative lg:sticky lg:top-32">
            <HoverSliderImageWrap className="aspect-[4/3] rounded-3xl border border-white/10 shadow-2xl overflow-hidden bg-white/5 [&>img]:col-start-1 [&>img]:col-end-1 [&>img]:row-start-1 [&>img]:row-end-1 [&>img]:size-full">
              {siteConfig.process.map((step, index) => (
                <HoverSliderImage
                  key={index}
                  index={index}
                  imageUrl={PROCESS_IMAGES[index]}
                  src={PROCESS_IMAGES[index]}
                  alt={step.title}
                  className="w-full h-full object-cover"
                  loading="eager"
                  decoding="async"
                />
              ))}
            </HoverSliderImageWrap>
            
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/[0.02] border border-white/10 rounded-2xl -z-10 blur-sm"></div>
          </div>
        </HoverSlider>
      </div>
    </section>
  );
}

function ProcessStep({ step, index, stepColor }: any) {
  const { activeSlide, changeSlide } = useHoverSliderContext();
  const isActive = activeSlide === index;

  return (
    <div 
      className="group cursor-pointer"
      onMouseEnter={() => changeSlide(index)}
    >
      <div className="flex items-start gap-6">
        <span 
          className={cn(
            "text-sm font-bold px-3 py-1 rounded-full border border-white/10 transition-all duration-300",
            isActive ? "scale-110 shadow-[0_0_20px_rgba(255,255,255,0.2)]" : "opacity-50 grayscale"
          )}
          style={{ backgroundColor: stepColor, color: index === 1 ? '#000' : '#fff' }}
        >
          {step.step}
        </span>
        <div className="flex flex-col">
          <TextStaggerHover
            index={index}
            text={step.title}
            className="text-3xl md:text-4xl font-bold uppercase tracking-tighter"
          />
          <p className={cn(
            "mt-4 transition-colors duration-300 max-w-md leading-relaxed",
            isActive ? "text-gray-300" : "text-gray-600"
          )}>
            {step.desc}
          </p>
          <div className={cn(
            "flex flex-wrap gap-2 mt-4 transition-opacity duration-300",
            isActive ? "opacity-100" : "opacity-20"
          )}>
            {step.tags.map((tag: string, tidx: number) => (
              <span key={tidx} className="text-[10px] uppercase tracking-widest border border-white/20 px-2 py-0.5 rounded">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
