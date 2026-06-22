import React from 'react';
import { motion } from 'framer-motion';

const CTASection = () => {
  return (
    <section className="h-screen w-full relative flex items-center justify-center overflow-hidden bg-black z-10">
      {/* Animated background glow */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30">
        <motion.div 
          className="w-[800px] h-[800px] rounded-full bg-white/5 blur-[100px]"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 text-center px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-8 tracking-tight"
        >
          Ready To Experience <br/><span className="text-white/60 font-light">The Future?</span>
        </motion.h2>
        
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-10 py-4 bg-white text-black rounded-full font-semibold tracking-wide text-lg hover:bg-gray-200 transition-colors shadow-[0_0_40px_rgba(255,255,255,0.3)]"
        >
          Get Started
        </motion.button>
      </div>
    </section>
  );
};

export default CTASection;
