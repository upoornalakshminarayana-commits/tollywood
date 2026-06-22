import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Loader = ({ progress }) => {
  return (
    <AnimatePresence>
      <motion.div
        key="loader"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
        className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-black"
      >
        {/* Background subtle vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.04)_0%,_rgba(0,0,0,1)_70%)] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center relative z-10"
        >
          {/* Film reel dots */}
          <div className="flex items-center justify-center gap-1.5 mb-10">
            {[...Array(7)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-gold-accent"
                animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  delay: i * 0.15,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-[0.15em] uppercase mb-2 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-gold-accent/70">
            TFI
          </h1>
          <p className="text-xs md:text-sm uppercase tracking-[0.4em] text-white/40 font-mono mb-12">
            World of Telugu Cinema
          </p>

          {/* Progress bar */}
          <div className="w-72 md:w-96 h-[1px] bg-white/10 rounded-full overflow-hidden mb-4 relative mx-auto">
            <motion.div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-gold-accent/60 via-gold-accent to-gold-accent/60 shadow-[0_0_12px_rgba(212,175,55,0.8)]"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
            />
          </div>

          {/* Percentage */}
          <motion.p
            className="text-xs font-mono tracking-[0.25em] text-gold-accent/70"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            {String(progress).padStart(3, '0')}%
          </motion.p>

          {/* Loading label */}
          <p className="text-xs uppercase tracking-[0.35em] text-white/20 mt-4 font-light">
            Loading Frames
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Loader;
