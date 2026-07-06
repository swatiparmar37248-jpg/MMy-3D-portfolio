import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Github, Linkedin, Twitter, Box, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { soundFx } from '../utils/sound';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles', hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' PST');
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="bg-slate-950 text-white pt-20 pb-12 px-4 sm:px-8 border-t border-slate-800 relative overflow-hidden">
      
      {/* Subtle top cyan light beam */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#00e5ff]" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        
        {/* Top Row: Brand & Live Clock */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-12 border-b border-slate-800">
          
          <div className="space-y-2">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-600 flex items-center justify-center text-white font-black text-sm shadow-md group-hover:rotate-[360deg] transition-transform duration-700">
                <Box className="w-4.5 h-4.5" />
              </div>
              <span className="text-xl font-black tracking-tight text-white group-hover:text-cyan-400 transition-colors">{PERSONAL_INFO.name.toUpperCase()}</span>
            </div>
            <p className="text-slate-400 text-xs font-mono max-w-md">
              Full Stack Developer, UI Designer, AI Creator & Content Creator. Built with React 19, Three.js WebGL, and Gemini AI.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-xs font-mono font-bold text-slate-300 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>SAN FRANCISCO: {time}</span>
            </div>

            <motion.button
              whileHover={{ scale: 1.15, y: -3 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                soundFx.playClick();
                onNavigate('hero');
              }}
              onMouseEnter={() => soundFx.playHover()}
              className="p-3.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-400 transition-colors cursor-pointer shadow-md"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          </div>

        </div>

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            © {new Date().getFullYear()} {PERSONAL_INFO.name.toUpperCase()}. ALL RIGHTS RESERVED.
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <motion.a
              whileHover={{ scale: 1.1, rotate: 6, color: '#00E5FF' }}
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Github className="w-4 h-4" />
              <span>GITHUB</span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.1, rotate: -6, color: '#00E5FF' }}
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Linkedin className="w-4 h-4" />
              <span>LINKEDIN</span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.1, rotate: 6, color: '#00E5FF' }}
              href={PERSONAL_INFO.instagram}
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span>INSTAGRAM</span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.1, rotate: -6, color: '#00E5FF' }}
              href={PERSONAL_INFO.youtube}
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span>YOUTUBE</span>
            </motion.a>
          </div>
        </div>

      </div>
    </footer>
  );
};
