import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Box, Sparkles, Check, Send, ArrowRight, Layers, Cpu, ShieldCheck, Clock, Zap } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { soundFx } from '../utils/sound';
import { WordByWordReveal } from './WordByWordReveal';
import { AnimatedNumber } from './AnimatedNumber';
import { Hero3DCanvas } from './canvas/Hero3DCanvas';

interface ServicesSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onNavigate }) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES[0].id);

  const selectedService = SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];

  return (
    <section id="services" className="py-28 px-4 sm:px-8 bg-slate-50/80 relative border-t border-slate-200 overflow-hidden">
      
      {/* Background Decorative Gradient Orbs */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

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
              <Sparkles className="w-3.5 h-3.5 text-cyan-500 animate-spin-slow" />
              <span>SECTION 07 // EXPERT SERVICES & OFFERINGS</span>
            </motion.div>

            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
              <WordByWordReveal text="SERVICES & SOLUTIONS" />
            </h2>

            <p className="text-slate-600 text-sm sm:text-base font-medium max-w-2xl">
              End-to-end 3D WebGL graphics, custom GLSL shader pipelines, generative spatial AI integrations, and aerospace telemetry dashboards.
            </p>
          </div>

          {/* Quick SLA Metrics */}
          <div className="flex items-center gap-4 bg-white/90 backdrop-blur-xl p-3.5 rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="text-center px-3 border-r border-slate-200">
              <div className="text-2xl font-black text-cyan-600 font-mono">
                <AnimatedNumber value={60} suffix=" FPS" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">Guaranteed</div>
            </div>
            <div className="text-center px-3 border-r border-slate-200">
              <div className="text-2xl font-black text-indigo-600 font-mono">
                <AnimatedNumber value={2} suffix=" Wks" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">Min Delivery</div>
            </div>
            <div className="text-center px-3">
              <div className="text-2xl font-black text-emerald-600 font-mono">
                <AnimatedNumber value={100} suffix="%" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">Code Quality</div>
            </div>
          </div>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, idx) => {
            const isSelected = service.id === selectedServiceId;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
                onClick={() => {
                  soundFx.playClick();
                  setSelectedServiceId(service.id);
                }}
                onMouseEnter={() => soundFx.playHover()}
                className={`p-6 rounded-3xl transition-all duration-300 cursor-pointer relative overflow-hidden flex flex-col justify-between group ${
                  isSelected
                    ? 'bg-gradient-to-b from-slate-900 to-slate-800 text-white shadow-2xl ring-2 ring-cyan-400'
                    : 'bg-white/80 backdrop-blur-xl border border-slate-200 text-slate-900 hover:bg-white hover:border-cyan-300 shadow-lg'
                }`}
              >
                
                {/* Badge Header */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full ${
                      isSelected
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/30'
                        : 'bg-cyan-50 text-cyan-700 border border-cyan-200'
                    }`}>
                      {service.badge}
                    </span>
                    <Clock className={`w-4 h-4 ${isSelected ? 'text-cyan-400' : 'text-slate-400'}`} />
                  </div>

                  <h3 className={`text-xl font-black tracking-tight ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                    {service.title}
                  </h3>

                  <p className={`text-xs font-medium leading-relaxed ${isSelected ? 'text-slate-300' : 'text-slate-600'}`}>
                    {service.tagline}
                  </p>
                </div>

                {/* Features List */}
                <div className="my-6 space-y-2 border-t border-b py-4 border-slate-200/40">
                  {service.deliverables.slice(0, 3).map((item, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2 text-xs font-medium">
                      <Check className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${isSelected ? 'text-emerald-400' : 'text-emerald-600'}`} />
                      <span className={isSelected ? 'text-slate-200' : 'text-slate-700'}>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Card Footer */}
                <div className="flex items-center justify-between pt-2">
                  <div>
                    <span className={`block text-[10px] font-mono font-bold uppercase ${isSelected ? 'text-slate-400' : 'text-slate-500'}`}>
                      TURNAROUND
                    </span>
                    <span className={`text-xs font-mono font-extrabold ${isSelected ? 'text-cyan-300' : 'text-slate-900'}`}>
                      {service.turnaround}
                    </span>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      soundFx.playClick();
                      onNavigate('contact');
                    }}
                    className={`p-2.5 rounded-full shadow-md cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-400 text-slate-950 hover:bg-cyan-300'
                        : 'bg-slate-900 text-white hover:bg-cyan-600'
                    }`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Detailed Interactive Service 3D Inspection Drawer */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white/90 backdrop-blur-2xl border border-slate-200 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left 3D WebGL Mesh Viewport */}
            <div className="lg:col-span-5 h-64 sm:h-80 rounded-2xl bg-slate-950 border border-slate-800 p-3 relative overflow-hidden shadow-xl">
              <Hero3DCanvas
                params={{
                  geometry: selectedService.meshType,
                  wireframe: false,
                  roughness: 0.2,
                  metalness: 0.5,
                  particleCount: 1200,
                  rotationSpeed: 1,
                  primaryColor: selectedService.color,
                  accentColor: '#7C3AED',
                  glowIntensity: 1.4
                }}
              />
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/90 backdrop-blur-md text-[10px] font-mono font-bold text-cyan-300 border border-cyan-400/30">
                SERVICE 3D SPECIFICATION // {selectedService.meshType.toUpperCase()}
              </div>
            </div>

            {/* Right Service Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="px-3.5 py-1 rounded-full bg-cyan-100 text-cyan-800 font-mono font-bold text-xs">
                  {selectedService.category.toUpperCase()}
                </span>

                <h3 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
                  {selectedService.title}
                </h3>

                <p className="text-slate-600 font-medium text-sm sm:text-base">
                  {selectedService.tagline}
                </p>
              </div>

              {/* Comprehensive Deliverables Checklist */}
              <div className="space-y-3 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h4 className="text-xs font-mono font-bold text-slate-900 uppercase flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  Complete Service Deliverables
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedService.deliverables.map((d, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2 text-xs font-medium text-slate-800">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-6">
                  <div>
                    <span className="block text-[10px] font-mono font-bold text-slate-500 uppercase">
                      ESTIMATED TIMELINE
                    </span>
                    <span className="text-sm font-black text-slate-900 font-mono">
                      {selectedService.turnaround}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono font-bold text-slate-500 uppercase">
                      PRICING TIER
                    </span>
                    <span className="text-sm font-black text-indigo-600 font-mono">
                      {selectedService.priceRange}
                    </span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    soundFx.playClick();
                    onNavigate('contact');
                  }}
                  className="px-6 py-3.5 rounded-full bg-gradient-to-r from-cyan-400 via-cyan-500 to-indigo-600 text-white font-extrabold text-xs tracking-wide shadow-lg hover:shadow-[0_0_25px_rgba(0,229,255,0.4)] transition-all cursor-pointer flex items-center gap-2"
                >
                  <span>BOOK SERVICE CONSULTATION</span>
                  <Send className="w-3.5 h-3.5" />
                </motion.button>
              </div>

            </div>

          </div>
        </div>

      </div>

    </section>
  );
};
