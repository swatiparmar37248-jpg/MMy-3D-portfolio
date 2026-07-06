import React from 'react';
import { motion } from 'motion/react';

export const FloatingBackgroundObjects: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Floating Shape 1: Glowing Cyan Torus Ring */}
      <motion.div
        animate={{
          y: [0, -35, 0, 35, 0],
          x: [0, 25, 0, -25, 0],
          rotate: [0, 180, 360],
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className="absolute top-1/4 left-10 w-28 h-28 rounded-full border-2 border-cyan-400/20 shadow-[0_0_40px_rgba(0,229,255,0.15)] bg-gradient-to-tr from-cyan-400/5 to-transparent backdrop-blur-[2px]"
      />

      {/* Floating Shape 2: Purple Glowing Diamond */}
      <motion.div
        animate={{
          y: [0, 45, 0, -45, 0],
          x: [0, -30, 0, 30, 0],
          rotate: [45, 225, 405],
          scale: [0.9, 1.15, 0.9]
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2
        }}
        className="absolute top-2/3 right-12 w-32 h-32 bg-gradient-to-br from-purple-500/10 via-indigo-500/5 to-transparent border border-purple-500/20 rounded-3xl shadow-[0_0_50px_rgba(124,58,237,0.15)] backdrop-blur-[2px]"
      />

      {/* Floating Shape 3: Soft Amber Orbit Orb */}
      <motion.div
        animate={{
          y: [0, -25, 25, 0],
          scale: [1, 1.2, 0.9, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1
        }}
        className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-cyan-300/10 rounded-full blur-xl"
      />

      {/* Floating Micro-particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -60 - i * 15, 0],
            opacity: [0.2, 0.7, 0.2],
            scale: [0.8, 1.3, 0.8]
          }}
          transition={{
            duration: 10 + i * 3,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 1.5
          }}
          style={{
            top: `${15 + i * 14}%`,
            left: `${8 + i * 16}%`
          }}
          className="absolute w-2 h-2 rounded-full bg-cyan-400/40 shadow-[0_0_12px_#00e5ff]"
        />
      ))}
    </div>
  );
};
