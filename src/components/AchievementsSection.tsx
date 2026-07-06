import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, Globe, Zap, Activity, Award, Sparkles, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { soundFx } from '../utils/sound';
import { WordByWordReveal } from './WordByWordReveal';
import { AnimatedNumber } from './AnimatedNumber';
import { Hero3DCanvas } from './canvas/Hero3DCanvas';

export const AchievementsSection: React.FC = () => {
  const [selectedAchievementId, setSelectedAchievementId] = useState<string>(ACHIEVEMENTS[0].id);

  const selectedAchievement = ACHIEVEMENTS.find((a) => a.id === selectedAchievementId) || ACHIEVEMENTS[0];

  return (
    <section id="achievement" className="py-28 px-4 sm:px-8 bg-slate-900 text-white relative border-t border-slate-800 overflow-hidden">
      
      {/* Background Decorative Glow Orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-800">
          <div className="space-y-3">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-mono font-bold text-amber-400 uppercase shadow-sm"
            >
              <Trophy className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
              <span>SECTION 10 // HALL OF FAME & KEY ACHIEVEMENTS</span>
            </motion.div>

            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              <WordByWordReveal text="KEY ACHIEVEMENTS & METRICS" />
            </h2>

            <p className="text-slate-400 text-sm sm:text-base font-medium max-w-2xl">
              Measurable technical impact across global user reach, 60 FPS rendering standards, industry awards, and aerospace telemetry speed.
            </p>
          </div>

          {/* Quick Stat Pill */}
          <div className="flex items-center gap-4 bg-slate-800/80 backdrop-blur-xl p-3.5 rounded-2xl border border-slate-700/80 shadow-lg">
            <div className="text-center px-3 border-r border-slate-700">
              <div className="text-2xl font-black text-amber-400 font-mono">
                <AnimatedNumber value={1.4} suffix="M+" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-400 uppercase">Hits</div>
            </div>
            <div className="text-center px-3 border-r border-slate-700">
              <div className="text-2xl font-black text-cyan-400 font-mono">
                <AnimatedNumber value={60} suffix=" FPS" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-400 uppercase">Target</div>
            </div>
            <div className="text-center px-3">
              <div className="text-2xl font-black text-emerald-400 font-mono">
                <AnimatedNumber value={12} suffix=" Honors" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-400 uppercase">Awards</div>
            </div>
          </div>
        </div>

        {/* 3D Interactive Trophy Canvas Header */}
        <div className="rounded-3xl bg-slate-950/80 border border-slate-800 p-4 shadow-2xl relative overflow-hidden h-48 sm:h-56">
          <Hero3DCanvas
            params={{
              geometry: 'icosahedron',
              wireframe: false,
              roughness: 0.1,
              metalness: 0.9,
              particleCount: 1500,
              rotationSpeed: 0.9,
              primaryColor: '#FFB800',
              accentColor: '#00E5FF',
              glowIntensity: 1.8
            }}
          />
          <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-xs font-mono font-bold text-amber-400 border border-amber-500/30 shadow-md">
            GOLDEN METRIC CANVAS // 3D TROPHY OBJECT
          </div>
          <div className="absolute bottom-4 right-4 px-3.5 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-xs font-mono font-bold text-white shadow-md flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
            <span>VERIFIED STATISTICAL IMPACT</span>
          </div>
        </div>

        {/* Achievement Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((ach, idx) => {
            const isSelected = ach.id === selectedAchievementId;
            return (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
                onClick={() => {
                  soundFx.playClick();
                  setSelectedAchievementId(ach.id);
                }}
                onMouseEnter={() => soundFx.playHover()}
                className={`p-6 rounded-3xl transition-all duration-300 cursor-pointer relative overflow-hidden flex flex-col justify-between group ${
                  isSelected
                    ? 'bg-gradient-to-b from-slate-800 to-slate-900 border border-amber-400 shadow-[0_20px_50px_rgba(255,184,0,0.2)] scale-[1.02]'
                    : 'bg-slate-800/60 backdrop-blur-2xl border border-slate-700/80 hover:border-amber-400/50 shadow-xl'
                }`}
              >
                {/* Metric Icon & Value */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform"
                      style={{ backgroundColor: `${ach.color}20`, border: `1px solid ${ach.color}` }}
                    >
                      {ach.iconName === 'Globe' && <Globe className="w-6 h-6" style={{ color: ach.color }} />}
                      {ach.iconName === 'Zap' && <Zap className="w-6 h-6" style={{ color: ach.color }} />}
                      {ach.iconName === 'Trophy' && <Trophy className="w-6 h-6" style={{ color: ach.color }} />}
                      {ach.iconName === 'Activity' && <Activity className="w-6 h-6" style={{ color: ach.color }} />}
                    </div>

                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                      {ach.period}
                    </span>
                  </div>

                  <div className="text-3xl sm:text-4xl font-black font-mono tracking-tight" style={{ color: ach.color }}>
                    <AnimatedNumber value={ach.metricValue} suffix={ach.metricSuffix} />
                  </div>

                  <h3 className="text-base font-extrabold text-white tracking-tight leading-snug">
                    {ach.title}
                  </h3>

                  <p className="text-slate-300 text-xs font-medium leading-relaxed">
                    {ach.description}
                  </p>
                </div>

                {/* Highlights List */}
                <div className="mt-6 pt-4 border-t border-slate-700/80 space-y-1.5">
                  {ach.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="flex items-center gap-1.5 text-[11px] font-medium text-slate-300">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>

    </section>
  );
};
