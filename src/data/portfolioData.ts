import { Project, SkillNode, TimelineItem, Award, Testimonial, Certification, Service, TechStackItem, Achievement, EducationItem, BlogPost, FAQItem } from '../types';

export const PERSONAL_INFO = {
  name: "Abhay Kushwaha",
  title: "Full Stack Developer | UI Designer | AI Creator | Content Creator",
  tagline: "Crafting immersive 3D WebGL experiences, intelligent AI applications, and high-performance digital platforms.",
  location: "San Francisco, CA / Remote",
  status: "Available for Projects & Engineering Roles",
  email: "abhay.kushwaha.dev@gmail.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  instagram: "https://instagram.com",
  youtube: "https://youtube.com",
  twitter: "https://x.com",
  summary: "Full Stack Developer, UI Designer, AI Creator, and Content Creator specializing in 3D WebGL architectures, custom procedural shaders, high-performance React applications, and generative AI interfaces."
};

export const PROJECTS: Project[] = [
  {
    id: "aura-webgl",
    title: "AURA 3D Design Engine",
    subtitle: "Awwwards Site of the Year Nominee",
    category: "3D WebGL",
    description: "An ultra-responsive 60fps WebGL viewport and procedural lighting framework built with custom GLSL ray-marching shaders.",
    longDescription: "AURA represents a breakthrough in browser-based WebGL rendering. Engineered with zero frame drops, real-time procedural reflections, and a glassmorphic depth buffer, AURA allows design teams to visualize 3D assets directly in web browsers with desktop-class graphics performance.",
    tags: ["Three.js", "React 19", "GLSL Shaders", "TypeScript", "Tailwind CSS"],
    metrics: [
      { label: "Performance", value: "60 FPS" },
      { label: "Render Overhead", value: "< 2.4ms" },
      { label: "Global Reach", value: "1.4M+ Hits" }
    ],
    featured: true,
    color: "#00E5FF",
    secondaryColor: "#7C3AED",
    liveUrl: "https://example.com/aura",
    githubUrl: "https://github.com/example/aura",
    meshType: "knot",
    highlights: [
      "Custom physically based rendering (PBR) shader pipeline",
      "Adaptive WebGL quality scale based on device GPU frame rate",
      "Seamless glass refraction with dynamic chromatic aberration",
      "Integrated audio-reactive spectrum analysis"
    ],
    images: [
      "3D_CANVAS",
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80"
    ],
    caseStudy: {
      problem: "Traditional browser-based 3D modelers suffer from severe frame drops, sluggish material calculations, and lack of realistic optical reflections on consumer GPUs.",
      solution: "Engineered a low-overhead custom WebGL shader pipeline with procedural PBR materials, adaptive geometry LOD, and ray-marched optical refraction.",
      architecture: "React 19 concurrent component tree backed by Three.js WebGLRenderer, custom GLSL shader fragments, and WebWorker mesh parsing."
    }
  },
  {
    id: "spacex-hud",
    title: "Orbital Launch Telemetry HUD",
    subtitle: "Aerospace Spatial Visualization",
    category: "Aerospace UI",
    description: "Futuristic real-time telemetry matrix displaying spacecraft orbital vector trajectories, fuel pressures, and sensor array telemetry in 3D space.",
    longDescription: "Inspired by SpaceX dragon mission displays and modern flight decks, this web application renders live satellite telemetry data in an interactive 3D globe and orbital path canvas with instant anomaly alerts and sub-millisecond data updates.",
    tags: ["Three.js", "WebSockets", "React 19", "GSAP", "TypeScript"],
    metrics: [
      { label: "Latency", value: "< 12ms" },
      { label: "Data Rate", value: "10K msg/s" },
      { label: "Precision", value: "99.99%" }
    ],
    featured: true,
    color: "#00FFB3",
    secondaryColor: "#00C6FF",
    liveUrl: "https://example.com/spacex-hud",
    githubUrl: "https://github.com/example/spacex-hud",
    meshType: "torus",
    highlights: [
      "Real-time orbital mechanics vector calculation",
      "Interactive multi-angle camera system with smooth orbital dampening",
      "High-contrast sunlight readable HUD overlay",
      "Zero-dependency custom Canvas 2D telemetry radar background"
    ],
    images: [
      "3D_CANVAS",
      "https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&w=1200&q=80"
    ],
    caseStudy: {
      problem: "Aerospace mission operators require real-time tracking of complex 3D orbital paths without UI clutter or display latency.",
      solution: "Designed a high-contrast HUD overlay integrated with a 60fps WebGL orbital path canvas and sub-12ms WebSocket streams.",
      architecture: "React 19 frontend state store synchronized with binary WebSocket buffers, rendering live orbital splines via WebGL InstancedMesh."
    }
  },
  {
    id: "cyberpulse-ai",
    title: "CyberPulse Spatial AI",
    subtitle: "Generative AI Command Center",
    category: "AI & Spatial",
    description: "A spatial intelligence workspace connecting Gemini models to interactive 3D nodes, multi-modal audio inputs, and live code generation.",
    longDescription: "CyberPulse transforms linear prompt interfaces into a living 3D node canvas. Users can manipulate prompt trees in 3D spatial environments, preview generated 3D assets in real-time, and execute voice commands with zero UI friction.",
    tags: ["Gemini API", "React 19", "Three.js", "Express", "Node.js"],
    metrics: [
      { label: "Reasoning", value: "Gemini 2.5" },
      { label: "Node Speed", value: "450ms" },
      { label: "Satisfaction", value: "98.4%" }
    ],
    featured: true,
    color: "#7C3AED",
    secondaryColor: "#00E5FF",
    liveUrl: "https://example.com/cyberpulse",
    githubUrl: "https://github.com/example/cyberpulse",
    meshType: "icosahedron",
    highlights: [
      "3D node tree visualization for hierarchical AI agent reasoning",
      "Streaming server-sent events (SSE) for fluid response typing",
      "Built-in Web Audio speech synthesis and visual audio waveform",
      "Glassmorphic prompt canvas with ambient light reactions"
    ],
    images: [
      "3D_CANVAS",
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80"
    ],
    caseStudy: {
      problem: "Linear text chat interfaces limit multi-agent reasoning, context visibility, and spatial asset manipulation.",
      solution: "Created a 3D graph node environment mapping prompt hierarchies in spatial coordinate systems with Gemini API streaming.",
      architecture: "Express + Node.js proxy server communicating with Google GenAI SDK, streaming server-sent events to a React + Three.js force graph."
    }
  },
  {
    id: "neuralcanvas-webgpu",
    title: "NeuralCanvas WebGPU Engine",
    subtitle: "High-Performance Compute Shader Suite",
    category: "Full-Stack",
    description: "A browser-based WebGPU and WebGL shader creation workbench with 120fps fluid dynamics and GPU particle simulations.",
    longDescription: "NeuralCanvas unlocks browser compute capabilities using WebGPU pipelines. Simulates up to 1,000,000 interactive particles in real time, with interactive bloom filters and customizable post-processing nodes.",
    tags: ["WebGPU", "WGSL / GLSL", "TypeScript", "Vite", "Tailwind"],
    metrics: [
      { label: "Particle Capacity", value: "1.0M" },
      { label: "Target FPS", value: "120 FPS" },
      { label: "GPU Load", value: "14%" }
    ],
    featured: true,
    color: "#4F46E5",
    secondaryColor: "#00FFB3",
    liveUrl: "https://example.com/neuralcanvas",
    githubUrl: "https://github.com/example/neuralcanvas",
    meshType: "sphere",
    highlights: [
      "Real-time WGSL / GLSL code editor with live re-compilation",
      "Physics-based particle attraction and gravity well simulations",
      "Exportable high-definition canvas captures and video renders",
      "Modular node-based post-processing effects tree"
    ],
    images: [
      "3D_CANVAS",
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80"
    ],
    caseStudy: {
      problem: "Web developers lack browser native compute shader tools for fluid particle physics without native native desktop tools.",
      solution: "Built a WebGPU compute shader workbench supporting live WGSL editing, 1,000,000 particle buffers, and instant canvas recording.",
      architecture: "WebGPU GPUDevice compute pipelines with ping-pong framebuffers, integrated with a lightweight Monaco/CodeMirror shader editor."
    }
  }
];

export const SKILL_NODES: SkillNode[] = [
  { id: "s1", name: "Three.js & WebGL", category: "Frontend & 3D", proficiency: 98, iconName: "Box", color: "#00E5FF", description: "Mastery of custom WebGL scenes, procedural geometry, light passes, and shader materials." },
  { id: "s2", name: "React 19 & Next Architecture", category: "Frontend & 3D", proficiency: 96, iconName: "Code2", color: "#00C6FF", description: "Expert in concurrent rendering, custom hooks, state synchronization, and micro-frontend design." },
  { id: "s3", name: "GLSL & WebGPU Shaders", category: "AI & Shaders", proficiency: 92, iconName: "Cpu", color: "#7C3AED", description: "Authoring custom fragment & vertex shaders, ray marching, and compute pass shaders." },
  { id: "s4", name: "TypeScript Architecture", category: "Frontend & 3D", proficiency: 97, iconName: "FileCode", color: "#4F46E5", description: "Strict typing, robust generic patterns, AST utilities, and maintainable enterprise codebases." },
  { id: "s5", name: "GSAP & Motion Micro-Interactions", category: "Frontend & 3D", proficiency: 95, iconName: "Sparkles", color: "#00FFB3", description: "Choreographed timeline sequences, scroll-driven triggers, and fluid UI micro-physics." },
  { id: "s6", name: "Tailwind CSS & Glassmorphism", category: "Design & Architecture", proficiency: 99, iconName: "Layers", color: "#00E5FF", description: "Crafting sunlight-readable, ultra-clean high-contrast layouts with glass materials and crisp depth." },
  { id: "s7", name: "Gemini AI & Multimodal SDKs", category: "AI & Shaders", proficiency: 94, iconName: "Bot", color: "#7C3AED", description: "Integrating Google GenAI, streaming responses, function calling, and spatial AI workflows." },
  { id: "s8", name: "Node.js & Express Systems", category: "Backend & Cloud", proficiency: 90, iconName: "Server", color: "#4F46E5", description: "High-throughput API endpoints, WebSockets, rate limiting, and server-side rendering pipelines." },
  { id: "s9", name: "Aerospace Telemetry UI", category: "Design & Architecture", proficiency: 91, iconName: "Activity", color: "#00FFB3", description: "Mission-critical dashboard design with high-density readable metrics and sub-frame latency." },
  { id: "s10", name: "Performance & GPU Profiling", category: "Backend & Cloud", proficiency: 95, iconName: "Zap", color: "#00C6FF", description: "Chrome DevTools Memory/GPU audits, geometry drawer optimization, and draw call batching." }
];

export const TIMELINE: TimelineItem[] = [
  {
    id: "t1",
    year: "2024 - PRESENT",
    role: "Principal 3D Web Architect",
    company: "Vance Cybernetics Lab",
    location: "San Francisco, CA",
    type: "Full-time / Advisory",
    description: "Leading the architectural design and implementation of flagship WebGL applications, custom shader frameworks, and generative AI interfaces for high-growth tech companies.",
    achievements: [
      "Engineered the AURA WebGL framework reducing render overhead by 40%",
      "Architected spatial AI interface used by over 250,000 monthly active users",
      "Mentored engineering teams on WebGL performance profiling and React 19 best practices"
    ],
    techStack: ["Three.js", "React 19", "GLSL", "TypeScript", "Gemini AI"],
    badge: "CURRENT ROLE"
  },
  {
    id: "t2",
    year: "2022 - 2024",
    role: "Senior Staff Creative Engineer",
    company: "Apex Spatial Systems",
    location: "Palo Alto, CA",
    type: "Full-time",
    description: "Directed frontend architecture for real-time 3D telemetry and interactive product showcase experiences.",
    achievements: [
      "Built award-winning interactive 3D configurator featured on TechCrunch & Awwwards",
      "Achieved sub-16ms render times across mobile and desktop viewports",
      "Integrated real-time WebSocket telemetry pipelines with 3D canvas objects"
    ],
    techStack: ["React", "Three.js", "GSAP", "WebSockets", "Tailwind CSS"],
    badge: "AWARD WINNER"
  },
  {
    id: "t3",
    year: "2020 - 2022",
    role: "Lead Interactive Developer",
    company: "Hyperion Digital Studio",
    location: "Los Angeles, CA",
    type: "Full-time",
    description: "Created immersive web experiences for global enterprise clients including Tesla, SpaceX partners, and Apple ecosystem vendors.",
    achievements: [
      "Delivered 12+ award-winning marketing sites with 99.9% uptime",
      "Designed reusable WebGL motion libraries adopted company-wide"
    ],
    techStack: ["Three.js", "TypeScript", "WebGL", "Framer Motion", "Node.js"],
    badge: "AGENCY LEAD"
  },
  {
    id: "t4",
    year: "2018 - 2020",
    role: "Full-Stack Web Engineer",
    company: "Quantum Software Works",
    location: "Seattle, WA",
    type: "Full-time",
    description: "Developed high-scale React web platforms, Node.js microservices, and interactive canvas visualizations.",
    achievements: [
      "Migrated legacy codebase to TypeScript, reducing bug reports by 35%",
      "Implemented automated CI/CD deployment pipelines"
    ],
    techStack: ["React", "TypeScript", "Express", "MongoDB", "Canvas API"],
    badge: "FOUNDATION"
  }
];

export const AWARDS: Award[] = [
  {
    id: "a1",
    title: "Site of the Day & Developer Award",
    organization: "Awwwards",
    year: "2025",
    category: "3D & WebGL Excellence",
    icon: "Trophy",
    description: "Awarded for groundbreaking 60fps WebGL rendering and sunlight-readable glassmorphic interface design."
  },
  {
    id: "a2",
    title: "FWA of the Day",
    organization: "Favourite Website Awards",
    year: "2024",
    category: "Creative Technology",
    icon: "Award",
    description: "Recognized for spatial telemetry visualization and ultra-smooth micro-interactions."
  },
  {
    id: "a3",
    title: "Special Design Honor",
    organization: "CSS Design Awards",
    year: "2024",
    category: "UI / UX & Innovation",
    icon: "Star",
    description: "Scored 9.2/10 in visual design, usability, and technical execution."
  },
  {
    id: "a4",
    title: "SpaceX Tech Fellow Grant",
    organization: "Aerospace Innovation Forum",
    year: "2023",
    category: "Telemetry HUD Engineering",
    icon: "Zap",
    description: "Selected for exceptional web-based orbital telemetry interface craftsmanship."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "m1",
    name: "Elena Rostova",
    role: "VP of Product & Engineering",
    company: "Apex Spatial Corp",
    quote: "Abhay is in a tier of his own. He took our complex 3D rendering pipeline and turned it into a breathtaking, silky-smooth browser experience that blew our board away.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250"
  },
  {
    id: "m2",
    name: "Marcus Thorne",
    role: "Chief Creative Officer",
    company: "Hyperion Interactive",
    quote: "Working with Abhay felt like glimpsing the future of the web. His attention to sunlight contrast, micro-physics, and shader optics is unparalleled.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250"
  },
  {
    id: "m3",
    name: "Dr. Sarah Chen",
    role: "Director of Aerospace Systems",
    company: "Orbital Mechanics Lab",
    quote: "The orbital telemetry HUD Abhay engineered for our satellite tracking suite is fast, crystal clear under bright light, and shockingly responsive.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250"
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "c1",
    title: "AWS Certified Solutions Architect – Professional",
    issuer: "Amazon Web Services",
    issueDate: "2024",
    credentialId: "AWS-PSA-908231",
    verifyUrl: "https://aws.amazon.com/verification",
    badgeColor: "#FF9900",
    iconName: "ShieldCheck",
    skills: ["Cloud Architecture", "Distributed Systems", "ECS/EKS", "Security & IAM"],
    description: "Highest level cloud architecture certification validating enterprise-grade infrastructure design, high availability, and multi-region disaster recovery."
  },
  {
    id: "c2",
    title: "Google Cloud Professional Cloud Architect & AI Engineer",
    issuer: "Google Cloud Platform",
    issueDate: "2024",
    credentialId: "GCP-PCA-882190",
    verifyUrl: "https://cloud.google.com/certification",
    badgeColor: "#4285F4",
    iconName: "Award",
    skills: ["Gemini AI Models", "Cloud Run", "Vertex AI", "BigQuery"],
    description: "Certified expertise in deploying high-scale AI logic, custom Gemini model pipelines, and cloud native microservices on Google Cloud Infrastructure."
  },
  {
    id: "c3",
    title: "Three.js & WebGL Masterclass Specialist",
    issuer: "Three.js Journey / Bruno Simon",
    issueDate: "2023",
    credentialId: "THREEJS-MSTR-7721",
    verifyUrl: "https://threejs-journey.com",
    badgeColor: "#00E5FF",
    iconName: "Box",
    skills: ["Custom Shaders", "Physics Engines", "Post-Processing", "GLTF Pipeline"],
    description: "Advanced certification in real-time 3D graphics, procedural shader programming in GLSL, spatial lighting math, and GPU memory optimization."
  },
  {
    id: "c4",
    title: "NVIDIA Deep Learning Institute – CUDA & GPU Acceleration",
    issuer: "NVIDIA DLI",
    issueDate: "2023",
    credentialId: "NV-DLI-994120",
    verifyUrl: "https://nvidia.com/dli",
    badgeColor: "#76B900",
    iconName: "Cpu",
    skills: ["CUDA Programming", "Parallel Compute", "WebGPU", "Matrix Math"],
    description: "Validation in GPU-accelerated parallel computing, compute shader design, and real-time matrix transformations for graphics and spatial AI."
  }
];

export const SERVICES: Service[] = [
  {
    id: "s1",
    title: "3D WebGL & Custom Shader Development",
    tagline: "High-performance browser graphics that captivate users",
    category: "Graphics & Interactive",
    deliverables: [
      "Custom Three.js & WebGL Scene Architecture",
      "Tailored GLSL / WGSL Ray-marching Shaders",
      "60 FPS GPU Performance Optimization Pass",
      "Cross-device Touch & Mouse Interactions"
    ],
    turnaround: "2 – 4 Weeks",
    priceRange: "Flexible Contract",
    badge: "MOST POPULAR",
    color: "#00E5FF",
    meshType: "knot"
  },
  {
    id: "s2",
    title: "Generative AI & Spatial Systems",
    tagline: "Connecting Gemini models to dynamic 3D web interfaces",
    category: "AI Engineering",
    deliverables: [
      "Gemini Multimodal API & Live Streaming Routes",
      "3D Spatial Prompting Node Architectures",
      "Voice & Audio Waveform WebGL Visualizers",
      "Server-side Secure API Proxy Infrastructure"
    ],
    turnaround: "3 – 5 Weeks",
    priceRange: "Enterprise Retainer",
    badge: "CUTTING EDGE",
    color: "#7C3AED",
    meshType: "icosahedron"
  },
  {
    id: "s3",
    title: "Aerospace & High-Density Telemetry HUDs",
    tagline: "Mission-critical visual dashboards with sub-frame speed",
    category: "Enterprise Software",
    deliverables: [
      "Sub-12ms Latency WebSocket Streaming Engines",
      "High-contrast Sunlight Readable Design System",
      "Custom Canvas 2D / 3D Telemetry Radar Overlays",
      "Real-time Anomaly Detection Visual Alerts"
    ],
    turnaround: "4 – 6 Weeks",
    priceRange: "Custom HUD Spec",
    badge: "HIGH PRECISION",
    color: "#00FFB3",
    meshType: "torus"
  },
  {
    id: "s4",
    title: "Full-Stack Web Architecture & Design Systems",
    tagline: "Scalable React 19 microservices engineered for growth",
    category: "Full-Stack Development",
    deliverables: [
      "React 19 & TypeScript Production Codebase",
      "Tailwind Glassmorphic & Luxury Design System",
      "Express Node Server / SSR API Proxy Layer",
      "End-to-End Automated CI/CD & Cloud Deployment"
    ],
    turnaround: "2 – 3 Weeks",
    priceRange: "Project Sprint",
    badge: "FOUNDATION",
    color: "#4F46E5",
    meshType: "cube"
  }
];

export const TECH_STACK: TechStackItem[] = [
  { id: "t1", name: "TypeScript", category: "Languages", experienceYears: 7, proficiency: 98, level: "Expert", iconName: "FileCode", color: "#3178C6", description: "Strict static typing, generic utility patterns, and enterprise architecture.", featured: true },
  { id: "t2", name: "JavaScript / ES2026", category: "Languages", experienceYears: 8, proficiency: 99, level: "Expert", iconName: "Code", color: "#F7DF1E", description: "Async iterators, Proxies, Memory management, and V8 engine tuning.", featured: true },
  { id: "t3", name: "GLSL / WGSL Shaders", category: "AI & Shaders", experienceYears: 5, proficiency: 92, level: "Advanced", iconName: "Cpu", color: "#7C3AED", description: "Fragment shader ray marching, noise algorithms, and compute passes.", featured: true },
  { id: "t4", name: "Three.js / WebGL", category: "Frontend & 3D", experienceYears: 6, proficiency: 98, level: "Expert", iconName: "Box", color: "#00E5FF", description: "3D scene graphs, custom materials, lighting passes, and shadow maps.", featured: true },
  { id: "t5", name: "React 19 / Next.js", category: "Frontend & 3D", experienceYears: 7, proficiency: 97, level: "Expert", iconName: "Layers", color: "#61DAFB", description: "Concurrent features, custom hooks, virtual DOM, and micro-frontend layouts.", featured: true },
  { id: "t6", name: "Tailwind CSS v4", category: "Frontend & 3D", experienceYears: 5, proficiency: 99, level: "Expert", iconName: "Sparkles", color: "#38BDF8", description: "Sunlight-readable glassmorphism, responsive grids, and design tokens.", featured: true },
  { id: "t7", name: "Gemini AI SDK", category: "AI & Shaders", experienceYears: 3, proficiency: 95, level: "Expert", iconName: "Bot", color: "#A855F7", description: "Multimodal prompting, structured output JSON, and Live API integration.", featured: true },
  { id: "t8", name: "Node.js & Express", category: "Backend & Cloud", experienceYears: 7, proficiency: 92, level: "Expert", iconName: "Server", color: "#5FA04E", description: "RESTful API proxy routes, WebSocket streaming, and middleware layers.", featured: true },
  { id: "t9", name: "Docker & Cloud Run", category: "DevOps & Tools", experienceYears: 5, proficiency: 90, level: "Advanced", iconName: "Cloud", color: "#2496ED", description: "Containerized builds, multi-stage Dockerfiles, and scale-to-zero deploys.", featured: false },
  { id: "t10", name: "GSAP & Framer Motion", category: "Frontend & 3D", experienceYears: 6, proficiency: 96, level: "Expert", iconName: "Zap", color: "#00FFB3", description: "Choreographed timeline sequences, physics spring damping, and scroll triggers.", featured: false },
  { id: "t11", name: "Git & GitHub Actions", category: "DevOps & Tools", experienceYears: 8, proficiency: 96, level: "Expert", iconName: "GitBranch", color: "#F05032", description: "Trunk-based development, automated linting, and deployment pipelines.", featured: false },
  { id: "t12", name: "WebSockets & WebRTC", category: "Backend & Cloud", experienceYears: 5, proficiency: 91, level: "Advanced", iconName: "Activity", color: "#EC4899", description: "Real-time bi-directional telemetry streaming and low-latency audio sync.", featured: false }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "ac1",
    metric: "Global Page Views",
    metricValue: 1400000,
    metricSuffix: "+ Hits",
    title: "1.4M+ Hits across Shipped 3D WebGL Experiences",
    organization: "Global Web Analytics",
    period: "2023 - 2026",
    description: "Engaged over 1.4 million unique visitors worldwide across award-winning 3D web applications with zero crashes.",
    iconName: "Globe",
    color: "#00E5FF",
    highlights: ["Average session duration > 3m 45s", "Zero GPU crash index on mobile devices", "Featured on top tech publications"]
  },
  {
    id: "ac2",
    metric: "Target Render Speed",
    metricValue: 60,
    metricSuffix: " FPS",
    title: "Consistent 60 FPS WebGL Rendering Benchmark",
    organization: "Chrome DevTools GPU Audits",
    period: "2024 - 2026",
    description: "Maintained a strict sub-16.6ms frame limit across complex WebGL scenes with procedural GLSL shaders.",
    iconName: "Zap",
    color: "#00FFB3",
    highlights: ["Adaptive quality scaling for mobile GPUs", "Reduced draw calls by 65% via batching", "Memory leak free architecture"]
  },
  {
    id: "ac3",
    metric: "Industry Design Awards",
    metricValue: 12,
    metricSuffix: " Honors",
    title: "12 Top Creative Tech & Design Recognitions",
    organization: "Awwwards, FWA & CSSDA",
    period: "2022 - 2026",
    description: "Recognized internationally for pioneering luxury glassmorphic visual aesthetics and interactive spatial web applications.",
    iconName: "Trophy",
    color: "#FFB800",
    highlights: ["Site of the Day Winner", "FWA of the Day Winner", "Developer Choice Special Distinction"]
  },
  {
    id: "ac4",
    metric: "Telemetry Latency",
    metricValue: 12,
    metricSuffix: " ms",
    title: "Sub-12ms Ultra-Low Latency Telemetry Matrix",
    organization: "Aerospace Flight Deck Suite",
    period: "2023 - 2025",
    description: "Architected real-time WebSocket binary streaming displaying spacecraft vector mechanics live in 3D canvas space.",
    iconName: "Activity",
    color: "#7C3AED",
    highlights: ["Processed 10,000 telemetry messages/sec", "Zero frame drop rate during spike events", "Sunlight-readable contrast optimization"]
  }
];

export const EDUCATION: EducationItem[] = [
  {
    id: "e1",
    degree: "Bachelor of Science in Computer Science & Spatial Computing",
    field: "Computer Graphics, WebGL Mathematics & Artificial Intelligence",
    institution: "University of California, Berkeley",
    location: "Berkeley, CA",
    period: "2014 – 2018",
    gpa: "3.92 / 4.0",
    honors: "Summa Cum Laude & Dean's Honor List",
    keyCoursework: [
      "CS184: Computer Graphics & Imaging",
      "CS188: Artificial Intelligence & Neural Networks",
      "CS162: Operating Systems & GPU Architectures",
      "MATH110: Linear Algebra & Spatial Vector Calculus"
    ],
    thesis: "Real-time Ray Marching Shaders for Mobile Web Browsers using WebGL Hardware Extensions",
    iconName: "GraduationCap"
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: "b1",
    title: "Mastering Ray Marching Shaders in WebGL & React 19",
    summary: "A deep dive into writing custom GLSL distance estimation functions and glass refractive materials for 60fps web applications.",
    content: "Ray marching allows us to render complex mathematical shapes—like volumetric clouds, fractal landscapes, and translucent glass primitives—without heavy polygon counts. In this guide, we explore signed distance fields (SDFs) and how to bind them seamlessly inside React 19 component trees...",
    category: "3D WebGL",
    date: "July 2025",
    readTime: "8 min read",
    likes: 428,
    tags: ["WebGL", "GLSL", "React 19", "Three.js"],
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600",
    author: "Abhay Kushwaha",
    meshType: "knot"
  },
  {
    id: "b2",
    title: "Connecting Gemini 2.5 API to Interactive 3D Spatial Nodes",
    summary: "How to transform linear chat responses into living 3D spatial node graphs using WebSockets and server-side API proxy routes.",
    content: "Static chat interfaces are yielding to spatial computing canvas layouts. By combining Google's latest Gemini 2.5 API with Three.js node trees, users can navigate prompt ideas in 3D space with fluid physics and real-time audio synthesis...",
    category: "AI & Shaders",
    date: "June 2025",
    readTime: "6 min read",
    likes: 312,
    tags: ["Gemini API", "Spatial AI", "Three.js", "Node.js"],
    coverImage: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&q=80&w=600",
    author: "Abhay Kushwaha",
    meshType: "icosahedron"
  },
  {
    id: "b3",
    title: "Building Aerospace Telemetry HUDs with Sub-12ms Speed",
    summary: "Engineering mission-critical WebGL telemetry overlays for real-time spacecraft vector coordinates and sensor arrays.",
    content: "When rendering live launch telemetry, every millisecond counts. We discuss zero-allocation buffer geometry patterns, custom 2D Canvas radar backing buffers, and sunlight-readable glassmorphic contrast ratios...",
    category: "Performance",
    date: "May 2025",
    readTime: "10 min read",
    likes: 560,
    tags: ["Telemetry", "WebSockets", "Aerospace UI", "Optimization"],
    coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600",
    author: "Abhay Kushwaha",
    meshType: "torus"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "f1",
    question: "What types of project engagements are you available for?",
    answer: "I specialize in high-impact 3D WebGL web applications, custom shader architectures, spatial AI systems, and enterprise design system sprints. I am available for direct project contracts, advisory roles, and selective staff engineering roles.",
    category: "General",
    iconName: "HelpCircle"
  },
  {
    id: "f2",
    question: "Do your 3D WebGL applications run smoothly on mobile devices?",
    answer: "Yes, absolutely! Every 3D canvas experience I build incorporates an adaptive performance engine that measures mobile GPU frame rates and dynamically scales pixel ratio, shadow map quality, and geometry resolution to maintain a steady 60 FPS.",
    category: "Projects & 3D",
    iconName: "Smartphone"
  },
  {
    id: "f3",
    question: "How do you securely handle API keys (like Gemini or OpenAI)?",
    answer: "Security is non-negotiable. I enforce a strict full-stack architecture where all API keys remain hidden in server-side environment variables (`/api/*` proxy routes), preventing exposure to browser developer tools.",
    category: "Tech Stack",
    iconName: "ShieldCheck"
  },
  {
    id: "f4",
    question: "What is your typical turnaround time for a custom 3D web build?",
    answer: "Standard project timelines range from 2 to 5 weeks depending on scope, shader complexity, and backend AI integration requirements. I provide clear weekly milestone deliverables and live preview links.",
    category: "Pricing & Availability",
    iconName: "Clock"
  },
  {
    id: "f5",
    question: "Can you collaborate with existing engineering and design teams?",
    answer: "Yes! I frequently partner with agency creative directors, startup founders, and enterprise engineering leads as a specialist consultant, integrating seamlessly into existing GitHub repos and Slack workspaces.",
    category: "General",
    iconName: "Users"
  }
];
