import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Award, Star, Zap, Quote, Sparkles } from 'lucide-react';
import { AWARDS, TESTIMONIALS } from '../data/portfolioData';
import { soundFx } from '../utils/sound';
import { WordByWordReveal } from './WordByWordReveal';

export const AwardsSection: React.FC = () => {
  return (
    <section className="py-28 px-4 sm:px-8 bg-slate-50/60 relative border-t border-slate-200 overflow-hidden">
      
      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-mono font-bold text-cyan-600 uppercase shadow-sm"
          >
            <Trophy className="w-3.5 h-3.5 text-amber-500 animate-bounce" />
            <span>HONORS & ENDORSEMENTS</span>
          </motion.div>

          <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
            <WordByWordReveal text="AWARDS & TESTIMONIALS" />
          </h2>

          <p className="text-slate-600 text-sm sm:text-base font-medium">
            Recognized by top creative technology boards, global awards platforms, and industry engineering leaders.
          </p>
        </div>

        {/* Awards Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {AWARDS.map((award, idx) => (
            <motion.div
              key={award.id}
              initial={{ opacity: 0, y: 30, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ scale: 1.05, y: -6, rotateX: 3, rotateY: 3 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', damping: 20, stiffness: 200, delay: idx * 0.1 }}
              onMouseEnter={() => soundFx.playHover()}
              className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:border-cyan-400 hover:shadow-[0_20px_50px_rgba(0,229,255,0.2)] transition-all duration-300 group flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-500 border border-amber-200/60 flex items-center justify-center shadow-sm group-hover:rotate-[360deg] transition-transform duration-700 ease-in-out">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400">{award.year}</span>
                </div>

                <div className="text-xs font-mono font-bold text-cyan-600 uppercase mb-1">{award.organization}</div>
                <h3 className="text-lg font-extrabold text-slate-900 mb-2 group-hover:text-cyan-600 transition-colors">{award.title}</h3>
                <p className="text-slate-600 text-xs font-medium leading-relaxed mb-4">
                  {award.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 text-[11px] font-mono font-semibold text-slate-500">
                CATEGORY: {award.category}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="pt-8">
          <h3 className="text-xl font-black text-slate-950 text-center mb-8 tracking-tight">
            WHAT ENGINEERING LEADERS SAY
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.03, y: -4 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', damping: 20, stiffness: 200, delay: idx * 0.1 }}
                onMouseEnter={() => soundFx.playHover()}
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-[0_10px_35px_rgba(0,0,0,0.03)] hover:border-cyan-400 hover:shadow-[0_20px_45px_rgba(0,229,255,0.18)] transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <Quote className="w-8 h-8 text-cyan-400 mb-3" />
                  <p className="text-slate-700 text-sm font-medium leading-relaxed italic mb-6">
                    "{t.quote}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-slate-200 shadow-sm"
                  />
                  <div>
                    <div className="text-xs font-extrabold text-slate-900">{t.name}</div>
                    <div className="text-[11px] font-mono text-slate-500">{t.role}, {t.company}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
