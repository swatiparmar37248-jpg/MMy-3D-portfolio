import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Check, Send, Sparkles } from 'lucide-react';
import { soundFx } from '../utils/sound';
import { WordByWordReveal } from './WordByWordReveal';

interface NewsletterProps {
  onNotifyToast: (title: string, description?: string, type?: 'success' | 'info') => void;
}

export const Newsletter: React.FC<NewsletterProps> = ({ onNotifyToast }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'subscribed'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      onNotifyToast('Invalid Email', 'Please enter a valid email address.', 'info');
      return;
    }

    soundFx.playSuccess();
    setStatus('loading');

    setTimeout(() => {
      setStatus('subscribed');
      onNotifyToast('Newsletter Subscribed!', 'Thank you for subscribing to 3D Graphics & AI Tech Digest.', 'success');
      setEmail('');
    }, 800);
  };

  return (
    <section className="py-16 px-4 sm:px-8 bg-slate-900 border-t border-slate-800 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto p-8 sm:p-12 rounded-3xl bg-slate-950 border border-slate-800 shadow-2xl relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
        
        <div className="space-y-3 text-center md:text-left max-w-md">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[10px] font-mono font-bold text-cyan-400">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            <span>GRAPHICS & WEBGPU DIGEST</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            <WordByWordReveal text="SUBSCRIBE TO 3D TECH DIGEST" />
          </h3>

          <p className="text-xs sm:text-sm font-medium text-slate-400 leading-relaxed">
            Get monthly breakdown articles on Three.js WebGL shaders, WebGPU pipelines, and AI agent architectures. Zero spam.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="w-full md:w-auto flex-1 max-w-md space-y-3">
          <div className="relative flex items-center">
            <Mail className="w-5 h-5 text-slate-500 absolute left-4 pointer-events-none" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address..."
              className="w-full pl-12 pr-32 py-4 rounded-2xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-xs sm:text-sm font-mono focus:outline-none focus:border-cyan-400 transition-colors"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={status === 'loading'}
              onClick={() => soundFx.playClick()}
              className="absolute right-2 top-2 bottom-2 px-5 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-600 text-white text-xs font-bold font-mono flex items-center gap-1.5 shadow-md hover:shadow-cyan-500/30 cursor-pointer disabled:opacity-50"
            >
              {status === 'subscribed' ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" />
                  <span>SUBSCRIBED</span>
                </>
              ) : (
                <>
                  <span>SUBSCRIBE</span>
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </motion.button>
          </div>

          <p className="text-[10px] font-mono text-slate-500 text-center md:text-left">
            🔒 Unsubscribe anytime with 1-click. Privacy guaranteed.
          </p>
        </form>

      </div>
    </section>
  );
};
