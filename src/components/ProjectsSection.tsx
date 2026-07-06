import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Box, Sparkles } from 'lucide-react';
import { Project } from '../types';
import { PROJECTS } from '../data/portfolioData';
import { Project3DCard } from './Project3DCard';
import { soundFx } from '../utils/sound';
import { WordByWordReveal } from './WordByWordReveal';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  const categories = ['ALL', '3D WebGL', 'Aerospace UI', 'AI & Spatial', 'Full-Stack'];

  const filteredProjects = selectedCategory === 'ALL'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="py-28 px-4 sm:px-8 bg-white relative overflow-hidden">
      
      {/* Background Glow Elements */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-cyan-100/50 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-purple-100/40 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
          <div className="space-y-3">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 text-xs font-mono font-bold text-cyan-600 uppercase shadow-sm border border-slate-200/80"
            >
              <Box className="w-3.5 h-3.5 animate-spin-slow text-cyan-500" />
              <span>FLOATING 3D CARDS & SHADERS</span>
            </motion.div>

            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
              <WordByWordReveal text="FEATURED WORKS & SHADERS" />
            </h2>

            <p className="text-slate-600 text-sm sm:text-base font-medium max-w-xl">
              Interactive 3D WebGL cards featuring live previews, GitHub source, tech stack badges, image sliders, 3D tilt physics, and full case studies.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/80 shadow-inner">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05, y: -1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  soundFx.playClick();
                  setSelectedCategory(cat);
                }}
                onMouseEnter={() => soundFx.playHover()}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-slate-950 text-white shadow-md border border-slate-900'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-white/70'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>

        {/* 3D Floating Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <Project3DCard
                key={project.id}
                project={project}
                onSelectProject={onSelectProject}
                isHovered={hoveredCardId === project.id}
                onMouseEnter={() => {
                  soundFx.playHover();
                  setHoveredCardId(project.id);
                }}
                onMouseLeave={() => setHoveredCardId(null)}
              />
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
