import React from 'react';
import { motion } from 'framer-motion';
import heroBg from '../assets/hero-bg.png';

const HeroSection = () => {
  return (
    <section className="h-screen w-full flex flex-col items-center justify-center relative bg-black z-10 overflow-hidden">
      {/* Background Image with Parallax & Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          src={heroBg} 
          alt="TFI Hero" 
          className="w-full h-full object-cover opacity-70"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 3, ease: "easeOut" }}
        />
        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-cinematic-gradient" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
        className="text-center z-10 w-full max-w-[1400px] mx-auto flex flex-col items-center justify-center"
        style={{ padding: 'clamp(1rem, 3vw, 4rem)' }}
      >
        <h1 
          className="font-bold mb-6 tracking-tight drop-shadow-[0_0_15px_rgba(212,175,55,0.4)] bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-gold-accent/80"
          style={{ fontSize: 'clamp(2rem, 8vw, 7rem)', lineHeight: '1.1' }}
        >
          WELCOME TO<br />TFI WORLD
        </h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1.5 }}
          className="text-white/80 font-light tracking-wide max-w-3xl mx-auto drop-shadow-lg"
          style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.2rem)' }}
        >
          From timeless classics to modern blockbusters, experience the journey of Telugu Cinema.
        </motion.p>
      </motion.div>
      
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1.5 }}
      >
        <p className="text-xs md:text-sm uppercase tracking-[0.2em] mb-3 font-mono text-gold-accent drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]">
          Scroll to Begin the Journey
        </p>
        <div className="w-[1px] h-16 bg-white/10 overflow-hidden relative shadow-[0_0_10px_rgba(212,175,55,0.3)]">
          <motion.div 
            className="w-full h-1/2 bg-gold-accent absolute top-0 shadow-[0_0_10px_rgba(212,175,55,1)]"
            animate={{ top: ['-50%', '150%'] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          />
        </div>
      </motion.div>

      {/* Film Grain */}
      <div className="film-grain" />
    </section>
  );
};

export default HeroSection;
