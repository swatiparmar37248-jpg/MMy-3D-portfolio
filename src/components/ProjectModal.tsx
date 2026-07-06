import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Github, CheckCircle2, Cpu, Sparkles, Box, ShieldCheck, Play, Maximize2, Minimize2, Share2, Layers, ChevronLeft, ChevronRight, FileText, Activity } from 'lucide-react';
import { Project } from '../types';
import { Project3DCardCanvas } from './canvas/Project3DCardCanvas';
import { soundFx } from '../utils/sound';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'case-study' | '3d-stage' | 'gallery' | 'tech'>('case-study');
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [selectedGalleryIdx, setSelectedGalleryIdx] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const slides = project.images && project.images.length > 0 ? project.images : ['3D_CANVAS'];

  const handleCopyShare = () => {
    soundFx.playClick();
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-slate-950/80 backdrop-blur-xl overflow-y-auto">
        
        <motion.div
          layout
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className={`relative w-full rounded-3xl bg-white border border-slate-200/90 shadow-2xl overflow-hidden my-auto flex flex-col transition-all duration-300
            ${isFullScreen ? 'max-w-none h-screen max-h-none rounded-none border-none' : 'max-w-5xl max-h-[92vh]'}`}
        >
          {/* Modal Header */}
          <div className="p-5 sm:p-7 bg-slate-950 text-white border-b border-slate-800 flex items-center justify-between gap-4 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span 
                  className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider"
                  style={{ backgroundColor: `${project.color}30`, color: project.color }}
                >
                  {project.category}
                </span>
                <span className="text-xs font-mono font-semibold text-slate-400">
                  {project.subtitle}
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white flex items-center gap-2">
                <span>{project.title}</span>
              </h2>
            </div>

            {/* Header Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyShare}
                className="p-2.5 rounded-2xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer text-xs font-mono font-bold flex items-center gap-1.5"
                title="Share Project"
              >
                <Share2 className="w-4 h-4 text-cyan-400" />
                <span className="hidden sm:inline">{copiedLink ? 'COPIED!' : 'SHARE'}</span>
              </button>

              <button
                onClick={() => {
                  soundFx.playClick();
                  setIsFullScreen(!isFullScreen);
                }}
                className="p-2.5 rounded-2xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                title={isFullScreen ? 'Exit Fullscreen' : 'Fullscreen Mode'}
              >
                {isFullScreen ? <Minimize2 className="w-4 h-4 text-cyan-400" /> : <Maximize2 className="w-4 h-4 text-cyan-400" />}
              </button>

              <button
                onClick={() => {
                  soundFx.playClick();
                  onClose();
                }}
                className="p-2.5 rounded-2xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-red-500/20 hover:border-red-500/50 transition-all cursor-pointer"
                title="Close Showcase"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="px-5 sm:px-8 bg-slate-900 border-b border-slate-800 flex items-center gap-2 sm:gap-6 text-xs sm:text-sm font-bold overflow-x-auto shrink-0">
            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab('case-study');
              }}
              className={`py-3.5 border-b-2 transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'case-study' ? 'border-cyan-400 text-cyan-400 font-extrabold' : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>FULL CASE STUDY</span>
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab('3d-stage');
              }}
              className={`py-3.5 border-b-2 transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                activeTab === '3d-stage' ? 'border-cyan-400 text-cyan-400 font-extrabold' : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Box className="w-4 h-4 text-cyan-400" />
              <span>3D SHADER STAGE</span>
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab('gallery');
              }}
              className={`py-3.5 border-b-2 transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'gallery' ? 'border-cyan-400 text-cyan-400 font-extrabold' : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>SHOWCASE GALLERY ({slides.length})</span>
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab('tech');
              }}
              className={`py-3.5 border-b-2 transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'tech' ? 'border-cyan-400 text-cyan-400 font-extrabold' : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Cpu className="w-4 h-4" />
              <span>ARCHITECTURE & STACK</span>
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6 bg-slate-50/50">
            
            {/* Case Study Tab */}
            {activeTab === 'case-study' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                
                {/* Description Banner */}
                <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-3">
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-cyan-500" />
                    <span>Project Vision & Purpose</span>
                  </h3>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
                    {project.longDescription}
                  </p>
                </div>

                {/* Problem & Solution Grid */}
                {project.caseStudy && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 rounded-2xl bg-red-50/60 border border-red-200/60 space-y-2">
                      <div className="text-xs font-mono font-bold text-red-600 uppercase tracking-wider">
                        CHALLENGE & PROBLEM
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                        {project.caseStudy.problem}
                      </p>
                    </div>

                    <div className="p-6 rounded-2xl bg-emerald-50/60 border border-emerald-200/60 space-y-2">
                      <div className="text-xs font-mono font-bold text-emerald-600 uppercase tracking-wider">
                        ENGINEERED SOLUTION
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                        {project.caseStudy.solution}
                      </p>
                    </div>
                  </div>
                )}

                {/* Key Metrics */}
                <div className="p-6 rounded-2xl bg-slate-950 text-white space-y-4 shadow-xl">
                  <div className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    <span>BENCHMARKS & VERIFIED METRICS</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {project.metrics.map((m, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                        <div className="text-2xl sm:text-3xl font-black text-white mb-1" style={{ color: project.color }}>
                          {m.value}
                        </div>
                        <div className="text-[11px] font-mono text-slate-400 uppercase font-semibold">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technical Innovations */}
                <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-4">
                  <h4 className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
                    Core Technical Accomplishments
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.highlights.map((hl, idx) => (
                      <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2.5 text-xs font-semibold text-slate-800">
                        <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            )}

            {/* 3D Stage Tab */}
            {activeTab === '3d-stage' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div className="relative w-full h-80 sm:h-96 rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center shadow-2xl">
                  <Project3DCardCanvas
                    meshType={project.meshType}
                    color={project.color}
                    secondaryColor={project.secondaryColor}
                    isHovered={true}
                  />
                  <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md text-xs font-mono font-bold text-cyan-400 border border-slate-700 shadow-lg">
                    LIVE SHADER ENGINE // GEOMETRY: {project.meshType.toUpperCase()}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs font-mono font-bold text-slate-900">GPU WebGL Pipeline</div>
                    <div className="text-xs text-slate-500 font-medium">Render Overhead &lt; 2.2ms / 60 FPS Real-time</div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-mono text-xs font-bold border border-emerald-200">
                    ● WEBGPU & GLSL ACTIVE
                  </span>
                </div>
              </motion.div>
            )}

            {/* Gallery Tab */}
            {activeTab === 'gallery' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div className="relative w-full h-80 sm:h-96 rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-xl flex items-center justify-center">
                  {slides[selectedGalleryIdx] === '3D_CANVAS' ? (
                    <div className="w-full h-full relative">
                      <Project3DCardCanvas
                        meshType={project.meshType}
                        color={project.color}
                        secondaryColor={project.secondaryColor}
                        isHovered={true}
                      />
                    </div>
                  ) : (
                    <img
                      src={slides[selectedGalleryIdx]}
                      alt="Gallery preview"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                {/* Thumbnails */}
                <div className="flex items-center gap-3 overflow-x-auto pb-2">
                  {slides.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        soundFx.playClick();
                        setSelectedGalleryIdx(idx);
                      }}
                      className={`w-24 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                        selectedGalleryIdx === idx ? 'border-cyan-400 scale-105 shadow-md' : 'border-slate-300 opacity-60 hover:opacity-100'
                      }`}
                    >
                      {s === '3D_CANVAS' ? (
                        <div className="w-full h-full bg-slate-900 flex items-center justify-center text-[10px] font-mono font-bold text-cyan-400">
                          3D SHADER
                        </div>
                      ) : (
                        <img src={s} alt={`Thumb ${idx}`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Tech Stack Tab */}
            {activeTab === 'tech' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-4">
                  <h4 className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
                    Technologies & Frameworks
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-2 rounded-xl bg-slate-100 text-slate-800 font-mono text-xs font-bold border border-slate-200"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {project.caseStudy?.architecture && (
                  <div className="p-6 rounded-2xl bg-slate-900 text-slate-200 space-y-2 border border-slate-800">
                    <div className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
                      SYSTEM ARCHITECTURE & FLOW
                    </div>
                    <p className="text-xs sm:text-sm font-mono leading-relaxed">
                      {project.caseStudy.architecture}
                    </p>
                  </div>
                )}
              </motion.div>
            )}

          </div>

          {/* Modal Footer Actions */}
          <div className="p-5 sm:p-6 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playClick()}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-400 via-indigo-600 to-purple-600 text-white font-bold text-xs flex items-center gap-2 shadow-lg hover:scale-105 transition-transform"
              >
                <span>OPEN LIVE PREVIEW</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playClick()}
                className="px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-900 hover:text-white text-slate-800 font-bold text-xs flex items-center gap-2 transition-all border border-slate-200"
              >
                <Github className="w-4 h-4" />
                <span>GITHUB REPO</span>
              </a>
            </div>

            <button
              onClick={() => {
                soundFx.playClick();
                onClose();
              }}
              className="text-xs font-mono font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              [ ESC TO CLOSE ]
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
