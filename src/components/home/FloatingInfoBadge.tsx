import React from 'react';
import { motion } from 'motion/react';

interface FloatingInfoBadgeProps {
  children: React.ReactNode;
  positionClass: string;
  delay?: number;
  floatY?: number;
  className?: string;
}

export const FloatingInfoBadge: React.FC<FloatingInfoBadgeProps> = ({
  children,
  positionClass,
  delay = 0,
  floatY = 6,
  className = ''
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15, scale: 0.92 }}
      animate={{ 
        opacity: 1, 
        y: [0, -floatY, 0],
        scale: 1 
      }}
      transition={{
        opacity: { duration: 0.8, delay },
        scale: { duration: 0.8, delay },
        y: {
          duration: 4,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut',
          delay: delay + 0.5
        }
      }}
      className={`absolute z-20 hidden md:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#181D1A]/70 border border-white/15 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] text-stone-200 text-xs font-medium tracking-wide transition-all hover:border-white/30 hover:bg-[#181D1A]/85 ${positionClass} ${className}`}
    >
      {children}
    </motion.div>
  );
};
