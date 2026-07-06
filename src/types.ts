export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: '3D WebGL' | 'AI & Spatial' | 'Aerospace UI' | 'Full-Stack';
  description: string;
  longDescription: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  featured: boolean;
  color: string;
  secondaryColor: string;
  liveUrl: string;
  githubUrl: string;
  meshType: 'torus' | 'icosahedron' | 'knot' | 'cube' | 'sphere';
  highlights: string[];
  images?: string[];
  caseStudy?: {
    problem: string;
    solution: string;
    architecture: string;
  };
}

export interface SkillNode {
  id: string;
  name: string;
  category: 'Frontend & 3D' | 'Backend & Cloud' | 'AI & Shaders' | 'Design & Architecture';
  proficiency: number;
  iconName: string;
  color: string;
  description: string;
}

export interface TimelineItem {
  id: string;
  year: string;
  role: string;
  company: string;
  location: string;
  type: string;
  description: string;
  achievements: string[];
  techStack: string[];
  badge: string;
}

export interface Award {
  id: string;
  title: string;
  organization: string;
  year: string;
  category: string;
  icon: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  verifyUrl: string;
  badgeColor: string;
  iconName: string;
  skills: string[];
  description: string;
}

export interface Service {
  id: string;
  title: string;
  tagline: string;
  category: string;
  deliverables: string[];
  turnaround: string;
  priceRange: string;
  badge: string;
  color: string;
  meshType: 'cube' | 'knot' | 'torus' | 'icosahedron' | 'sphere';
}

export interface TechStackItem {
  id: string;
  name: string;
  category: 'Languages' | 'Frontend & 3D' | 'AI & Shaders' | 'Backend & Cloud' | 'DevOps & Tools';
  experienceYears: number;
  proficiency: number;
  level: 'Expert' | 'Advanced' | 'Proficient';
  iconName: string;
  color: string;
  description: string;
  featured: boolean;
}

export interface Achievement {
  id: string;
  metric: string;
  metricValue: number;
  metricSuffix: string;
  title: string;
  organization: string;
  period: string;
  description: string;
  iconName: string;
  color: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  gpa: string;
  honors: string;
  keyCoursework: string[];
  thesis: string;
  iconName: string;
}

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: '3D WebGL' | 'AI & Shaders' | 'Performance' | 'UI Engineering';
  date: string;
  readTime: string;
  likes: number;
  tags: string[];
  coverImage: string;
  author: string;
  meshType: 'torus' | 'knot' | 'icosahedron' | 'sphere';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Projects & 3D' | 'Pricing & Availability' | 'Tech Stack';
  iconName: string;
}

export interface ThreeCustomizerParams {
  geometry: 'icosahedron' | 'torusKnot' | 'sphere' | 'box' | 'torus';
  wireframe: boolean;
  roughness: number;
  metalness: number;
  particleCount: number;
  rotationSpeed: number;
  primaryColor: string;
  accentColor: string;
  glowIntensity: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
