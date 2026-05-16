import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { GradientDots } from './ui/gradient-dots';

const PROJECTS = [
  {
    title: "Quantum UI",
    year: "2025",
    category: "Interface Framework",
    desc: "A minimalist interface framework designed for complex SaaS platforms requiring high-density data visualization and low-latency interactions.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop",
    tags: ["React", "TypeScript", "GSAP"]
  },
  {
    title: "Unison",
    year: "2024",
    category: "DeFi Infrastructure",
    desc: "Next-gen yield infrastructure for decentralized finance, focusing on institutional-grade security and automated liquidity management.",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2000&auto=format&fit=crop",
    tags: ["Solidity", "Web3", "Next.js"]
  },
  {
    title: "Tarn Knowledge",
    year: "2026",
    category: "Professional Services",
    desc: "A curated insights platform for professional services, utilizing AI to synthesize complex market data into actionable intelligence.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop",
    tags: ["LLM", "Python", "Vector Search"]
  },
  {
    title: "Event & Meetup",
    year: "2024",
    category: "Mobile Product",
    desc: "A location-first mobile experience for event management, connecting local communities through real-time interactive mapping.",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2000&auto=format&fit=crop",
    tags: ["React Native", "Firebase", "Maps"]
  }
];

export default function Work() {
  return (
    <section id="work" className="bg-black py-40 text-white overflow-hidden relative border-t border-white/5">
      {/* Background Effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none z-0">
        <GradientDots 
          dotSize={2} 
          spacing={40} 
          duration={150}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-28 gap-8">
          <div>
            <p className="text-white/40 font-bold tracking-[0.4em] uppercase text-[10px] mb-6">Selected Portfolio</p>
            <h2 className="text-5xl md:text-8xl font-bold tracking-tighter">Case Studies</h2>
          </div>
          <p className="text-gray-500 max-w-sm text-lg md:text-xl font-medium tracking-tight leading-relaxed">
            A showcase of digital products where engineering precision meets artistic direction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-32">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: typeof PROJECTS[0], index: number }) {
  const cardRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <motion.div 
      ref={cardRef}
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[16/11] overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.02] mb-10">
        <motion.img 
          style={{ y }}
          src={project.image} 
          alt={project.title}
          className="w-full h-[120%] object-cover transition-all duration-1000 group-hover:scale-105 grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-700" />
        
        <div className="absolute top-8 right-8 p-5 rounded-full bg-white text-black scale-0 group-hover:scale-100 transition-transform duration-500 ease-[0.34, 1.56, 0.64, 1]">
          <ArrowUpRight className="w-6 h-6" />
        </div>

        <div className="absolute bottom-10 left-10">
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase px-4 py-2 bg-white/10 backdrop-blur-xl border border-white/10 rounded-full">
            {project.category}
          </span>
        </div>
      </div>
      
      <div className="flex justify-between items-start px-2">
        <div>
          <h3 className="text-4xl font-bold tracking-tighter group-hover:tracking-normal transition-all duration-500">
            {project.title}
          </h3>
          <p className="text-gray-500 mt-6 leading-relaxed max-w-sm font-medium tracking-tight text-lg">
            {project.desc}
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            {project.tags.map((tag, tidx) => (
              <span key={tidx} className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20 group-hover:text-white/60 transition-colors duration-500">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <span className="text-2xl font-bold text-white/10 font-mono tracking-tighter group-hover:text-white/40 transition-colors duration-500">
          {project.year}
        </span>
      </div>
    </motion.div>
  );
}
