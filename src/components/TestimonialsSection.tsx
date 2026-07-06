import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Star, Sparkles, CheckCircle2, ChevronLeft, ChevronRight, Building } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';
import { soundFx } from '../utils/sound';
import { WordByWordReveal } from './WordByWordReveal';
import { AnimatedNumber } from './AnimatedNumber';
import { Hero3DCanvas } from './canvas/Hero3DCanvas';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentTestimonial = TESTIMONIALS[currentIndex];

  const handleNext = () => {
    soundFx.playClick();
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    soundFx.playClick();
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="py-28 px-4 sm:px-8 bg-slate-900 text-white relative border-t border-slate-800 overflow-hidden">
      
      {/* Glow Orbs */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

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
              <Quote className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>SECTION 12 // CLIENT ENDORSEMENTS & REVIEWS</span>
            </motion.div>

            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              <WordByWordReveal text="EXECUTIVE TESTIMONIALS" />
            </h2>

            <p className="text-slate-400 text-sm sm:text-base font-medium max-w-2xl">
              Endorsements from VPs of Product, Chief Creative Officers, and Aerospace Engineering Directors.
            </p>
          </div>

          {/* Carousel Controls & Quick Rating */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 bg-slate-800/80 p-2.5 rounded-2xl border border-slate-700">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
              ))}
              <span className="text-xs font-mono font-bold ml-1 text-white">5.0 / 5.0</span>
            </div>

            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handlePrev}
                onMouseEnter={() => soundFx.playHover()}
                className="p-3 rounded-full bg-slate-800 border border-slate-700 text-slate-300 hover:text-cyan-400 cursor-pointer shadow-md"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleNext}
                onMouseEnter={() => soundFx.playHover()}
                className="p-3 rounded-full bg-slate-800 border border-slate-700 text-slate-300 hover:text-cyan-400 cursor-pointer shadow-md"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* 3D Endorsement Viewport + Featured Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left 3D WebGL Feedback Sphere Viewport */}
          <div className="lg:col-span-5 h-[360px] rounded-3xl bg-slate-950 border border-slate-800 p-4 relative overflow-hidden shadow-2xl">
            <Hero3DCanvas
              params={{
                geometry: 'sphere',
                wireframe: true,
                roughness: 0.1,
                metalness: 0.9,
                particleCount: 1400,
                rotationSpeed: 0.8,
                primaryColor: '#00E5FF',
                accentColor: '#FFB800',
                glowIntensity: 1.6
              }}
            />
            <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-xs font-mono font-bold text-cyan-400 border border-cyan-500/30">
              CLIENT TRUST MATRIX // 3D FEEDBACK ORB
            </div>
            <div className="absolute bottom-4 right-4 px-3.5 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-xs font-mono font-bold text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>100% SATISFACTION</span>
            </div>
          </div>

          {/* Right Active Testimonial Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial.id}
                initial={{ opacity: 0, x: 30, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -30, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="p-8 sm:p-10 rounded-3xl bg-slate-800/60 backdrop-blur-2xl border border-slate-700/80 shadow-2xl relative overflow-hidden space-y-6"
              >
                <Quote className="w-12 h-12 text-cyan-400/30 absolute top-6 right-6" />

                {/* Rating stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                  <span className="text-xs font-mono text-slate-400 ml-2">VERIFIED RECOMMENDATION</span>
                </div>

                {/* Quote Text */}
                <p className="text-lg sm:text-xl font-medium text-slate-100 leading-relaxed italic">
                  "{currentTestimonial.quote}"
                </p>

                {/* Client Profile Info */}
                <div className="flex items-center gap-4 pt-6 border-t border-slate-700/80">
                  <img
                    src={currentTestimonial.avatar}
                    alt={currentTestimonial.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-cyan-400 shadow-md"
                  />
                  <div>
                    <h3 className="text-lg font-black text-white tracking-tight">
                      {currentTestimonial.name}
                    </h3>
                    <p className="text-xs font-mono text-cyan-400 font-bold">
                      {currentTestimonial.role}
                    </p>
                    <p className="text-xs font-medium text-slate-400 flex items-center gap-1 mt-0.5">
                      <Building className="w-3.5 h-3.5 text-slate-500" />
                      <span>{currentTestimonial.company}</span>
                    </p>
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
