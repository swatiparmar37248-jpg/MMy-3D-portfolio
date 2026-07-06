import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, MapPin, CheckCircle2, Award, Zap, Calendar } from 'lucide-react';
import { TIMELINE } from '../data/portfolioData';
import { soundFx } from '../utils/sound';
import { WordByWordReveal } from './WordByWordReveal';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section id="timeline" className="py-28 px-4 sm:px-8 bg-white relative overflow-hidden">
      
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-purple-100/40 rounded-full blur-[120px] pointer-events-none animate-pulse" />

      <div className="max-w-5xl mx-auto space-y-16 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-mono font-bold text-cyan-600 uppercase shadow-sm"
          >
            <Zap className="w-3.5 h-3.5 animate-bounce text-cyan-500" />
            <span>LAUNCH MILESTONES & ROLES</span>
          </motion.div>

          <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
            <WordByWordReveal text="ENGINEERING TIMELINE" />
          </h2>

          <p className="text-slate-600 text-sm sm:text-base font-medium">
            Over 8 years of building high-impact WebGL design systems, aerospace telemetry HUDs, and spatial AI applications.
          </p>
        </div>

        {/* Timeline List with 3D Connecting Pulse Line */}
        <div className="relative border-l-2 border-cyan-400/30 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
          {TIMELINE.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ x: 4 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', damping: 22, stiffness: 200, delay: idx * 0.1 }}
              onMouseEnter={() => soundFx.playHover()}
              className="relative group"
            >
              {/* Glowing Node Marker */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-white border-4 border-cyan-400 group-hover:border-indigo-600 shadow-[0_0_15px_rgba(0,229,255,0.6)] transition-all duration-300 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-ping" />
              </div>

              {/* Milestone Glass Card */}
              <motion.div
                whileHover={{ scale: 1.02, y: -4, rotateX: 2 }}
                transition={{ type: 'spring', damping: 20, stiffness: 200 }}
                className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-[0_10px_35px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(0,229,255,0.2)] hover:border-cyan-400 transition-all duration-300 space-y-4"
              >
                
                {/* Top Header Row */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-mono font-bold">
                    <Calendar className="w-3 h-3 inline-block mr-1 text-cyan-500" />
                    {item.year}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-600 text-white text-xs font-mono font-bold uppercase shadow-sm">
                    {item.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-950 group-hover:text-cyan-600 transition-colors">{item.role}</h3>
                  <div className="flex items-center gap-3 text-sm font-semibold text-cyan-600 mt-1">
                    <span className="text-slate-800 font-bold">{item.company}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-slate-500 text-xs font-mono">
                      <MapPin className="w-3 h-3 text-cyan-500" /> {item.location}
                    </span>
                  </div>
                </div>

                <p className="text-slate-600 text-sm font-medium leading-relaxed">
                  {item.description}
                </p>

                {/* Achievements */}
                <div className="space-y-2 pt-2">
                  <div className="text-xs font-mono font-bold text-slate-900 uppercase">Key Deliverables:</div>
                  {item.achievements.map((ach, aIdx) => (
                    <div key={aIdx} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-500 shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {item.techStack.map((tech) => (
                    <span key={tech} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-mono font-medium group-hover:bg-cyan-50 group-hover:text-cyan-700 transition-colors">
                      #{tech}
                    </span>
                  ))}
                </div>

              </motion.div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
