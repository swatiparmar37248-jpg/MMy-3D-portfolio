import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Menu, X, Cpu, Sparkles, Send, Box, Search, Sun, Moon, Globe, Disc, Music } from 'lucide-react';
import { soundFx } from '../utils/sound';

export type Language = 'EN' | 'ES' | 'DE' | 'JA';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  fps: number;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onOpenSearch: () => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  isMuted,
  onToggleMute,
  fps,
  theme,
  onToggleTheme,
  lang,
  onChangeLang,
  onOpenSearch,
  isMusicPlaying,
  onToggleMusic
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'EN', label: 'English', flag: '🇺🇸' },
    { code: 'ES', label: 'Español', flag: '🇪🇸' },
    { code: 'DE', label: 'Deutsch', flag: '🇩🇪' },
    { code: 'JA', label: '日本語', flag: '🇯🇵' }
  ];

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certs' },
    { id: 'services', label: 'Services' },
    { id: 'tech-stack', label: 'Tech Stack' },
    { id: 'timeline', label: 'Roadmap' },
    { id: 'achievement', label: 'Impact' },
    { id: 'education', label: 'Academics' },
    { id: 'testimonials', label: 'Reviews' },
    { id: 'blogs', label: 'Articles' },
    { id: 'faq', label: 'FAQ' },
    { id: 'playground', label: '3D Lab' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleLinkClick = (id: string) => {
    soundFx.playClick();
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', damping: 22, stiffness: 200 }}
      className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 pb-2 transition-all duration-300 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
        
        {/* Logo */}
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleLinkClick('hero')}
          onMouseEnter={() => soundFx.playHover()}
          className={`group flex items-center gap-3 px-3.5 py-2 rounded-full border shadow-md transition-all duration-300 cursor-pointer ${
            theme === 'dark'
              ? 'bg-slate-900/90 border-slate-800 text-white hover:border-cyan-400'
              : 'bg-white/90 border-slate-200 text-slate-900 hover:border-cyan-400'
          }`}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-400 via-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-md group-hover:rotate-[360deg] transition-transform duration-700 ease-in-out">
            <Box className="w-4 h-4 animate-spin-slow" />
          </div>
          <div className="text-left hidden sm:block">
            <span className="block text-[10px] font-mono tracking-widest text-cyan-500 font-bold uppercase">PORTFOLIO // 3D</span>
            <span className="block text-xs sm:text-sm font-extrabold tracking-tight">ABHAY KUSHWAHA</span>
          </div>
        </motion.button>

        {/* Desktop Navigation Links */}
        <nav className={`hidden md:flex items-center gap-1 px-3 py-1.5 rounded-full border shadow-md backdrop-blur-xl ${
          theme === 'dark' ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-200'
        }`}>
          {navItems.slice(0, 8).map((item) => {
            const isActive = activeSection === item.id;
            return (
              <motion.button
                key={item.id}
                whileHover={{ scale: 1.08, y: -1 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => handleLinkClick(item.id)}
                onMouseEnter={() => soundFx.playHover()}
                className={`relative px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? theme === 'dark' ? 'text-white font-bold' : 'text-slate-950 font-bold'
                    : theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 via-indigo-400/20 to-purple-400/20 rounded-full border border-cyan-400/40 shadow-sm"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </motion.button>
            );
          })}
        </nav>

        {/* Right HUD Controls */}
        <div className="flex items-center gap-2">
          
          {/* Search Trigger Button */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => {
              soundFx.playClick();
              onOpenSearch();
            }}
            onMouseEnter={() => soundFx.playHover()}
            className={`p-2.5 rounded-full border shadow-sm transition-all cursor-pointer flex items-center gap-2 text-xs font-mono font-bold ${
              theme === 'dark'
                ? 'bg-slate-900/90 border-slate-800 text-slate-300 hover:text-cyan-400'
                : 'bg-white/90 border-slate-200 text-slate-700 hover:text-cyan-600'
            }`}
            title="Search Projects & Skills (Cmd + K)"
          >
            <Search className="w-4 h-4 text-cyan-400" />
            <span className="hidden xl:inline text-[10px] text-slate-400">CMD+K</span>
          </motion.button>

          {/* Theme Switcher */}
          <motion.button
            whileHover={{ scale: 1.08, rotate: 15 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => {
              soundFx.playClick();
              onToggleTheme();
            }}
            onMouseEnter={() => soundFx.playHover()}
            className={`p-2.5 rounded-full border shadow-sm transition-all cursor-pointer ${
              theme === 'dark'
                ? 'bg-slate-900/90 border-slate-800 text-amber-400 hover:border-amber-400'
                : 'bg-white/90 border-slate-200 text-slate-800 hover:border-indigo-400'
            }`}
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </motion.button>

          {/* Language Switcher */}
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                soundFx.playClick();
                setLangMenuOpen(!langMenuOpen);
              }}
              onMouseEnter={() => soundFx.playHover()}
              className={`px-3 py-2 rounded-full border shadow-sm transition-all cursor-pointer flex items-center gap-1.5 text-xs font-mono font-bold ${
                theme === 'dark'
                  ? 'bg-slate-900/90 border-slate-800 text-white'
                  : 'bg-white/90 border-slate-200 text-slate-800'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>{lang}</span>
            </motion.button>

            {langMenuOpen && (
              <div className={`absolute right-0 mt-2 w-32 rounded-2xl border shadow-xl p-1.5 space-y-1 ${
                theme === 'dark' ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
              }`}>
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      soundFx.playClick();
                      onChangeLang(l.code);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full px-3 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center justify-between transition-colors cursor-pointer ${
                      lang === l.code ? 'bg-cyan-500 text-white' : 'hover:bg-slate-800/20'
                    }`}
                  >
                    <span>{l.flag} {l.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Music Toggle */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => {
              soundFx.playClick();
              onToggleMusic();
            }}
            onMouseEnter={() => soundFx.playHover()}
            className={`px-3 py-2 rounded-full border shadow-sm transition-all cursor-pointer flex items-center gap-1.5 text-xs font-mono font-bold ${
              isMusicPlaying
                ? 'bg-gradient-to-r from-cyan-400 to-indigo-600 text-white border-cyan-400 shadow-[0_0_15px_rgba(0,229,255,0.4)]'
                : theme === 'dark'
                  ? 'bg-slate-900/90 border-slate-800 text-slate-400 hover:text-white'
                  : 'bg-white/90 border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
            title="Toggle Ambient Sci-Fi Synth Music"
          >
            <Disc className={`w-3.5 h-3.5 ${isMusicPlaying ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">{isMusicPlaying ? 'SYNTH ON' : 'MUSIC'}</span>
          </motion.button>

          {/* Sound FX Toggle */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => {
              soundFx.playClick();
              onToggleMute();
            }}
            onMouseEnter={() => soundFx.playHover()}
            className={`p-2.5 rounded-full border shadow-sm transition-all cursor-pointer ${
              theme === 'dark'
                ? 'bg-slate-900/90 border-slate-800 text-slate-300'
                : 'bg-white/90 border-slate-200 text-slate-700'
            }`}
            title={isMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-slate-500" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
          </motion.button>

          {/* CTA Button */}
          <motion.button
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => handleLinkClick('contact')}
            onMouseEnter={() => soundFx.playHover()}
            className="hidden lg:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-cyan-400 via-cyan-500 to-indigo-600 text-white text-xs font-bold tracking-wide shadow-md hover:shadow-cyan-500/40 transition-all cursor-pointer"
          >
            <span>HIRE ME</span>
            <Send className="w-3.5 h-3.5" />
          </motion.button>

          {/* Mobile Menu Trigger Button */}
          <button
            onClick={() => {
              soundFx.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="p-2.5 rounded-full bg-slate-900 text-white shadow-md md:hidden"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>

      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={`md:hidden mt-3 max-w-7xl mx-auto rounded-3xl border p-6 shadow-2xl pointer-events-auto ${
              theme === 'dark' ? 'bg-slate-900/95 border-slate-800 text-white' : 'bg-white/95 border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800/20">
              <div className="flex items-center gap-2 text-xs font-mono font-bold">
                <Cpu className="w-4 h-4 text-cyan-500" />
                <span>3D PORTFOLIO HUD</span>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-mono font-bold">
                ● ONLINE ({fps || 60} FPS)
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`px-4 py-3 rounded-2xl text-left text-xs font-bold transition-all ${
                    activeSection === item.id
                      ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md'
                      : 'bg-slate-800/10 hover:bg-slate-800/30'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => handleLinkClick('contact')}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-600 text-white font-bold text-sm text-center shadow-lg"
            >
              LAUNCH PROJECT INQUIRY
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
