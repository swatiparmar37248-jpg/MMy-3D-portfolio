import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, Search, Sparkles, Send, CheckCircle2 } from 'lucide-react';
import { FAQS } from '../data/portfolioData';
import { soundFx } from '../utils/sound';
import { WordByWordReveal } from './WordByWordReveal';
import { AnimatedNumber } from './AnimatedNumber';
import { Hero3DCanvas } from './canvas/Hero3DCanvas';

interface FAQSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ onNavigate }) => {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = ['ALL', 'General', 'WebGL 3D', 'AI & Architecture', 'Process & SLA'];

  const filteredFaqs = FAQS.filter((f) => {
    const matchesCat = selectedCategory === 'ALL' || f.category === selectedCategory;
    const matchesSearch = f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          f.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const toggleAccordion = (id: string) => {
    soundFx.playClick();
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="faq" className="py-28 px-4 sm:px-8 bg-slate-900 text-white relative border-t border-slate-800 overflow-hidden">
      
      {/* Background Glows */}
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
              <HelpCircle className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>SECTION 14 // FREQUENTLY ASKED QUESTIONS</span>
            </motion.div>

            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              <WordByWordReveal text="FREQUENTLY ASKED QUESTIONS" />
            </h2>

            <p className="text-slate-400 text-sm sm:text-base font-medium max-w-2xl">
              Everything you need to know about working with Abhay Kushwaha on WebGL projects, spatial AI architecture, and SLA guarantees.
            </p>
          </div>

          {/* SLA Pill */}
          <div className="flex items-center gap-4 bg-slate-800/80 backdrop-blur-xl p-3.5 rounded-2xl border border-slate-700/80 shadow-lg">
            <div className="text-center px-3 border-r border-slate-700">
              <div className="text-2xl font-black text-cyan-400 font-mono">
                &lt; <AnimatedNumber value={24} suffix=" Hrs" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-400 uppercase">Response Time</div>
            </div>
            <div className="text-center px-3 border-r border-slate-700">
              <div className="text-2xl font-black text-emerald-400 font-mono">
                <AnimatedNumber value={100} suffix="%" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-400 uppercase">IP Transfer</div>
            </div>
            <div className="text-center px-3">
              <div className="text-2xl font-black text-purple-400 font-mono">
                <AnimatedNumber value={60} suffix=" FPS" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-400 uppercase">Perf SLA</div>
            </div>
          </div>
        </div>

        {/* 3D Interactive Question Orb Header Canvas */}
        <div className="rounded-3xl bg-slate-950/80 border border-slate-800 p-4 shadow-2xl relative overflow-hidden h-48 sm:h-56">
          <Hero3DCanvas
            params={{
              geometry: 'icosahedron',
              wireframe: true,
              roughness: 0.1,
              metalness: 0.9,
              particleCount: 1200,
              rotationSpeed: 0.7,
              primaryColor: '#00E5FF',
              accentColor: '#A855F7',
              glowIntensity: 1.5
            }}
          />
          <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-xs font-mono font-bold text-cyan-400 border border-cyan-500/30 shadow-md">
            QUESTION RESOLUTION ENGINE // 3D ORB
          </div>
          <div className="absolute bottom-4 right-4 px-3.5 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-xs font-mono font-bold text-white shadow-md flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>24/7 INQUIRY SUPPORT</span>
          </div>
        </div>

        {/* Search & Category Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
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
                      : 'bg-slate-800/80 text-slate-400 border border-slate-700 hover:text-white'
                  }`}
                >
                  {cat.toUpperCase()}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full bg-slate-800 border border-slate-700 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
            />
          </div>
        </div>

        {/* FAQ Accordions */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openId === faq.id;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className={`rounded-3xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-slate-800/80 border-cyan-400 shadow-[0_10px_30px_rgba(0,229,255,0.15)]'
                    : 'bg-slate-800/40 border-slate-700/80 hover:border-slate-600'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  onMouseEnter={() => soundFx.playHover()}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono font-bold text-[10px] border border-cyan-400/30">
                      {faq.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-white tracking-tight">
                      {faq.question}
                    </h3>
                  </div>

                  <div className={`p-2 rounded-full bg-slate-900 border border-slate-700 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-cyan-400 border-cyan-400' : 'text-slate-400'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-2 text-slate-300 text-sm font-medium leading-relaxed border-t border-slate-700/60">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA Banner */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 border border-cyan-500/30 text-center space-y-4 shadow-2xl">
          <h3 className="text-2xl font-black text-white tracking-tight">
            HAVE A CUSTOM INQUIRY OR SPECIAL PROJECT REQUIREMENT?
          </h3>
          <p className="text-slate-400 text-sm font-medium max-w-xl mx-auto">
            Get in touch directly to discuss spatial compute pipelines, NDA arrangements, or custom WebGL graphics engines.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              soundFx.playClick();
              onNavigate('contact');
            }}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-600 text-white font-extrabold text-xs shadow-lg hover:shadow-[0_0_25px_rgba(0,229,255,0.5)] transition-all cursor-pointer"
          >
            <span>SEND DIRECT INQUIRY</span>
            <Send className="w-4 h-4" />
          </motion.button>
        </div>

      </div>

    </section>
  );
};
