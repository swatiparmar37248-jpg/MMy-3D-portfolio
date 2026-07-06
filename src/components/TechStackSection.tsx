import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, FileCode, Code, Box, Layers, Sparkles, Bot, Server, Cloud, Zap, GitBranch, Activity, Search, CheckCircle2 } from 'lucide-react';
import { TECH_STACK } from '../data/portfolioData';
import { soundFx } from '../utils/sound';
import { WordByWordReveal } from './WordByWordReveal';
import { AnimatedNumber } from './AnimatedNumber';
import { Hero3DCanvas } from './canvas/Hero3DCanvas';

export const TechStackSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['ALL', 'Languages', 'Frontend & 3D', 'AI & Shaders', 'Backend & Cloud', 'DevOps & Tools'];

  const filteredTech = TECH_STACK.filter((item) => {
    const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="tech-stack" className="py-28 px-4 sm:px-8 bg-slate-900 text-white relative border-t border-slate-800 overflow-hidden">
      
      {/* Glow Orbs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-800">
          <div className="space-y-3">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-mono font-bold text-cyan-400 uppercase shadow-sm"
            >
              <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>SECTION 08 // PRODUCTION TECH STACK & ENGINE</span>
            </motion.div>

            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              <WordByWordReveal text="CORE TECH MATRIX" />
            </h2>

            <p className="text-slate-400 text-sm sm:text-base font-medium max-w-2xl">
              Battle-tested tools, low-level GLSL/WGSL graphics compute, React 19 frameworks, and Gemini spatial AI SDKs.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center gap-4 bg-slate-800/80 backdrop-blur-xl p-3.5 rounded-2xl border border-slate-700/80 shadow-lg">
            <div className="text-center px-3 border-r border-slate-700">
              <div className="text-2xl font-black text-cyan-400 font-mono">
                <AnimatedNumber value={12} suffix="+" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-400 uppercase">Core Stack</div>
            </div>
            <div className="text-center px-3 border-r border-slate-700">
              <div className="text-2xl font-black text-purple-400 font-mono">
                <AnimatedNumber value={8} suffix=" Yrs" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-400 uppercase">Max Exp</div>
            </div>
            <div className="text-center px-3">
              <div className="text-2xl font-black text-emerald-400 font-mono">
                <AnimatedNumber value={98} suffix="%" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-400 uppercase">Avg Mastery</div>
            </div>
          </div>
        </div>

        {/* 3D Interactive Tech Stack Viewport */}
        <div className="rounded-3xl bg-slate-950/80 border border-slate-800 p-4 shadow-2xl relative overflow-hidden h-48 sm:h-56">
          <Hero3DCanvas
            params={{
              geometry: 'icosahedron',
              wireframe: true,
              roughness: 0.2,
              metalness: 0.9,
              particleCount: 1400,
              rotationSpeed: 0.8,
              primaryColor: '#00E5FF',
              accentColor: '#38BDF8',
              glowIntensity: 1.6
            }}
          />
          <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-xs font-mono font-bold text-cyan-400 border border-cyan-500/30 shadow-md">
            GPU ACCELERATED TECH ENVIRONMENT // 3D MATRIX
          </div>
          <div className="absolute bottom-4 right-4 px-3.5 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-xs font-mono font-bold text-white shadow-md">
            DISPLAYING {filteredTech.length} TECHNOLOGIES
          </div>
        </div>

        {/* Controls: Search + Category Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    soundFx.playClick();
                    setSelectedCategory(cat);
                  }}
                  onMouseEnter={() => soundFx.playHover()}
                  className={`px-4 py-2 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-400 to-indigo-600 text-white shadow-lg border border-cyan-300'
                      : 'bg-slate-800/80 text-slate-400 border border-slate-700 hover:text-white hover:bg-slate-700'
                  }`}
                >
                  {cat.toUpperCase()}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Filter tech stack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full bg-slate-800 border border-slate-700 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
            />
          </div>

        </div>

        {/* Tech Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredTech.map((tech, idx) => (
              <motion.div
                key={tech.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                className="p-6 rounded-3xl bg-slate-800/60 backdrop-blur-2xl border border-slate-700/80 shadow-xl hover:border-cyan-400/50 transition-all duration-300 relative overflow-hidden group flex flex-col justify-between"
              >
                
                {/* Header info */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform"
                        style={{ backgroundColor: `${tech.color}20`, border: `1px solid ${tech.color}` }}
                      >
                        {tech.iconName === 'FileCode' && <FileCode className="w-5 h-5" style={{ color: tech.color }} />}
                        {tech.iconName === 'Code' && <Code className="w-5 h-5" style={{ color: tech.color }} />}
                        {tech.iconName === 'Cpu' && <Cpu className="w-5 h-5" style={{ color: tech.color }} />}
                        {tech.iconName === 'Box' && <Box className="w-5 h-5" style={{ color: tech.color }} />}
                        {tech.iconName === 'Layers' && <Layers className="w-5 h-5" style={{ color: tech.color }} />}
                        {tech.iconName === 'Sparkles' && <Sparkles className="w-5 h-5" style={{ color: tech.color }} />}
                        {tech.iconName === 'Bot' && <Bot className="w-5 h-5" style={{ color: tech.color }} />}
                        {tech.iconName === 'Server' && <Server className="w-5 h-5" style={{ color: tech.color }} />}
                        {tech.iconName === 'Cloud' && <Cloud className="w-5 h-5" style={{ color: tech.color }} />}
                        {tech.iconName === 'Zap' && <Zap className="w-5 h-5" style={{ color: tech.color }} />}
                        {tech.iconName === 'GitBranch' && <GitBranch className="w-5 h-5" style={{ color: tech.color }} />}
                        {tech.iconName === 'Activity' && <Activity className="w-5 h-5" style={{ color: tech.color }} />}
                      </div>

                      <div>
                        <h3 className="text-lg font-black text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                          {tech.name}
                        </h3>
                        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                          {tech.category}
                        </span>
                      </div>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono font-bold text-[10px] border border-cyan-400/30">
                      {tech.level}
                    </span>
                  </div>

                  <p className="text-slate-300 text-xs font-medium leading-relaxed">
                    {tech.description}
                  </p>
                </div>

                {/* Progress Bar & Experience Metric */}
                <div className="pt-4 mt-4 border-t border-slate-700/80 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono font-bold">
                    <span className="text-slate-400">
                      <AnimatedNumber value={tech.experienceYears} suffix=" Yrs Exp" />
                    </span>
                    <span style={{ color: tech.color }}>
                      <AnimatedNumber value={tech.proficiency} suffix="%" />
                    </span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden p-0.5 border border-slate-700">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${tech.proficiency}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{
                        backgroundImage: `linear-gradient(to right, ${tech.color}, #00E5FF)`
                      }}
                    />
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

    </section>
  );
};
