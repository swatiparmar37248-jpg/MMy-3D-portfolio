import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar, Language } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills3DGalaxy } from './components/Skills3DGalaxy';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ServicesSection } from './components/ServicesSection';
import { TechStackSection } from './components/TechStackSection';
import { TimelineSection } from './components/TimelineSection';
import { AchievementsSection } from './components/AchievementsSection';
import { EducationSection } from './components/EducationSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BlogsSection } from './components/BlogsSection';
import { FAQSection } from './components/FAQSection';
import { Playground3D } from './components/Playground3D';
import { AIPortfolioAssistant } from './components/AIPortfolioAssistant';
import { ContactSection } from './components/ContactSection';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { CustomCursor } from './components/CustomCursor';
import { LoadingScreen } from './components/LoadingScreen';
import { SearchModal } from './components/SearchModal';
import { BackToTop } from './components/BackToTop';
import { Toast, ToastMessage } from './components/Toast';
import { Project, ThreeCustomizerParams } from './types';
import { soundFx } from './utils/sound';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [fps, setFps] = useState(60);
  const [isMuted, setIsMuted] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [lang, setLang] = useState<Language>('EN');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // 3D Customizer Lab Parameters
  const [customizerParams, setCustomizerParams] = useState<ThreeCustomizerParams>({
    geometry: 'icosahedron',
    wireframe: false,
    roughness: 0.25,
    metalness: 0.1,
    particleCount: 1200,
    rotationSpeed: 1,
    primaryColor: '#00E5FF',
    accentColor: '#7C3AED',
    glowIntensity: 1.2
  });

  // Helper to add toast messages
  const addToast = (title: string, description?: string, type: 'success' | 'info' | 'warning' = 'info') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Scroll Progress and Section Observer
  useEffect(() => {
    const sections = [
      'hero',
      'about',
      'skills',
      'experience',
      'projects',
      'certifications',
      'services',
      'tech-stack',
      'timeline',
      'achievement',
      'education',
      'testimonials',
      'blogs',
      'faq',
      'playground',
      'ai-assistant',
      'contact'
    ];
    
    const handleScroll = () => {
      // Calculate scroll progress percentage
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollProgress(scrolled);

      // Active Section Observer
      const scrollPosition = window.scrollY + 200;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const sectionHeight = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + sectionHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update document title and meta for SEO
  useEffect(() => {
    document.title = "ABHAY KUSHWAHA — Immersive 3D Full-Stack Developer & AI Architect";
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    soundFx.setMuted(nextMuted);
    addToast(nextMuted ? 'Muted Audio FX' : 'Audio FX Enabled', undefined, 'info');
  };

  const handleToggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    addToast(`Switched to ${nextTheme.toUpperCase()} Mode`, 'Dynamic canvas lighting updated.', 'success');
  };

  const handleChangeLang = (newLang: Language) => {
    setLang(newLang);
    addToast(`Language set to ${newLang}`, `Locale dictionary updated for ${newLang}.`, 'success');
  };

  const handleToggleMusic = () => {
    const isPlaying = soundFx.toggleAmbientMusic();
    setIsMusicPlaying(isPlaying);
    addToast(
      isPlaying ? 'Ambient Music ON' : 'Ambient Music OFF',
      isPlaying ? 'Synthesizing low-pass Web Audio pad drone.' : 'Synthesizer stopped.',
      'info'
    );
  };

  return (
    <div className={`min-h-screen font-sans antialiased selection:bg-cyan-400 selection:text-slate-950 transition-colors duration-500 ${
      theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-white text-slate-900'
    }`}>
      
      {/* 1. Loading Screen Preloader */}
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* 2. Interactive Custom Cursor */}
      <CustomCursor />

      {/* 3. Top Reading Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-[9997] bg-slate-200/20 pointer-events-none">
        <motion.div
          className="h-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 shadow-[0_0_10px_#00e5ff]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* 4. HUD Navigation Bar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        fps={fps}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        lang={lang}
        onChangeLang={handleChangeLang}
        onOpenSearch={() => setSearchOpen(true)}
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={handleToggleMusic}
      />

      {/* 5. Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          customizerParams={customizerParams}
          onNavigate={handleNavigate}
          onFpsUpdate={setFps}
        />

        {/* About Me */}
        <About />

        {/* Skills */}
        <Skills3DGalaxy />

        {/* Experience */}
        <ExperienceSection />

        {/* Projects */}
        <ProjectsSection onSelectProject={setSelectedProject} />

        {/* Certifications */}
        <CertificationsSection />

        {/* Services */}
        <ServicesSection onNavigate={handleNavigate} />

        {/* Tech Stack */}
        <TechStackSection />

        {/* Timeline */}
        <TimelineSection />

        {/* Achievements */}
        <AchievementsSection />

        {/* Education */}
        <EducationSection />

        {/* Testimonials */}
        <TestimonialsSection />

        {/* Blogs */}
        <BlogsSection />

        {/* FAQ */}
        <FAQSection onNavigate={handleNavigate} />

        {/* 3D Lab Playground */}
        <Playground3D
          params={customizerParams}
          onChangeParams={setCustomizerParams}
        />

        {/* AI Portfolio Assistant */}
        <AIPortfolioAssistant />

        {/* Contact Section */}
        <ContactSection />

        {/* Newsletter Subscription */}
        <Newsletter onNotifyToast={addToast} />
      </main>

      {/* 6. Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* 7. Floating Back To Top Button */}
      <BackToTop />

      {/* 8. Cmd+K Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProject={setSelectedProject}
        onNavigate={handleNavigate}
      />

      {/* 9. Project Modal Case Study */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* 10. Physical Toast Notifications Container */}
      <Toast toasts={toasts} onRemoveToast={removeToast} />

    </div>
  );
}
