import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronUp } from 'lucide-react';
import { soundFx } from '../utils/sound';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    soundFx.playWarp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          whileHover={{ scale: 1.15, y: -4 }}
          whileTap={{ scale: 0.85 }}
          onClick={scrollToTop}
          onMouseEnter={() => soundFx.playHover()}
          className="fixed bottom-6 left-6 z-40 p-3.5 rounded-full bg-slate-950 text-white border border-slate-800 shadow-[0_10px_30px_rgba(0,229,255,0.3)] hover:border-cyan-400 hover:shadow-[0_15px_40px_rgba(0,229,255,0.5)] transition-all cursor-pointer group flex items-center justify-center"
          title="Back to Top"
        >
          <ChevronUp className="w-5 h-5 text-cyan-400 group-hover:-translate-y-1 transition-transform" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
