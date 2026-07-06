import React from 'react';
import { motion } from 'motion/react';

interface WordByWordRevealProps {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
}

export const WordByWordReveal: React.FC<WordByWordRevealProps> = ({
  text,
  className = '',
  wordClassName = '',
  delay = 0
}) => {
  const words = text.split(' ');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: (i: number = 1) => ({
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: delay * i
      }
    })
  };

  const childVariants = {
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      scale: 1,
      transition: {
        type: 'spring',
        damping: 18,
        stiffness: 200
      }
    },
    hidden: {
      opacity: 0,
      y: 28,
      filter: 'blur(8px)',
      scale: 0.92
    }
  };

  return (
    <motion.span
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={`inline-flex flex-wrap gap-x-[0.3em] gap-y-[0.1em] ${className}`}
    >
      {words.map((word, index) => (
        <motion.span
          key={index}
          variants={childVariants}
          className={`inline-block ${wordClassName}`}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
};
