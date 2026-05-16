export const siteConfig = {
  name: "Relentiv",
  tagline: "Intelligent Engineering • Futuristic Design",
  description: "We build web, mobile, AI, and interactive products with the polish clients notice first.",
  longDescription: "We're a product engineering company. We turn ideas into software — web, mobile, AI, and game experiences built for real users and real scale.",
  location: "Bengaluru, India",
  email: "contact@relentiv.com",
  address: "Marvel Nest, Bommanahalli, Bengaluru, Karnataka, India 560068",
  cta: {
    primary: "See the Work",
    primaryUrl: "https://www.relentiv.com/work",
    secondary: "Our Services",
    secondaryUrl: "#services"
  },
  nav: [
    { title: "Work", href: "https://www.relentiv.com/work" },
    { title: "Services", href: "#services" },
    { title: "Blog", href: "https://www.relentiv.com/blog" },
    { title: "About", href: "https://www.relentiv.com/about" },
  ],
  stats: [
    { value: "50+", label: "Projects Delivered", icon: "Rocket" },
    { value: "4.9", label: "Client Rating", icon: "Star" },
    { value: "12+", label: "Countries Served", icon: "Globe" },
    { value: "100%", label: "In-House Engineering", icon: "Code2" }
  ],
  services: [
    {
      title: "Web Applications",
      subtitle: "SaaS, portals, dashboards, internal tools",
      desc: "We architect and build complex, high-performance web systems using modern frameworks — scalable from day one, secure by default, and engineered for the long run.",
      bullets: ["Next.js and React interfaces", "APIs, auth, data models, and admin tooling", "Performance, accessibility, and launch readiness"],
      icon: "MonitorSmartphone"
    },
    {
      title: "Mobile Apps",
      subtitle: "iOS & Android product engineering",
      desc: "Premium mobile experiences that feel fluid and intentional. We own the full stack — from interaction design to backend sync — so nothing gets lost in translation.",
      bullets: ["React Native and native-feeling UI", "Offline-aware product flows", "Release support and iteration planning"],
      icon: "Smartphone"
    },
    {
      title: "AI & Automation",
      subtitle: "LLMs, automation, retrieval, workflows",
      desc: "We integrate large language models and custom ML pipelines directly into your product. Raw data becomes decisions. Manual processes become automated systems.",
      bullets: ["LLM workflow design", "Retrieval and data grounding", "Evaluation, monitoring, and guardrails"],
      icon: "Sparkles"
    },
    {
      title: "Game Engineering",
      subtitle: "Real-time graphics and interactive systems",
      desc: "High-performance rendering and game logic for interactive products, training simulations, and branded experiences — built for the web and beyond.",
      bullets: ["Unity and WebGL development", "Simulation and interaction logic", "Performance tuning for rich experiences"],
      icon: "Gamepad2"
    },
    {
      title: "UI/UX Design",
      subtitle: "Strategy, systems, prototypes, interface craft",
      desc: "We shape product flows, visual systems, prototypes, and interface details so engineering has a precise product direction before implementation.",
      bullets: ["Product strategy and UX mapping", "High-fidelity interface design", "Design systems and component direction"],
      icon: "PenTool"
    }
  ],
  techStack: [
    { category: "Interface", items: ["Next.js", "React", "TypeScript", "Tailwind", "Framer Motion"] },
    { category: "Mobile", items: ["React Native", "Expo", "iOS", "Android"] },
    { category: "Systems", items: ["Node.js", "PostgreSQL", "Firebase", "Redis"] },
    { category: "AI", items: ["OpenAI", "Anthropic", "Python", "Vector Search"] },
    { category: "Cloud", items: ["AWS", "GCP", "Cloudflare", "Docker"] },
    { category: "Interactive", items: ["Three.js", "WebGL", "Unity", "Spline"] }
  ],
  process: [
    {
      step: "01",
      title: "Discovery & Architecture",
      desc: "We align on business goals, map out technical requirements, and design scalable cloud architectures.",
      tags: ["Node.js", "System Design"]
    },
    {
      step: "02",
      title: "Agile Sprint Development",
      desc: "Iterative, high-velocity coding using modern frameworks to deliver robust features incrementally.",
      tags: ["TypeScript", "React", "Next.js"]
    },
    {
      step: "03",
      title: "QA & Security Testing",
      desc: "Automated end-to-end testing, vulnerability scanning, and performance profiling.",
      tags: ["Security", "Playwright"]
    },
    {
      step: "04",
      title: "Deployment & Handoff",
      desc: "Zero-downtime delivery, practical documentation, and a clean handoff process for internal teams.",
      tags: ["CI/CD", "AWS / Cloud"]
    }
  ],
  philosophy: [
    {
      title: "Precision",
      desc: "Every pixel, every line of code is intentional. We build systems that are robust, scalable, and mathematically beautiful.",
      icon: "Target"
    },
    {
      title: "Agility",
      desc: "Moving fast without breaking things. Our iterative process ensures rapid delivery while maintaining enterprise-grade stability.",
      icon: "Zap"
    },
    {
      title: "Aesthetics",
      desc: "Performance is a feature, but beauty is a requirement. We craft experiences that feel organic, premium, and captivating.",
      icon: "Palette"
    }
  ],
  socials: {
    linkedin: "https://www.linkedin.com/company/relentiv/",
    instagram: "https://www.instagram.com/relentivlabs/",
    twitter: "https://x.com/relentiv_global"
  },
  footer: {
    copyright: "© 2026 Relentiv. All rights reserved.",
    tagline: "Engineering the Future of Tech.",
    links: [
      { name: "About", url: "https://www.relentiv.com/about" },
      { name: "Services", url: "https://www.relentiv.com/services" },
      { name: "Work", url: "https://www.relentiv.com/work" },
      { name: "Blog", url: "https://www.relentiv.com/blog" }
    ]
  }
};

export type SiteConfig = typeof siteConfig;
