import { ServiceItem, ProjectItem, DigitalProduct, BusinessVenture, EcosystemNode, ProcessStep, FeatureCard } from '../types';

export const BRAND_INFO = {
  name: 'aarambh.tech',
  founder: 'Paras Dudhapachare',
  role: 'Founder & Creative Technologist',
  tagline: 'From Idea To Digital Reality.',
  altTagline: 'Where Digital Ideas Begin.',
  subline: 'Digital Solutions • AI • Creative Technology • Digital Products',
  heroDesc: 'We build digital experiences, AI systems, creative content, apps, digital products, and online solutions that help businesses and ideas grow.',
  availability: 'Currently accepting selected projects',
  founderQuote: 'Built with curiosity. Driven by ideas.',
  aboutBio: [
    'aarambh.tech was founded by Paras Dudhapachare — a young digital entrepreneur, AI builder, creative technologist, and business builder.',
    'Paras works across websites, AI systems, creative content, design, apps, digital products, and e-commerce.',
    'His goal is simple: take ideas and turn them into something real, useful, and visually powerful.'
  ],
  socials: {
    instagram: 'https://instagram.com/aarambh.tech',
    linkedin: 'https://linkedin.com/in/paras-dudhapachare',
    youtube: 'https://youtube.com/@aarambhtech',
    whatsapp: 'https://wa.me/?text=Hello%20aarambh.tech%2C%20I%20have%20a%20project%20idea'
  }
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'web-dev',
    title: 'Websites & Landing Pages',
    category: 'website',
    description: 'Modern, responsive, high-converting websites and landing pages designed for businesses, creators, and brands.',
    features: [
      'Business Websites',
      'Landing Pages',
      'E-commerce Websites',
      'Portfolio Websites',
      'Custom UI/UX'
    ],
    ctaText: 'Build My Website',
    iconName: 'Globe',
    badge: 'Popular'
  },
  {
    id: 'ai-agents',
    title: 'AI Agents & Automation',
    category: 'ai',
    description: 'Smart AI-powered agents and automation systems that help businesses save time and improve customer experiences.',
    features: [
      'AI Chatbots',
      'AI Customer Support',
      'Lead Generation Agents',
      'Business Automation',
      'Custom AI Workflows'
    ],
    ctaText: 'Build My AI System',
    iconName: 'Bot',
    badge: 'Trending'
  },
  {
    id: 'ugc-ads',
    title: 'UGC Ads & Creative Content',
    category: 'ugc',
    description: 'Scroll-stopping UGC-style creatives and short-form ad content designed to grab attention and drive action.',
    features: [
      'UGC-Style Ads',
      'Product Ads',
      'Social Media Creatives',
      'Short-Form Video Concepts',
      'Ad Scripts'
    ],
    ctaText: 'Create My Ad',
    iconName: 'Video',
    badge: 'High Conversion'
  },
  {
    id: 'thumbnails',
    title: 'Thumbnails & Visual Design',
    category: 'design',
    description: 'High-impact thumbnails and visual designs built to increase attention, clicks, and engagement.',
    features: [
      'YouTube Thumbnails',
      'Social Media Designs',
      'Ad Creatives',
      'Brand Visuals',
      'Promotional Graphics'
    ],
    ctaText: 'Design My Visuals',
    iconName: 'Palette'
  },
  {
    id: 'apps-products',
    title: 'Apps & Digital Products',
    category: 'app',
    description: 'From app ideas to digital products, we help transform concepts into useful digital experiences.',
    features: [
      'App Concepts',
      'Web Apps',
      'Digital Product Systems',
      'Ebooks',
      'Digital Tools'
    ],
    ctaText: 'Build My Product',
    iconName: 'Layers'
  },
  {
    id: 'motion-editing',
    title: 'Motion Graphics & Video Editing',
    category: 'motion',
    description: 'Dynamic motion graphics and engaging video edits that make content more memorable.',
    features: [
      'Motion Graphics',
      'Reels Editing',
      'Short-Form Video Editing',
      'Product Videos',
      'Social Media Content'
    ],
    ctaText: 'Edit My Content',
    iconName: 'Sparkles',
    badge: 'Kinetic UI'
  }
];

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'websites',
    label: 'Websites',
    subtitle: 'Digital Storefront & UX',
    description: 'High-speed, responsive web platforms built with precision typography, responsive grids, and instant conversion paths.',
    iconName: 'Globe',
    color: 'from-emerald-500 to-teal-400'
  },
  {
    id: 'ai',
    label: 'AI Agents',
    subtitle: 'Automated Intelligence',
    description: 'Custom Gemini-powered LLM agents, automated customer intake, lead qualifiers, and intelligent database integrations.',
    iconName: 'Bot',
    color: 'from-cyan-500 to-blue-500'
  },
  {
    id: 'content',
    label: 'UGC Content',
    subtitle: 'Attention & Viral Hooks',
    description: 'Scroll-stopping viral UGC ad formats, kinetic text overlays, script hooks, and audience resonance strategies.',
    iconName: 'Zap',
    color: 'from-violet-500 to-purple-500'
  },
  {
    id: 'design',
    label: 'Visual Design',
    subtitle: 'Brand System & Assets',
    description: 'High-CTR YouTube thumbnails, vector graphics, social media asset engines, and distinctive visual identities.',
    iconName: 'Palette',
    color: 'from-amber-500 to-orange-500'
  },
  {
    id: 'apps',
    label: 'Apps',
    subtitle: 'Interactive Software',
    description: 'Web applications, micro-SaaS tools, customer portals, and seamless web/mobile UI prototypes.',
    iconName: 'Smartphone',
    color: 'from-emerald-400 to-cyan-500'
  },
  {
    id: 'products',
    label: 'Digital Products',
    subtitle: 'Scalable Assets',
    description: 'Digital tools, automation blueprints, design kits, and monetization architectures for online businesses.',
    iconName: 'Box',
    color: 'from-blue-400 to-indigo-500'
  },
  {
    id: 'ecommerce',
    label: 'E-commerce',
    subtitle: 'Revenue Engine',
    description: 'High-converting online store systems, checkout funnel optimizations, and product presentation layouts.',
    iconName: 'ShoppingBag',
    color: 'from-pink-500 to-rose-500'
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Aura AI Agent & Business Automation System',
    category: 'AI Systems',
    shortDesc: 'Custom multi-channel AI support and lead qualification agent with live database actions.',
    fullDesc: 'Designed and deployed a full AI workflow engine capable of handling customer queries, qualifying incoming sales leads, and scheduling consultations automatically.',
    tags: ['Gemini API', 'Express', 'React', 'Automation Engine'],
    metrics: '99.4% Automated First-Response Rate',
    imageBg: 'from-emerald-950/80 via-teal-900/40 to-neutral-950',
    featured: true
  },
  {
    id: 'proj-2',
    title: 'Kinetic UGC Ads & Motion Video System',
    category: 'UGC Ads',
    shortDesc: 'Viral short-form video creative suite with dynamic motion graphics, subtitles, and hook angles.',
    fullDesc: 'Crafted 15 high-converting UGC advertisement concepts for DTC ecommerce brands, incorporating animated text overlays, product callouts, and direct-response scripts.',
    tags: ['UGC Creative', 'Motion Graphics', 'Ad Scripting', 'Reels'],
    metrics: '3.8x Click-Through Improvement',
    imageBg: 'from-cyan-950/80 via-blue-900/40 to-neutral-950',
    featured: true
  },
  {
    id: 'proj-3',
    title: 'Nexus Digital Commerce & Landing Platform',
    category: 'Websites',
    shortDesc: 'Dark luxury digital storefront with instant loading speed and custom product visualizer.',
    fullDesc: 'Built an interactive, sleek landing experience for a next-gen digital brand featuring glassmorphism elements, micro-interactions, and frictionless checkout paths.',
    tags: ['React', 'Tailwind CSS', 'UI/UX Design', 'Conversion Optimization'],
    metrics: '< 0.8s Load Speed',
    imageBg: 'from-violet-950/80 via-purple-900/40 to-neutral-950',
    featured: true
  },
  {
    id: 'proj-4',
    title: 'High-CTR YouTube Thumbnail Design Suite',
    category: 'Thumbnails',
    shortDesc: 'Batch of high-contrast, attention-grabbing thumbnails engineered for top tech & creator channels.',
    fullDesc: 'Developed a custom visual branding framework emphasizing facial expressions, bold typography, glowing contours, and optimal color balance for YouTube feeds.',
    tags: ['Visual Design', 'Click-Through Strategy', 'Brand Assets'],
    metrics: '+42% Organic CTR',
    imageBg: 'from-amber-950/80 via-orange-900/40 to-neutral-950',
    featured: false
  },
  {
    id: 'proj-5',
    title: 'Velocity Web App & Creator Dashboard',
    category: 'Apps',
    shortDesc: 'Lightweight web application for creators to manage content workflows and digital assets.',
    fullDesc: 'A unified single-page web app with interactive Kanban boards, automated status updates, and exportable project briefs.',
    tags: ['Web App', 'TypeScript', 'Responsive UI', 'Motion Graphics'],
    metrics: 'Seamless Responsive UI',
    imageBg: 'from-emerald-950/80 via-cyan-900/40 to-neutral-950',
    featured: false
  },
  {
    id: 'proj-6',
    title: 'Creator OS — All-In-One Digital Product System',
    category: 'Digital Products',
    shortDesc: 'Comprehensive digital toolkit, templates, and script framework for online entrepreneurs.',
    fullDesc: 'Packaged digital resource ecosystem containing AI prompt libraries, motion graphic asset packs, and step-by-step digital business blueprints.',
    tags: ['Digital Product', 'Templates', 'AI Blueprints'],
    metrics: '100% Scalable Digital Asset',
    imageBg: 'from-blue-950/80 via-indigo-900/40 to-neutral-950',
    featured: false
  },
  {
    id: 'proj-7',
    title: 'Luxe Brands E-Commerce Storefront',
    category: 'E-commerce',
    shortDesc: 'Custom e-commerce store layout optimized for visual storytelling and product drops.',
    fullDesc: 'Designed a high-end product presentation layout with interactive product zoom, motion overlays, and automated lead capture.',
    tags: ['E-commerce', 'UI/UX', 'Product Showcase'],
    metrics: 'High Conversion Design',
    imageBg: 'from-pink-950/80 via-rose-900/40 to-neutral-950',
    featured: false
  },
  {
    id: 'proj-8',
    title: 'Cyber Kinetic Motion Brand Package',
    category: 'Motion Graphics',
    shortDesc: 'Custom motion intro sequences, lower-thirds, and kinetic typography for digital video shows.',
    fullDesc: 'A complete motion design kit built to elevate brand videos with crisp audio-reactive typography and smooth transitions.',
    tags: ['Motion Graphics', 'Video Editing', 'Reels'],
    metrics: 'Dynamic Visual Polish',
    imageBg: 'from-purple-950/80 via-violet-900/40 to-neutral-950',
    featured: false
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Understand',
    summary: 'We understand your idea, business, goals, and audience.',
    details: [
      'Deep dive into your target market and unique value proposition.',
      'Clarify core technical & design requirements.',
      'Identify key performance indicators and revenue hooks.'
    ]
  },
  {
    step: '02',
    title: 'Plan',
    summary: 'We create the right strategy and direction for the project.',
    details: [
      'Map out the user journey and conversion architecture.',
      'Select optimal tech stack (Web, AI, UGC, Design, Motion).',
      'Establish visual moodboards, wireframes, and project milestones.'
    ]
  },
  {
    step: '03',
    title: 'Build',
    summary: 'We design, develop, and create the final digital experience.',
    details: [
      'Craft high-fidelity UI/UX with smooth motion physics.',
      'Implement AI agents, custom backend routes, and fast frontends.',
      'Produce scroll-stopping UGC creatives and visual assets.'
    ]
  },
  {
    step: '04',
    title: 'Launch',
    summary: 'We refine everything and help you move forward.',
    details: [
      'Conduct rigorous performance, security, and responsive testing.',
      'Deploy to Cloud infrastructure with zero downtime.',
      'Provide full handoff, usage guide, and future growth guidance.'
    ]
  }
];

export const DIGITAL_PRODUCTS_DATA: DigitalProduct[] = [
  {
    id: 'prod-1',
    title: 'AI Automation & Prompt Master Pack',
    description: 'Curated library of high-performing AI system prompts, customer support bot flows, and workflow blueprints.',
    pricePlaceholder: '$29 / Available Now',
    badge: 'AI Toolkit',
    features: ['50+ Verified Prompts', 'Bot Architecture Diagram', 'Express API Snippets'],
    coverGradient: 'from-cyan-900/60 to-emerald-900/60',
    iconName: 'Bot'
  },
  {
    id: 'prod-2',
    title: 'UGC Motion Ad Script & Hook Vault',
    description: '100+ proven video script hooks, call-to-action frameworks, and kinetic text animation presets for Reels & TikTok.',
    pricePlaceholder: '$39 / Available Now',
    badge: 'Video Creator',
    features: ['100+ Viral Hooks', 'Ad Scripting Templates', 'Motion Graphic Overlay Kit'],
    coverGradient: 'from-purple-900/60 to-indigo-900/60',
    iconName: 'Video'
  },
  {
    id: 'prod-3',
    title: 'Dark Luxury Web UI Design System',
    description: 'Modern Tailwind CSS + React component starter with glassmorphic cards, glow effects, and micro-interactions.',
    pricePlaceholder: '$49 / Available Now',
    badge: 'UI Kit',
    features: ['30+ React Components', 'Tailwind Config', 'Framer Motion Presets'],
    coverGradient: 'from-emerald-900/60 to-teal-900/60',
    iconName: 'Layout'
  }
];

export const DIGITAL_BUSINESS_DATA: BusinessVenture[] = [
  {
    id: 'biz-1',
    title: 'E-commerce Brands',
    description: 'Direct-to-consumer digital storefronts and merchandise platforms optimized for conversion.',
    badge: 'Active Venture',
    iconName: 'ShoppingBag',
    visualBg: 'from-emerald-950/70 to-neutral-900'
  },
  {
    id: 'biz-2',
    title: 'Digital Products',
    description: 'Proprietary digital tools, UI design kits, and automation workbooks built for global creators.',
    badge: 'Self-Funded',
    iconName: 'Box',
    visualBg: 'from-cyan-950/70 to-neutral-900'
  },
  {
    id: 'biz-3',
    title: 'Online Brands & Content',
    description: 'Niche media channels, educational content hubs, and creative tech communities.',
    badge: 'Growth Engine',
    iconName: 'Globe',
    visualBg: 'from-violet-950/70 to-neutral-900'
  },
  {
    id: 'biz-4',
    title: 'New Digital Ideas',
    description: 'Rapid prototyping of micro-apps, experimental web tools, and viral utility experiences.',
    badge: 'R&D Studio',
    iconName: 'Sparkles',
    visualBg: 'from-amber-950/70 to-neutral-900'
  },
  {
    id: 'biz-5',
    title: 'Technology Projects',
    description: 'Custom AI agent experiments, cloud systems, and automated data pipelines.',
    badge: 'AI Innovation',
    iconName: 'Cpu',
    visualBg: 'from-blue-950/70 to-neutral-900'
  }
];

export const WHY_US_CARDS: FeatureCard[] = [
  {
    title: 'Multiple Digital Capabilities',
    description: 'Websites, AI, UGC ads, thumbnails, apps, and video editing all handled seamlessly under one roof without fragmentation.',
    iconName: 'Layers'
  },
  {
    title: 'Creative + Technical Thinking',
    description: 'We bridge high-level artistic design with deep engineering rigor so your project looks stunning and performs flawlessly.',
    iconName: 'Brain'
  },
  {
    title: 'Fast & Modern Execution',
    description: 'Built with cut-throat modern tech stacks, rapid feedback cycles, and clear deadlines to get your idea live without delay.',
    iconName: 'Zap'
  },
  {
    title: 'Business-Minded Approach',
    description: 'We don’t just focus on how something looks. We think about how it works, who it is for, and how it can help your business grow.',
    iconName: 'TrendingUp'
  }
];
