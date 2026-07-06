import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, MapPin, CheckCircle2, Award, Zap, Calendar, ArrowRight, Sparkles, Layers, Building } from 'lucide-react';
import { TIMELINE } from '../data/portfolioData';
import { soundFx } from '../utils/sound';
import { WordByWordReveal } from './WordByWordReveal';
import { AnimatedNumber } from './AnimatedNumber';
import { Hero3DCanvas } from './canvas/Hero3DCanvas';

export const ExperienceSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(TIMELINE[0].id);

  const activeRole = TIMELINE.find((t) => t.id === activeTab) || TIMELINE[0];

  return (
    <section id="experience" className="py-28 px-4 sm:px-8 bg-slate-50/70 relative border-t border-slate-200 overflow-hidden">
      
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
          <div className="space-y-3">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-mono font-bold text-indigo-600 uppercase shadow-sm"
            >
              <Briefcase className="w-3.5 h-3.5 text-indigo-500 animate-bounce" />
              <span>SECTION 04 // ENGINEERING LEADERSHIP</span>
            </motion.div>

            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
              <WordByWordReveal text="WORK EXPERIENCE & ROLES" />
            </h2>

            <p className="text-slate-600 text-sm sm:text-base font-medium max-w-2xl">
              Driving architectural transformation, 60fps WebGL rendering pipelines, and spatial AI architectures across high-growth Silicon Valley enterprises.
            </p>
          </div>

          {/* Quick Metrics Badge */}
          <div className="flex items-center gap-4 bg-white/80 backdrop-blur-xl p-3 rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="text-center px-3 border-r border-slate-200">
              <div className="text-2xl font-black text-slate-900 font-mono">
                <AnimatedNumber value={8} suffix="+" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">Yrs Exp</div>
            </div>
            <div className="text-center px-3 border-r border-slate-200">
              <div className="text-2xl font-black text-cyan-600 font-mono">
                <AnimatedNumber value={4} suffix=" Core" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">Tech Roles</div>
            </div>
            <div className="text-center px-3">
              <div className="text-2xl font-black text-emerald-600 font-mono">
                <AnimatedNumber value={100} suffix="%" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">Reliability</div>
            </div>
          </div>
        </div>

        {/* Main Grid: Interactive 3D Canvas + Experience Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Role Tab Cards */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block mb-2">
              SELECT COMPANY & ROLE
            </span>

            {TIMELINE.map((item, idx) => {
              const isSelected = item.id === activeTab;
              return (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    soundFx.playClick();
                    setActiveTab(item.id);
                  }}
                  onMouseEnter={() => soundFx.playHover()}
                  className={`w-full p-5 rounded-2xl text-left transition-all duration-300 relative overflow-hidden group cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-xl ring-2 ring-cyan-400'
                      : 'bg-white/80 backdrop-blur-xl border border-slate-200 text-slate-800 hover:bg-white hover:border-cyan-300 shadow-sm'
                  }`}
                >
                  {/* Floating badge */}
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
                      isSelected
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/30'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {item.year}
                    </span>
                    <span className={`text-xs font-mono font-bold ${
                      isSelected ? 'text-emerald-400' : 'text-slate-500'
                    }`}>
                      {item.badge}
                    </span>
                  </div>

                  <h3 className={`text-lg font-black tracking-tight ${
                    isSelected ? 'text-white' : 'text-slate-900 group-hover:text-cyan-600'
                  }`}>
                    {item.role}
                  </h3>

                  <div className="flex items-center gap-2 mt-1 text-xs font-medium opacity-80">
                    <Building className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{item.company}</span>
                    <span>•</span>
                    <span>{item.location}</span>
                  </div>

                  {/* Gradient border bottom accent */}
                  {isSelected && (
                    <motion.div
                      layoutId="roleAccent"
                      className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Right Column: Detailed Glass Card + 3D Mesh Header */}
          <div className="lg:col-span-7 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRole.id}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="p-8 rounded-3xl bg-white/90 backdrop-blur-2xl border border-slate-200 shadow-2xl relative overflow-hidden group hover:shadow-[0_20px_50px_rgba(0,229,255,0.15)] transition-all duration-300"
              >
                
                {/* 3D Canvas Background Orb */}
                <div className="w-full h-36 rounded-2xl bg-gradient-to-r from-slate-950 to-indigo-950 p-2 relative overflow-hidden mb-6 shadow-md">
                  <Hero3DCanvas
                    params={{
                      geometry: activeRole.id === 't1' ? 'icosahedron' : activeRole.id === 't2' ? 'torusKnot' : 'torus',
                      wireframe: false,
                      roughness: 0.2,
                      metalness: 0.4,
                      particleCount: 800,
                      rotationSpeed: 0.8,
                      primaryColor: '#00E5FF',
                      accentColor: '#7C3AED',
                      glowIntensity: 1.2
                    }}
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-[10px] font-mono font-bold text-cyan-300 border border-cyan-400/30 shadow-sm">
                    3D SCENE MESH // {activeRole.company.toUpperCase()}
                  </div>
                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-[10px] font-mono font-bold text-white shadow-sm flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-cyan-400 animate-spin-slow" />
                    <span>VERIFIED ARCHITECTURE</span>
                  </div>
                </div>

                {/* Role Header Info */}
                <div className="space-y-2 pb-6 border-b border-slate-200">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 font-mono font-bold text-xs">
                      {activeRole.type}
                    </span>
                    <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-cyan-500" />
                      {activeRole.year}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                    {activeRole.role}
                  </h3>

                  <div className="flex items-center gap-2 text-sm font-bold text-indigo-600">
                    <Building className="w-4 h-4 text-indigo-500" />
                    <span>{activeRole.company}</span>
                    <span className="text-slate-300">•</span>
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-600 font-medium">{activeRole.location}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="py-6 text-slate-700 text-sm sm:text-base font-medium leading-relaxed">
                  {activeRole.description}
                </p>

                {/* Key Achievements Bullet List */}
                <div className="space-y-3 mb-6 bg-slate-50 p-5 rounded-2xl border border-slate-200/80">
                  <h4 className="text-xs font-mono font-bold text-slate-900 uppercase flex items-center gap-2">
                    <Award className="w-4 h-4 text-amber-500" />
                    Key Engineering Achievements & Impact
                  </h4>
                  <ul className="space-y-2.5">
                    {activeRole.achievements.map((ach, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-800">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Pills */}
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-slate-500 uppercase block">
                    TECHNOLOGIES USED
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeRole.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-slate-100 hover:bg-cyan-100 hover:text-cyan-800 transition-colors text-slate-800 font-mono font-bold text-xs border border-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>

    </section>
  );
};
