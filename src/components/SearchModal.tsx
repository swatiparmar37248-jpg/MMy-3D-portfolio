import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Box, ExternalLink, ArrowRight, Code2, Award, FileText, Briefcase } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { soundFx } from '../utils/sound';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  onNavigate: (sectionId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProject,
  onNavigate
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        soundFx.playClick();
        isOpen ? onClose() : null;
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredProjects = PROJECTS.filter(p =>
    p.title.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase()) ||
    p.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
  );

  const quickLinks = [
    { label: '3D Projects', section: 'projects', icon: <Box className="w-4 h-4 text-cyan-400" /> },
    { label: '3D Skills Galaxy', section: 'skills', icon: <Code2 className="w-4 h-4 text-purple-400" /> },
    { label: 'Experience & Career', section: 'experience', icon: <Briefcase className="w-4 h-4 text-emerald-400" /> },
    { label: 'Articles & Insights', section: 'blogs', icon: <FileText className="w-4 h-4 text-amber-400" /> },
    { label: 'Certifications', section: 'certifications', icon: <Award className="w-4 h-4 text-blue-400" /> }
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9998] flex items-start justify-center pt-20 px-4 bg-slate-950/80 backdrop-blur-md">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 280 }}
          className="w-full max-w-2xl rounded-3xl bg-slate-900 border border-slate-800 text-white shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Search Input Bar */}
          <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center gap-3 bg-slate-950">
            <Search className="w-5 h-5 text-cyan-400 shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 3D projects, tech stack, skills, articles... (Cmd + K)"
              className="w-full bg-transparent text-sm sm:text-base text-white placeholder-slate-500 focus:outline-none font-mono"
            />
            <button
              onClick={() => {
                soundFx.playClick();
                onClose();
              }}
              className="p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Results Area */}
          <div className="p-5 overflow-y-auto max-h-[60vh] space-y-6">
            
            {/* Quick Navigation Shortcut */}
            {!query && (
              <div className="space-y-3">
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                  QUICK NAVIGATION SHORTCUTS
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {quickLinks.map((link) => (
                    <button
                      key={link.section}
                      onClick={() => {
                        soundFx.playClick();
                        onNavigate(link.section);
                        onClose();
                      }}
                      className="p-3 rounded-2xl bg-slate-950 border border-slate-800/80 hover:border-cyan-500/50 hover:bg-slate-800/60 transition-all flex items-center justify-between text-left cursor-pointer group"
                    >
                      <div className="flex items-center gap-2.5 text-xs font-bold text-slate-200">
                        {link.icon}
                        <span>{link.label}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Project Search Results */}
            <div className="space-y-3">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                MATCHING PROJECTS ({filteredProjects.length})
              </span>

              {filteredProjects.length === 0 ? (
                <div className="p-6 text-center text-xs font-mono text-slate-500">
                  No matching projects found for "{query}".
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredProjects.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => {
                        soundFx.playWarp();
                        onSelectProject(p);
                        onClose();
                      }}
                      className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-400/80 transition-all cursor-pointer flex items-center justify-between gap-4 group"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span
                            className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase"
                            style={{ backgroundColor: `${p.color}30`, color: p.color }}
                          >
                            {p.category}
                          </span>
                          <span className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors">
                            {p.title}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 line-clamp-1">{p.description}</p>
                      </div>

                      <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 shrink-0" />
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Footer Keyboard Hints */}
          <div className="p-3 bg-slate-950 border-t border-slate-800 text-[10px] font-mono text-slate-500 flex items-center justify-between">
            <span>PRESS [ESC] TO EXIT</span>
            <span>PRESS [CMD + K] ANYTIME</span>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
