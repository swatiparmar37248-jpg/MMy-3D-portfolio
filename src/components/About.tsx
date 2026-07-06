import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Award, Zap, Eye, Code, Layers, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { soundFx } from '../utils/sound';
import { WordByWordReveal } from './WordByWordReveal';
import { FloatingBackgroundObjects } from './FloatingBackgroundObjects';

export const About: React.FC = () => {
  const stats = [
    { label: "Years Engineering Experience", value: "8+", highlight: "Enterprise & High-Growth" },
    { label: "Target WebGL Render Rate", value: "60 FPS", highlight: "Zero Frame Drops" },
    { label: "Global Application Users", value: "1.4M+", highlight: "High Scale Architectures" },
    { label: "Design & Tech Industry Awards", value: "12", highlight: "Awwwards & FWA Honor" }
  ];

  const pillars = [
    {
      icon: Eye,
      color: "from-cyan-400 to-blue-500",
      title: "Sunlight Readability",
      description: "Unlike dark-only portfolios that bleed under direct sunlight, every view is crafted on crisp pure white (#FFFFFF) with high-contrast slate (#111111) text for flawless mobile visibility."
    },
    {
      icon: Zap,
      color: "from-indigo-500 to-purple-600",
      title: "60 FPS WebGL Engine",
      description: "Direct GLSL shaders, procedural geometry, and custom WebGL light maps ensure silky smooth rendering on any screen size without battery drain."
    },
    {
      icon: Cpu,
      color: "from-purple-500 to-pink-500",
      title: "Spatial AI Integration",
      description: "Connecting Gemini models with 3D canvas objects, voice input streams, and real-time node graphs for next-gen intelligent applications."
    },
    {
      icon: Layers,
      color: "from-emerald-400 to-cyan-500",
      title: "Apple & SpaceX Aesthetics",
      description: "Combining Apple layout whitespace, SpaceX HUD telemetry density, and Tesla minimalism into a unified award-winning visual language."
    }
  ];

  return (
    <section id="about" className="py-28 px-4 sm:px-8 bg-slate-50/60 relative overflow-hidden border-y border-slate-200/60">
      
      {/* Background Floating Objects */}
      <FloatingBackgroundObjects />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Header Title */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-mono font-bold text-cyan-600 uppercase shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
            <span>ENGINEERING PHILOSOPHY</span>
          </motion.div>

          <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
            <WordByWordReveal text="WHERE HIGH PERFORMANCE MEETS LUXURY DESIGN." />
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed">
            I build software for organizations where compromise is not an option. From aerospace HUD displays to high-scale WebGL design systems, every line of code is optimized for precision, accessibility, and elegance.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ scale: 1.05, y: -6, rotateX: 4, rotateY: 4 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', damping: 20, stiffness: 200, delay: idx * 0.1 }}
              onMouseEnter={() => soundFx.playHover()}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:border-cyan-400 hover:shadow-[0_20px_50px_rgba(0,229,255,0.25)] transition-all duration-300 group cursor-pointer"
            >
              <div className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight group-hover:text-cyan-600 transition-colors group-hover:scale-110 origin-left duration-300">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-slate-800 mt-2">{stat.label}</div>
              <div className="text-xs font-mono text-cyan-600 font-bold mt-1">{stat.highlight}</div>
            </motion.div>
          ))}
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {pillars.map((pillar, idx) => {
            const IconComponent = pillar.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.03, y: -4 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', damping: 22, stiffness: 200, delay: idx * 0.1 }}
                onMouseEnter={() => soundFx.playHover()}
                className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-[0_10px_35px_rgba(0,0,0,0.03)] hover:border-cyan-400 hover:shadow-[0_20px_50px_rgba(0,229,255,0.2)] transition-all duration-300 group cursor-pointer"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${pillar.color} text-white flex items-center justify-center shadow-md group-hover:rotate-[360deg] transition-transform duration-700 ease-in-out`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-cyan-600 transition-colors">{pillar.title}</h3>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
