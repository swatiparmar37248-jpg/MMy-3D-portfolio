import React, { useState, useRef, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight, Sparkles, Layers, FileText } from 'lucide-react';
import { Project } from '../types';
import { Project3DCardCanvas } from './canvas/Project3DCardCanvas';
import { soundFx } from '../utils/sound';

interface Project3DCardProps {
  project: Project;
  onSelectProject: (project: Project) => void;
  isHovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export const Project3DCard: React.FC<Project3DCardProps> = ({
  project,
  onSelectProject,
  isHovered,
  onMouseEnter,
  onMouseLeave
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });

  const slides = project.images && project.images.length > 0 
    ? project.images 
    : ['3D_CANVAS'];

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Tilt ranges
    const rotX = -((y - centerY) / centerY) * 12;
    const rotY = ((x - centerX) / centerX) * 12;

    setRotateX(rotX);
    setRotateY(rotY);

    // Specular glare position in percentage
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;
    setGlarePos({ x: glareX, y: glareY });
  };

  const handleMouseLeaveCard = () => {
    setRotateX(0);
    setRotateY(0);
    setGlarePos({ x: 50, y: 50 });
    onMouseLeave();
  };

  const nextSlide = (e: MouseEvent) => {
    e.stopPropagation();
    soundFx.playClick();
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = (e: MouseEvent) => {
    e.stopPropagation();
    soundFx.playClick();
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={handleMouseLeaveCard}
      onClick={() => {
        soundFx.playWarp();
        onSelectProject(project);
      }}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1200px',
        transform: `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
      }}
      className={`group relative rounded-3xl bg-white border transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer p-6 sm:p-8
        ${isHovered 
          ? 'border-cyan-400/80 shadow-[0_20px_60px_rgba(0,229,255,0.22)] -translate-y-2' 
          : 'border-slate-200/90 shadow-[0_10px_35px_rgba(0,0,0,0.04)]'
        }`}
    >
      {/* Glow Border Effect */}
      <div 
        className={`absolute -inset-[1px] rounded-3xl pointer-events-none transition-opacity duration-500 bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 z-0
          ${isHovered ? 'opacity-40 blur-sm' : 'opacity-0'}`}
      />

      {/* Mouse Specular Reflection Glare */}
      <div
        className="absolute inset-0 z-10 pointer-events-none rounded-3xl transition-opacity duration-300"
        style={{
          opacity: isHovered ? 0.85 : 0,
          background: `radial-gradient(600px circle at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.45), transparent 60%)`,
        }}
      />

      {/* Card Inner Content Wrapper */}
      <div className="relative z-20 flex flex-col justify-between h-full space-y-6">
        
        {/* Top Header & Title */}
        <div>
          <div className="flex items-center justify-between gap-4 mb-3">
            <span
              className="px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider shadow-sm flex items-center gap-1.5"
              style={{ backgroundColor: `${project.color}15`, color: project.color }}
            >
              <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: project.color }} />
              {project.category}
            </span>
            <span className="text-xs font-mono font-semibold text-slate-500 bg-slate-100/80 px-2.5 py-1 rounded-md">
              {project.subtitle}
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-black text-slate-950 mb-2.5 group-hover:text-cyan-600 transition-colors tracking-tight">
            {project.title}
          </h3>

          <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed mb-4">
            {project.description}
          </p>

          {/* Image Slider / Interactive Viewport */}
          <div 
            className="relative w-full h-60 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden group/slider my-2 shadow-inner"
            onClick={(e) => e.stopPropagation()} // Keep slider interactions contained
          >
            <AnimatePresence mode="wait">
              {slides[currentSlide] === '3D_CANVAS' ? (
                <motion.div
                  key="3d-canvas"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full relative"
                >
                  <Project3DCardCanvas
                    meshType={project.meshType}
                    color={project.color}
                    secondaryColor={project.secondaryColor}
                    isHovered={isHovered}
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700/80 text-[10px] font-mono font-bold text-cyan-400 shadow-sm pointer-events-none flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 animate-spin-slow" />
                    <span>INTERACTIVE SHADER VIEWPORT</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={slides[currentSlide]}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full relative overflow-hidden"
                >
                  <img
                    src={slides[currentSlide]}
                    alt={`${project.title} preview slide ${currentSlide + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-slate-900/80 backdrop-blur-md text-[10px] font-mono font-semibold text-slate-200">
                    SLIDE {currentSlide + 1} OF {slides.length}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Hover Zoom Indicator */}
            <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700/80 text-[10px] font-mono font-medium text-slate-300 shadow-sm pointer-events-none opacity-0 group-hover/slider:opacity-100 transition-opacity">
              HOVER ZOOM ACTIVE
            </div>

            {/* Slider Navigation Arrows */}
            {slides.length > 1 && (
              <>
                <button
                  onClick={prevSlide}
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/70 text-white border border-slate-700 hover:bg-cyan-500 hover:border-cyan-400 transition-all opacity-0 group-hover/slider:opacity-100 cursor-pointer shadow-lg z-30"
                  title="Previous Slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/70 text-white border border-slate-700 hover:bg-cyan-500 hover:border-cyan-400 transition-all opacity-0 group-hover/slider:opacity-100 cursor-pointer shadow-lg z-30"
                  title="Next Slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}

            {/* Slide Dot Indicators */}
            {slides.length > 1 && (
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-30 bg-slate-950/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-slate-800">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => {
                      e.stopPropagation();
                      soundFx.playClick();
                      setCurrentSlide(idx);
                    }}
                    className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                      currentSlide === idx ? 'w-5 bg-cyan-400' : 'bg-slate-500 hover:bg-slate-300'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Highlights */}
          <div className="space-y-1.5 my-4">
            {project.highlights.slice(0, 2).map((hl, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-500 shrink-0 mt-0.5" />
                <span>{hl}</span>
              </div>
            ))}
          </div>

          {/* Tech Stack Pills */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
              TECH STACK
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-mono font-semibold hover:bg-cyan-50 hover:text-cyan-700 transition-colors border border-slate-200/60"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Card Action Bar & Links */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
          
          {/* Quick Links: Live Preview & GitHub */}
          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => soundFx.playClick()}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-cyan-500 hover:text-white text-slate-700 font-bold text-xs flex items-center gap-1 transition-all shadow-sm border border-slate-200/80 hover:border-cyan-400"
              title="Live Preview"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline font-mono">Live Demo</span>
            </a>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => soundFx.playClick()}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-900 hover:text-white text-slate-700 font-bold text-xs flex items-center gap-1 transition-all shadow-sm border border-slate-200/80"
              title="GitHub Repository"
            >
              <Github className="w-3.5 h-3.5" />
              <span className="hidden sm:inline font-mono">GitHub</span>
            </a>
          </div>

          {/* Case Study Trigger Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              soundFx.playWarp();
              onSelectProject(project);
            }}
            className="px-4 py-2.5 rounded-2xl bg-slate-950 hover:bg-cyan-600 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-md cursor-pointer hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] border border-slate-900"
          >
            <FileText className="w-3.5 h-3.5 text-cyan-400" />
            <span>CASE STUDY</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.button>
        </div>

      </div>
    </motion.div>
  );
};
