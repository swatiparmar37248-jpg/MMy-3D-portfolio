import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Award, ExternalLink, Copy, Check, Sparkles, Box, Cpu, CheckCircle2 } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { soundFx } from '../utils/sound';
import { WordByWordReveal } from './WordByWordReveal';
import { AnimatedNumber } from './AnimatedNumber';
import { Hero3DCanvas } from './canvas/Hero3DCanvas';

export const CertificationsSection: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyCredential = (credId: string) => {
    soundFx.playClick();
    navigator.clipboard.writeText(credId);
    setCopiedId(credId);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <section id="certifications" className="py-28 px-4 sm:px-8 bg-slate-900 text-white relative border-t border-slate-800 overflow-hidden">
      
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
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>SECTION 06 // CERTIFICATIONS & CREDENTIALS</span>
            </motion.div>

            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              <WordByWordReveal text="VERIFIED CERTIFICATIONS" />
            </h2>

            <p className="text-slate-400 text-sm sm:text-base font-medium max-w-2xl">
              Industry certifications in AWS Cloud Architecture, Google Cloud & AI Engineering, Three.js WebGL graphics, and NVIDIA CUDA GPU acceleration.
            </p>
          </div>

          {/* Quick Stats Pill */}
          <div className="flex items-center gap-4 bg-slate-800/80 backdrop-blur-xl p-3.5 rounded-2xl border border-slate-700/80 shadow-lg">
            <div className="text-center px-3 border-r border-slate-700">
              <div className="text-2xl font-black text-cyan-400 font-mono">
                <AnimatedNumber value={4} suffix=" Core" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-400 uppercase">Certifications</div>
            </div>
            <div className="text-center px-3 border-r border-slate-700">
              <div className="text-2xl font-black text-emerald-400 font-mono">
                <AnimatedNumber value={100} suffix="%" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-400 uppercase">Verified</div>
            </div>
            <div className="text-center px-3">
              <div className="text-2xl font-black text-amber-400 font-mono">
                <AnimatedNumber value={2026} prefix="" />
              </div>
              <div className="text-[10px] font-mono font-bold text-slate-400 uppercase">Valid Thru</div>
            </div>
          </div>
        </div>

        {/* 3D Interactive Certification Canvas Header */}
        <div className="rounded-3xl bg-slate-950/80 border border-slate-800 p-4 shadow-2xl relative overflow-hidden h-48 sm:h-56">
          <Hero3DCanvas
            params={{
              geometry: 'torusKnot',
              wireframe: true,
              roughness: 0.1,
              metalness: 0.8,
              particleCount: 1000,
              rotationSpeed: 0.6,
              primaryColor: '#00E5FF',
              accentColor: '#FF9900',
              glowIntensity: 1.5
            }}
          />
          <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-xs font-mono font-bold text-cyan-400 border border-cyan-500/30 shadow-md">
            HOLOGRAM CREDENTIALS VAULT // REAL-TIME WEBGL
          </div>
          <div className="absolute bottom-4 right-4 px-3.5 py-1.5 rounded-full bg-emerald-500/20 backdrop-blur-md text-xs font-mono font-bold text-emerald-400 border border-emerald-500/40 shadow-md flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>CRYPTOGRAPHICALLY VERIFIED</span>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className="p-8 rounded-3xl bg-slate-800/60 backdrop-blur-2xl border border-slate-700/80 shadow-2xl hover:border-cyan-400/50 hover:shadow-[0_20px_50px_rgba(0,229,255,0.15)] transition-all duration-300 relative overflow-hidden group flex flex-col justify-between"
            >
              
              {/* Glowing Top Gradient Line */}
              <div
                className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r"
                style={{
                  backgroundImage: `linear-gradient(to right, ${cert.badgeColor}, #00E5FF, #7C3AED)`
                }}
              />

              {/* Card Header */}
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300"
                      style={{ backgroundColor: `${cert.badgeColor}20`, border: `1px solid ${cert.badgeColor}` }}
                    >
                      {cert.iconName === 'ShieldCheck' && <ShieldCheck className="w-6 h-6" style={{ color: cert.badgeColor }} />}
                      {cert.iconName === 'Award' && <Award className="w-6 h-6" style={{ color: cert.badgeColor }} />}
                      {cert.iconName === 'Box' && <Box className="w-6 h-6" style={{ color: cert.badgeColor }} />}
                      {cert.iconName === 'Cpu' && <Cpu className="w-6 h-6" style={{ color: cert.badgeColor }} />}
                    </div>
                    <div>
                      <span className="text-xs font-mono font-bold text-slate-400 uppercase block">
                        {cert.issuer}
                      </span>
                      <span className="text-xs font-mono text-cyan-400 font-bold">
                        ISSUED: {cert.issueDate}
                      </span>
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-mono font-bold text-[11px] border border-emerald-500/30">
                    VERIFIED
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                  {cert.title}
                </h3>

                <p className="text-slate-300 text-sm font-medium leading-relaxed">
                  {cert.description}
                </p>

                {/* Skills Chips */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700 text-slate-300 text-xs font-mono font-bold"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-6 mt-6 border-t border-slate-700/80 flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => handleCopyCredential(cert.credentialId)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-slate-300 hover:text-white hover:border-slate-500 transition-all cursor-pointer"
                >
                  {copiedId === cert.credentialId ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-bold">COPIED ID!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-cyan-400" />
                      <span>ID: {cert.credentialId}</span>
                    </>
                  )}
                </button>

                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold text-xs shadow-md hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-all cursor-pointer"
                >
                  <span>VERIFY CREDENTIAL</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

    </section>
  );
};
