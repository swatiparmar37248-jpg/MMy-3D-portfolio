import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Sparkles, Heart, Clock, ExternalLink, X, Tag, User } from 'lucide-react';
import { BLOGS } from '../data/portfolioData';
import { soundFx } from '../utils/sound';
import { WordByWordReveal } from './WordByWordReveal';
import { AnimatedNumber } from './AnimatedNumber';
import { Hero3DCanvas } from './canvas/Hero3DCanvas';
import { BlogPost } from '../types';

export const BlogsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);
  const [likesMap, setLikesMap] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    BLOGS.forEach((b) => (initial[b.id] = b.likes));
    return initial;
  });

  const categories = ['ALL', '3D WebGL', 'AI & Shaders', 'Performance'];

  const filteredBlogs = BLOGS.filter(
    (b) => selectedCategory === 'ALL' || b.category === selectedCategory
  );

  const handleLike = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    soundFx.playClick();
    setLikesMap((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  return (
    <section id="blogs" className="py-28 px-4 sm:px-8 bg-slate-50/70 relative border-t border-slate-200 overflow-hidden">
      
      {/* Glow Orbs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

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
              <BookOpen className="w-3.5 h-3.5 text-cyan-500 animate-bounce" />
              <span>SECTION 13 // TECHNICAL WRITING & ARTICLES</span>
            </motion.div>

            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
              <WordByWordReveal text="ARTICLES & SHADER GUIDES" />
            </h2>

            <p className="text-slate-600 text-sm sm:text-base font-medium max-w-2xl">
              Deep-dive technical guides on Ray Marching shaders, Gemini 3D spatial prompting, and sub-12ms aerospace telemetry architecture.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    soundFx.playClick();
                    setSelectedCategory(cat);
                  }}
                  onMouseEnter={() => soundFx.playHover()}
                  className={`px-4 py-2 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-400 to-indigo-600 text-white shadow-md'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {cat.toUpperCase()}
                </button>
              );
            })}
          </div>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredBlogs.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12, duration: 0.5 }}
              whileHover={{ y: -8 }}
              onClick={() => {
                soundFx.playClick();
                setReadingPost(post);
              }}
              className="p-6 rounded-3xl bg-white/90 backdrop-blur-2xl border border-slate-200 shadow-xl hover:border-cyan-400/50 hover:shadow-[0_20px_50px_rgba(0,229,255,0.15)] transition-all duration-300 relative overflow-hidden group cursor-pointer flex flex-col justify-between"
            >
              
              {/* Cover Image & 3D WebGL Mesh Overlay */}
              <div className="space-y-4">
                <div className="relative h-48 rounded-2xl overflow-hidden shadow-md">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-[10px] font-mono font-bold text-cyan-300 border border-cyan-400/30">
                    {post.category}
                  </span>

                  <span className="absolute bottom-3 left-3 text-xs font-mono font-bold text-white flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-xl font-black text-slate-950 tracking-tight group-hover:text-cyan-600 transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="text-slate-600 text-xs font-medium leading-relaxed line-clamp-3">
                  {post.summary}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {post.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-mono text-[10px] font-bold"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-500">
                  <User className="w-3.5 h-3.5 text-cyan-500" />
                  <span>{post.author}</span>
                </div>

                <button
                  onClick={(e) => handleLike(e, post.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-xs font-mono font-bold hover:bg-rose-100 transition-colors cursor-pointer"
                >
                  <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                  <span>{likesMap[post.id]}</span>
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Reader Modal Overlay */}
      <AnimatePresence>
        {readingPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="max-w-3xl w-full max-h-[85vh] overflow-y-auto rounded-3xl bg-white border border-slate-200 p-8 sm:p-10 shadow-2xl relative space-y-6"
            >
              <button
                onClick={() => {
                  soundFx.playClick();
                  setReadingPost(null);
                }}
                className="absolute top-6 right-6 p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-3 pb-6 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 font-mono font-bold text-xs">
                    {readingPost.category}
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    {readingPost.date} • {readingPost.readTime}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight">
                  {readingPost.title}
                </h2>

                <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-600">
                  <User className="w-4 h-4 text-cyan-500" />
                  <span>BY {readingPost.author.toUpperCase()}</span>
                </div>
              </div>

              {/* Interactive 3D Canvas Header inside Modal */}
              <div className="h-44 rounded-2xl bg-slate-950 border border-slate-800 p-2 relative overflow-hidden shadow-inner">
                <Hero3DCanvas
                  params={{
                    geometry: readingPost.meshType,
                    wireframe: false,
                    roughness: 0.2,
                    metalness: 0.6,
                    particleCount: 800,
                    rotationSpeed: 0.8,
                    primaryColor: '#00E5FF',
                    accentColor: '#7C3AED',
                    glowIntensity: 1.3
                  }}
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/90 text-[10px] font-mono text-cyan-300 font-bold">
                  HOLOGRAPHIC SHADER DIAGRAM // {readingPost.meshType.toUpperCase()}
                </div>
              </div>

              <div className="prose prose-slate max-w-none text-slate-700 text-sm sm:text-base font-medium leading-relaxed space-y-4">
                <p>{readingPost.content}</p>
                <p>
                  Building high-performance graphics engines in the browser requires a strict understanding of draw calls, GPU buffer allocations, and fragment shader mathematical limits. By leveraging WebGL 2.0 extension contexts, we can pass compute matrices cleanly without blocking the main UI thread.
                </p>
              </div>

              <div className="pt-6 border-t border-slate-200 flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {readingPost.tags.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full bg-slate-100 text-slate-800 font-mono text-xs font-bold">
                      #{t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => {
                    soundFx.playClick();
                    setReadingPost(null);
                  }}
                  className="px-6 py-2.5 rounded-full bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  CLOSE ARTICLE
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};
