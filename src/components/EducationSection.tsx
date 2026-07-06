import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award, BookOpen, CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { soundFx } from '../utils/sound';
import { WordByWordReveal } from './WordByWordReveal';
import { AnimatedNumber } from './AnimatedNumber';
import { Hero3DCanvas } from './canvas/Hero3DCanvas';

export const EducationSection: React.FC = () => {
  const edu = EDUCATION[0];

  return (
    <section id="education" className="py-28 px-4 sm:px-8 bg-slate-50/70 relative border-t border-slate-200 overflow-hidden">
      
      {/* Background Glows */}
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
              <GraduationCap className="w-3.5 h-3.5 text-indigo-500 animate-bounce" />
              <span>SECTION 11 // ACADEMIC FOUNDATIONS & DEGREES</span>
            </motion.div>

            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
              <WordByWordReveal text="EDUCATION & ACADEMICS" />
            </h2>

            <p className="text-slate-600 text-sm sm:text-base font-medium max-w-2xl">
              Rigorous grounding in Computer Science, Spatial Vector Calculus, GPU Hardware Architectures, and Ray Marching Mathematics at UC Berkeley.
            </p>
          </div>

          {/* Quick Academic Stat Pill */}
          <div className="flex items-center gap-4 bg-white/90 backdrop-blur-xl p-3.5 rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="text-center px-3 border-r border-slate-200">
              <div className="text-2xl font-black text-slate-900 font-mono">
                3.92 / 4.0
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">Berkeley GPA</div>
            </div>
            <div className="text-center px-3 border-r border-slate-200">
              <div className="text-2xl font-black text-cyan-600 font-mono">
                <AnimatedNumber value={2018} prefix="" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">Grad Year</div>
            </div>
            <div className="text-center px-3">
              <div className="text-2xl font-black text-amber-500 font-mono">
                HONORS
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">Summa Cum Laude</div>
            </div>
          </div>
        </div>

        {/* Education Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left 3D Academic Canvas Viewport */}
          <div className="lg:col-span-5 h-[380px] rounded-3xl bg-slate-950 border border-slate-800 p-4 relative overflow-hidden shadow-2xl">
            <Hero3DCanvas
              params={{
                geometry: 'torusKnot',
                wireframe: false,
                roughness: 0.15,
                metalness: 0.8,
                particleCount: 1200,
                rotationSpeed: 0.8,
                primaryColor: '#00E5FF',
                accentColor: '#7C3AED',
                glowIntensity: 1.5
              }}
            />
            <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-xs font-mono font-bold text-cyan-400 border border-cyan-500/30">
              UC BERKELEY SPATIAL LAB // 3D CANVAS
            </div>
            <div className="absolute bottom-4 right-4 px-3.5 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-xs font-mono font-bold text-amber-400 border border-amber-500/30 flex items-center gap-2">
              <Award className="w-3.5 h-3.5" />
              <span>SUMMA CUM LAUDE</span>
            </div>
          </div>

          {/* Right Education Glass Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-white/90 backdrop-blur-2xl border border-slate-200 shadow-2xl space-y-6 relative overflow-hidden hover:shadow-[0_20px_50px_rgba(0,229,255,0.15)] transition-all duration-300"
          >
            {/* Header info */}
            <div className="space-y-3 pb-6 border-b border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3.5 py-1 rounded-full bg-indigo-100 text-indigo-800 font-mono font-bold text-xs">
                  {edu.institution.toUpperCase()}
                </span>
                <span className="text-xs font-mono font-bold text-slate-500">
                  {edu.period}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                {edu.degree}
              </h3>

              <div className="flex items-center gap-2 text-sm font-bold text-cyan-600">
                <MapPin className="w-4 h-4 text-cyan-500" />
                <span>{edu.location}</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-600 font-medium">{edu.field}</span>
              </div>
            </div>

            {/* GPA & Honors Badges */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="px-4 py-2 rounded-xl bg-slate-100 border border-slate-200 text-xs font-mono font-bold text-slate-800">
                GPA: <span className="text-cyan-600">{edu.gpa}</span>
              </div>
              <div className="px-4 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs font-mono font-bold text-amber-800 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-500" />
                <span>{edu.honors}</span>
              </div>
            </div>

            {/* Thesis Highlight */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase block">
                SENIOR THESIS & RESEARCH
              </span>
              <p className="text-xs sm:text-sm font-semibold text-slate-900 italic leading-relaxed">
                "{edu.thesis}"
              </p>
            </div>

            {/* Coursework Chips */}
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-slate-500 uppercase block">
                KEY COMPUTER GRAPHICS & CS COURSEWORK
              </span>
              <div className="flex flex-wrap gap-2">
                {edu.keyCoursework.map((course) => (
                  <span
                    key={course}
                    className="px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 font-mono font-bold text-xs hover:border-cyan-400 transition-colors"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};
