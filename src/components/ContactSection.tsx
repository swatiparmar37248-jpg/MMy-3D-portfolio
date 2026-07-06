import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import { Send, Mail, Copy, Check, Calendar, MessageSquare, Sparkles, Rocket } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { soundFx } from '../utils/sound';
import { WordByWordReveal } from './WordByWordReveal';

export const ContactSection: React.FC = () => {
  const [inquiryType, setInquiryType] = useState('3D WebGL Application');
  const [budget, setBudget] = useState(35);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const inquiryOptions = [
    '3D WebGL Application',
    'Spatial AI Product',
    'Aerospace Telemetry HUD',
    'Technical Advisory'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playSuccess();

    // Trigger confetti burst
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    setSubmitted(true);
  };

  const handleCopyEmail = () => {
    soundFx.playClick();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-28 px-4 sm:px-8 bg-white relative overflow-hidden">
      
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-gradient-to-tr from-cyan-100/50 via-indigo-100/40 to-purple-100/30 rounded-full blur-[140px] pointer-events-none animate-pulse" />

      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-mono font-bold text-cyan-600 uppercase shadow-sm"
          >
            <Rocket className="w-3.5 h-3.5 animate-bounce text-cyan-500" />
            <span>DIRECT ENGAGEMENT PORTAL</span>
          </motion.div>

          <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
            <WordByWordReveal text="START A PROJECT" />
          </h2>

          <p className="text-slate-600 text-sm sm:text-base font-medium">
            Currently accepting select high-impact 3D engineering contracts, advisory roles, and flagship web builds.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Info & Quick Booking */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xl space-y-6 hover:shadow-[0_20px_50px_rgba(0,229,255,0.15)] transition-all duration-300">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-cyan-600 uppercase">DIRECT EMAIL</span>
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                    <Mail className="w-4 h-4 text-cyan-500 shrink-0" />
                    <span className="truncate">{PERSONAL_INFO.email}</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleCopyEmail}
                    className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-cyan-600 transition-colors shadow-sm cursor-pointer"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </motion.button>
                </div>
              </div>

              <div className="space-y-3">
                <span className="text-xs font-mono font-bold text-slate-800 uppercase">QUICK ACTIONS</span>
                <motion.a
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="w-full py-3.5 rounded-2xl bg-slate-900 text-white font-bold text-xs flex items-center justify-center gap-2 hover:bg-cyan-500 transition-colors shadow-md cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>OPEN IN MAIL CLIENT</span>
                </motion.a>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2 text-xs font-mono text-slate-500">
                <div className="flex items-center justify-between">
                  <span>TIMEZONE:</span>
                  <span className="font-bold text-slate-800">SAN FRANCISCO (PST / UTC-8)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>TYPICAL RESPONSE:</span>
                  <span className="font-bold text-cyan-600">&lt; 4 HOURS</span>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Right Column: High-Tech Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 p-8 rounded-3xl bg-white border border-slate-200/90 shadow-2xl space-y-6"
          >
            
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-slate-900">INQUIRY TRANSMITTED</h3>
                <p className="text-slate-600 text-sm font-medium max-w-md mx-auto">
                  Thank you for reaching out! Your project specifications have been logged. I will review your requirements and respond shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-slate-100 text-slate-800 text-xs font-bold font-mono hover:bg-slate-200 transition-colors"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Inquiry Type Chips */}
                <div className="space-y-2">
                  <label className="text-xs font-mono font-bold text-slate-800 uppercase">
                    1. Select Engagement Type
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {inquiryOptions.map((opt) => (
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        type="button"
                        key={opt}
                        onClick={() => {
                          soundFx.playClick();
                          setInquiryType(opt);
                        }}
                        onMouseEnter={() => soundFx.playHover()}
                        className={`p-3 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                          inquiryType === opt
                            ? 'bg-gradient-to-r from-cyan-400 to-indigo-600 text-white shadow-md'
                            : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {opt}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Estimated Budget Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono font-bold text-slate-800 uppercase">
                    <span>2. Target Project Scope / Budget</span>
                    <span className="text-cyan-600 font-extrabold">${budget}k - ${budget + 25}k+</span>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="100"
                    step="5"
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono font-bold text-slate-700 uppercase">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sarah Connor"
                      className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono font-bold text-slate-700 uppercase">Your Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. sarah@company.com"
                      className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label className="text-xs font-mono font-bold text-slate-700 uppercase">Project Specs & Timeline</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your project goals, 3D requirements, or technical timeline..."
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  onMouseEnter={() => soundFx.playHover()}
                  className="w-full py-4 rounded-full bg-gradient-to-r from-cyan-400 via-cyan-500 to-indigo-600 text-white font-extrabold text-sm tracking-wide shadow-[0_8px_30px_rgba(0,229,255,0.4)] hover:shadow-[0_12px_40px_rgba(0,229,255,0.6)] transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>TRANSMIT PROJECT INQUIRY</span>
                  <Send className="w-4 h-4" />
                </motion.button>

              </form>
            )}

          </motion.div>

        </div>

      </div>
    </section>
  );
};
