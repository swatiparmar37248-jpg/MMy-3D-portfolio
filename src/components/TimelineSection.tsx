import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Building, Award, CheckCircle2, MapPin, Sparkles, Rocket, ArrowUpRight } from 'lucide-react';
import { TIMELINE } from '../data/portfolioData';
import { soundFx } from '../utils/sound';
import { WordByWordReveal } from './WordByWordReveal';
import { AnimatedNumber } from './AnimatedNumber';
import { Hero3DCanvas } from './canvas/Hero3DCanvas';

export const TimelineSection: React.FC = () => {
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>(TIMELINE[0].id);

  return (
    <section id="timeline" className="py-28 px-4 sm:px-8 bg-slate-50/70 relative border-t border-slate-200 overflow-hidden">
      
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
          <div className="space-y-3">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-mono font-bold text-cyan-600 uppercase shadow-sm"
            >
              <Calendar className="w-3.5 h-3.5 text-cyan-500 animate-spin-slow" />
              <span>SECTION 09 // CHRONOLOGICAL MILESTONE ROADMAP</span>
            </motion.div>

            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
              <WordByWordReveal text="ENGINEERING ROADMAP" />
            </h2>

            <p className="text-slate-600 text-sm sm:text-base font-medium max-w-2xl">
              From early React microservices in 2018 to leading 60fps WebGL rendering and spatial AI systems at Vance Cybernetics Lab.
            </p>
          </div>

          {/* Timeline Summary Pill */}
          <div className="flex items-center gap-4 bg-white/90 backdrop-blur-xl p-3.5 rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="text-center px-3 border-r border-slate-200">
              <div className="text-2xl font-black text-slate-900 font-mono">
                <AnimatedNumber value={2018} prefix="" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">Start Year</div>
            </div>
            <div className="text-center px-3 border-r border-slate-200">
              <div className="text-2xl font-black text-cyan-600 font-mono">
                <AnimatedNumber value={2026} prefix="" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">Present</div>
            </div>
            <div className="text-center px-3">
              <div className="text-2xl font-black text-emerald-600 font-mono">
                <AnimatedNumber value={4} suffix=" Core" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">Eras Shipped</div>
            </div>
          </div>
        </div>

        {/* 3D Visual Roadmap Header Canvas */}
        <div className="rounded-3xl bg-slate-950 border border-slate-800 p-4 shadow-2xl relative overflow-hidden h-48 sm:h-56">
          <Hero3DCanvas
            params={{
              geometry: 'torus',
              wireframe: true,
              roughness: 0.1,
              metalness: 0.9,
              particleCount: 1200,
              rotationSpeed: 0.7,
              primaryColor: '#00E5FF',
              accentColor: '#4F46E5',
              glowIntensity: 1.5
            }}
          />
          <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-xs font-mono font-bold text-cyan-400 border border-cyan-500/30 shadow-md">
            CHRONOLOGICAL 3D PATHWAY // SILICON VALLEY ROADMAP
          </div>
          <div className="absolute bottom-4 right-4 px-3.5 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-xs font-mono font-bold text-white shadow-md flex items-center gap-2">
            <Rocket className="w-3.5 h-3.5 text-cyan-400" />
            <span>CONTINUOUS EVOLUTION</span>
          </div>
        </div>

        {/* Interactive Vertical Timeline Roadmap */}
        <div className="relative border-l-2 border-cyan-400/40 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
          {TIMELINE.map((item, idx) => {
            const isSelected = item.id === activeMilestoneId;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.5 }}
                className="relative group"
              >
                {/* Node Orb on Timeline Line */}
                <button
                  onClick={() => {
                    soundFx.playClick();
                    setActiveMilestoneId(item.id);
                  }}
                  onMouseEnter={() => soundFx.playHover()}
                  className={`absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-transform duration-300 cursor-pointer shadow-lg ${
                    isSelected
                      ? 'bg-gradient-to-tr from-cyan-400 to-indigo-600 text-white ring-4 ring-cyan-200 scale-125'
                      : 'bg-white border-2 border-cyan-400 text-slate-700 hover:scale-110'
                  }`}
                >
                  <Rocket className="w-3 h-3 sm:w-4 sm:h-4" />
                </button>

                {/* Milestone Glass Card */}
                <div
                  onClick={() => {
                    soundFx.playClick();
                    setActiveMilestoneId(item.id);
                  }}
                  className={`p-8 rounded-3xl transition-all duration-300 cursor-pointer relative overflow-hidden group/card ${
                    isSelected
                      ? 'bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl border border-cyan-400'
                      : 'bg-white/80 backdrop-blur-xl border border-slate-200 text-slate-900 hover:bg-white hover:border-cyan-300 shadow-xl'
                  }`}
                >
                  
                  {/* Card Header */}
                  <div className="space-y-3 pb-6 border-b border-slate-200/20">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${
                        isSelected
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/30'
                          : 'bg-cyan-100 text-cyan-800'
                      }`}>
                        {item.year}
                      </span>
                      <span className={`text-xs font-mono font-bold ${
                        isSelected ? 'text-emerald-400' : 'text-slate-500'
                      }`}>
                        {item.badge}
                      </span>
                    </div>

                    <h3 className={`text-2xl sm:text-3xl font-black tracking-tight ${
                      isSelected ? 'text-white' : 'text-slate-900 group-hover/card:text-cyan-600'
                    }`}>
                      {item.role}
                    </h3>

                    <div className={`flex items-center gap-2 text-xs sm:text-sm font-bold ${
                      isSelected ? 'text-cyan-400' : 'text-indigo-600'
                    }`}>
                      <Building className="w-4 h-4" />
                      <span>{item.company}</span>
                      <span>•</span>
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <span className={isSelected ? 'text-slate-300 font-normal' : 'text-slate-600 font-medium'}>
                        {item.location}
                      </span>
                    </div>
                  </div>

                  {/* Body Description */}
                  <p className={`py-4 text-sm sm:text-base font-medium leading-relaxed ${
                    isSelected ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    {item.description}
                  </p>

                  {/* Achievements List */}
                  <div className={`p-4 rounded-2xl mb-4 space-y-2 border ${
                    isSelected
                      ? 'bg-slate-950/60 border-slate-700'
                      : 'bg-slate-50 border-slate-200'
                  }`}>
                    <span className={`text-[11px] font-mono font-bold uppercase block mb-1 ${
                      isSelected ? 'text-amber-400' : 'text-slate-700'
                    }`}>
                      MILESTONE HIGHLIGHTS
                    </span>
                    {item.achievements.map((ach, aIdx) => (
                      <div key={aIdx} className="flex items-start gap-2 text-xs font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span className={isSelected ? 'text-slate-200' : 'text-slate-800'}>{ach}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.techStack.map((tech) => (
                      <span
                        key={tech}
                        className={`px-3 py-1 rounded-full font-mono font-bold text-xs ${
                          isSelected
                            ? 'bg-slate-800 text-slate-300 border border-slate-700'
                            : 'bg-slate-100 text-slate-800 border border-slate-200'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

    </section>
  );
};
