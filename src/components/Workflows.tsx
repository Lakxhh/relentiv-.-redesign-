import React, { useState } from 'react';

export default function Workflows() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { name: "Marketing" },
    { name: "Graphic Designer" },
    { name: "3D Generalist" },
    { name: "Game Dev" }
  ];

  const tabContents = [
    {
      img: "https://cdn.prod.website-files.com/681b040781d5b5e278a69989/68375624febecc2325458da8_Marketing.avif",
      alt: "Marketing Workflow"
    },
    {
      img: "https://cdn.prod.website-files.com/681b040781d5b5e278a69989/6837564d781ce32103e67049_Designer.avif",
      alt: "Graphic Designer Workflow"
    },
    {
      img: "https://cdn.prod.website-files.com/681b040781d5b5e278a69989/6837566cb314fb4238e8ec20_3D.avif",
      alt: "3D Generalist Workflow"
    },
    {
      img: "https://cdn.prod.website-files.com/681b040781d5b5e278a69989/683756858e727e467d028fc7_Game_dev.avif",
      alt: "Game Dev Workflow"
    }
  ];

  return (
    <section className="bg-black py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Workflows tailored for <br />
            every creative role
          </h2>
        </div>
        
        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tabs.map((tab, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 border ${
                activeTab === index 
                  ? 'bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.2)]' 
                  : 'bg-transparent text-gray-400 border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>
        
        {/* Tab Content */}
        <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-white/5">
          {tabContents.map((content, index) => (
            <div
              key={index}
              style={{ 
                display: activeTab === index ? 'block' : 'none', 
                opacity: 1, 
                transition: 'opacity 300ms' 
              }}
            >
              <img
                src={content.img}
                loading="lazy"
                alt={content.alt}
                className="w-full h-auto grayscale"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
