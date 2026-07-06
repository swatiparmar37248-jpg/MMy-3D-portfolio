import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Github,
  Linkedin,
  Instagram,
  Youtube,
  ArrowDownRight,
  Send,
  Download,
  Sparkles,
  Bot,
  Box,
  CheckCircle2,
  Rocket
} from 'lucide-react';
import { Hero3DCanvas } from './canvas/Hero3DCanvas';
import { ThreeCustomizerParams } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { soundFx } from '../utils/sound';

interface HeroProps {
  customizerParams: ThreeCustomizerParams;
  onNavigate: (sectionId: string) => void;
  onFpsUpdate: (fps: number) => void;
}

const ROLES = [
  'Full Stack Developer',
  'UI Designer',
  'AI Creator',
  'Content Creator'
];

export const Hero: React.FC<HeroProps> = ({ customizerParams, onNavigate, onFpsUpdate }) => {
  // --- TYPEWRITER SUBTITLE LOGIC ---
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = ROLES[roleIndex];
    let typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && currentText === fullText) {
      typingSpeed = 2000; // Pause at end
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
      typingSpeed = 400;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && currentText !== fullText) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
      } else if (isDeleting && currentText !== '') {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      } else if (!isDeleting && currentText === fullText) {
        setIsDeleting(true);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex]);

  // --- MAGNETIC BUTTON & RIPPLE LOGIC ---
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number; buttonId: string }[]>([]);

  const triggerRipple = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>, buttonId: string) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev, { id, x, y, buttonId }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 700);
  };

  // Magnetic tilt handler
  const handleMagneticMove = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate3d(${x * 0.25}px, ${y * 0.25}px, 0px) rotateX(${-y * 0.15}deg) rotateY(${x * 0.15}deg)`;
  };

  const handleMagneticLeave = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    const btn = e.currentTarget;
    btn.style.transform = `translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg)`;
  };

  // --- DOWNLOAD RESUME HANDLER ---
  const [resumeDownloaded, setResumeDownloaded] = useState(false);
  const handleDownloadResume = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerRipple(e, 'resume');
    soundFx.playSuccess();
    setResumeDownloaded(true);

    // Create virtual download anchor for resume PDF
    const dummyContent = `ABHAY KUSHWAHA - RESUME
Full Stack Developer | UI Designer | AI Creator | Content Creator
Email: abhay.kushwaha.dev@gmail.com
Website: https://ai.studio/build

Summary:
Full Stack Developer, UI Designer, AI Creator, and Content Creator building zero-latency 3D WebGL experiences, scalable React/Node applications, and generative AI systems.

Core Skills:
- Frontend: React 19, Three.js, WebGL/GLSL, TypeScript, GSAP, Tailwind CSS
- Backend: Node.js, Express, Python, Gemini AI SDK, WebSockets
- Design: Figma, UI/UX Systems, Spatial Interfaces, Glassmorphism
`;
    const blob = new Blob([dummyContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Abhay_Kushwaha_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setTimeout(() => setResumeDownloaded(false), 3000);
  };

  const socialLinks = [
    { name: 'GitHub', href: PERSONAL_INFO.github, icon: Github, color: 'hover:text-cyan-400 hover:border-cyan-400' },
    { name: 'LinkedIn', href: PERSONAL_INFO.linkedin, icon: Linkedin, color: 'hover:text-blue-500 hover:border-blue-500' },
    { name: 'Instagram', href: PERSONAL_INFO.instagram, icon: Instagram, color: 'hover:text-pink-500 hover:border-pink-500' },
    { name: 'YouTube', href: PERSONAL_INFO.youtube, icon: Youtube, color: 'hover:text-red-500 hover:border-red-500' }
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full pt-28 pb-16 px-4 sm:px-8 flex items-center justify-center overflow-hidden bg-white selection:bg-cyan-400 selection:text-slate-950"
    >
      {/* Soft Radial Backlight Gradients */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-cyan-200/40 via-indigo-200/30 to-purple-200/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-[500px] h-[500px] bg-cyan-100/50 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Grid Layout */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        
        {/* Left Column: Headline, Subtitle, Buttons, Social Dock */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-6 space-y-8 text-left"
        >
          {/* Status Pill Badge */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-100/90 border border-slate-200/90 shadow-sm backdrop-blur-md">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
            </span>
            <span className="text-xs font-mono font-bold tracking-wider text-slate-800 uppercase">
              PORTFOLIO // 3D EXPERIENCE
            </span>
            <span className="text-slate-300">|</span>
            <span className="text-xs font-bold text-cyan-600 flex items-center gap-1">
              <Rocket className="w-3.5 h-3.5" /> CREATIVE ARCHITECT
            </span>
          </div>

          {/* Large Heading */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-950 tracking-tight leading-[1.05]">
              Hi, I'm <br />
              <span className="bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
                Abhay Kushwaha
              </span>
            </h1>

            {/* Subtitle with Typing Animation */}
            <div className="pt-2 flex items-center gap-2 text-xl sm:text-2xl font-bold font-mono text-slate-800 min-h-[48px]">
              <span className="text-cyan-500 font-bold">&gt;</span>
              <span className="text-slate-900 border-b-2 border-cyan-400 pb-0.5">
                {currentText}
              </span>
              <span className="w-2.5 h-6 bg-cyan-500 animate-pulse rounded-xs inline-block" />
            </div>

            <p className="text-base sm:text-lg text-slate-600 font-medium max-w-xl leading-relaxed pt-1">
              {PERSONAL_INFO.tagline}
            </p>
          </div>

          {/* 3D Interactive Buttons with Glow, Ripple, and Magnetic Effect */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            
            {/* Button 1: View Portfolio */}
            <button
              onClick={(e) => {
                triggerRipple(e, 'view-portfolio');
                soundFx.playWarp();
                onNavigate('projects');
              }}
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
              onMouseEnter={() => soundFx.playHover()}
              className="relative overflow-hidden px-8 py-4 rounded-full bg-gradient-to-r from-cyan-400 via-cyan-500 to-indigo-600 text-white font-extrabold text-sm tracking-wide shadow-[0_10px_35px_rgba(0,229,255,0.4)] hover:shadow-[0_0_40px_rgba(0,229,255,0.7)] transition-all duration-300 cursor-pointer flex items-center gap-2 group border border-cyan-300/50"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <span>VIEW PORTFOLIO</span>
              <ArrowDownRight className="w-4 h-4 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />

              {/* Ripples */}
              {ripples
                .filter((r) => r.buttonId === 'view-portfolio')
                .map((r) => (
                  <span
                    key={r.id}
                    className="absolute rounded-full bg-white/40 pointer-events-none animate-ping"
                    style={{
                      left: r.x - 20,
                      top: r.y - 20,
                      width: 40,
                      height: 40
                    }}
                  />
                ))}
            </button>

            {/* Button 2: Hire Me */}
            <button
              onClick={(e) => {
                triggerRipple(e, 'hire-me');
                soundFx.playClick();
                onNavigate('contact');
              }}
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
              onMouseEnter={() => soundFx.playHover()}
              className="relative overflow-hidden px-7 py-4 rounded-full bg-slate-900 text-white font-extrabold text-sm tracking-wide shadow-[0_10px_30px_rgba(15,23,42,0.25)] hover:shadow-[0_0_35px_rgba(124,58,237,0.5)] hover:bg-slate-950 transition-all duration-300 cursor-pointer flex items-center gap-2 border border-slate-800"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Send className="w-4 h-4 text-cyan-400" />
              <span>HIRE ME</span>

              {ripples
                .filter((r) => r.buttonId === 'hire-me')
                .map((r) => (
                  <span
                    key={r.id}
                    className="absolute rounded-full bg-cyan-400/50 pointer-events-none animate-ping"
                    style={{
                      left: r.x - 20,
                      top: r.y - 20,
                      width: 40,
                      height: 40
                    }}
                  />
                ))}
            </button>

            {/* Button 3: Download Resume */}
            <button
              onClick={handleDownloadResume}
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
              onMouseEnter={() => soundFx.playHover()}
              className="relative overflow-hidden px-6 py-4 rounded-full bg-white border-2 border-slate-200 text-slate-900 font-bold text-xs font-mono tracking-wider shadow-md hover:border-cyan-400 hover:text-cyan-600 hover:shadow-[0_0_25px_rgba(0,229,255,0.4)] transition-all duration-300 cursor-pointer flex items-center gap-2"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {resumeDownloaded ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span className="text-emerald-600 font-bold">RESUME DOWNLOADED</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-cyan-500" />
                  <span>DOWNLOAD RESUME</span>
                </>
              )}

              {ripples
                .filter((r) => r.buttonId === 'resume')
                .map((r) => (
                  <span
                    key={r.id}
                    className="absolute rounded-full bg-indigo-500/30 pointer-events-none animate-ping"
                    style={{
                      left: r.x - 20,
                      top: r.y - 20,
                      width: 40,
                      height: 40
                    }}
                  />
                ))}
            </button>

          </div>

          {/* Floating Social Icons Dock */}
          <div className="pt-4 space-y-2">
            <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest block">
              // CONNECT WITH ABHAY
            </span>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={() => soundFx.playHover()}
                    className={`p-3.5 rounded-2xl bg-white border border-slate-200/90 text-slate-700 shadow-sm ${social.color} hover:shadow-lg hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer`}
                    title={social.name}
                  >
                    <IconComponent className="w-5 h-5 group-hover:rotate-[360deg] transition-transform duration-700 ease-in-out" />
                  </a>
                );
              })}
            </div>
          </div>

        </motion.div>

        {/* Right Column: Realistic 3D Avatar & Canvas Viewport */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.15 }}
          className="lg:col-span-6 relative"
        >
          {/* Glass Card Container */}
          <div className="relative rounded-3xl bg-white/75 backdrop-blur-2xl border border-slate-200/90 p-4 sm:p-5 shadow-[0_20px_60px_rgba(0,0,0,0.06)] hover:shadow-[0_25px_70px_rgba(0,229,255,0.2)] transition-all duration-500 group">
            
            {/* Top HUD bar */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-100 text-xs font-mono text-slate-500 mb-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="font-extrabold text-slate-900">REALTIME 3D AVATAR: ABHAY</span>
              </div>
              <div className="flex items-center gap-1 text-cyan-600 font-bold">
                <Bot className="w-3.5 h-3.5" />
                <span>3D VIEWPORT</span>
              </div>
            </div>

            {/* 3D Canvas rendering Avatar + Background + Shapes */}
            <div className="h-[460px] sm:h-[540px] w-full rounded-2xl bg-gradient-to-b from-slate-900/5 via-slate-50 to-indigo-50/20 overflow-hidden relative border border-slate-100">
              <Hero3DCanvas params={customizerParams} onFpsUpdate={onFpsUpdate} />
            </div>

            {/* Bottom HUD info bar */}
            <div className="mt-3 flex flex-wrap items-center justify-between px-3 text-[11px] font-mono text-slate-500 gap-2">
              <span className="flex items-center gap-1 text-slate-700 font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
                BREATHING • BLINKING • HEAD TRACKING
              </span>
              <span className="text-cyan-600 font-bold uppercase">
                LIGHTING FOLLOWS CURSOR
              </span>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
