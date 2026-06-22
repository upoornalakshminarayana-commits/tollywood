import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const FeatureCard = ({ title, description, delay }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay: delay, ease: "easeOut" }}
      className="glass-panel group hover:-translate-y-2 transition-transform duration-500 cursor-default"
    >
      <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-white/20 transition-all duration-500">
        <div className="w-4 h-4 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,1)]" />
      </div>
      <h3 className="text-xl font-bold mb-3 tracking-wide">{title}</h3>
      <p className="text-white/50 leading-relaxed font-light">{description}</p>
    </motion.div>
  );
};

const FeatureCards = () => {
  const features = [
    {
      title: "Smooth Animation",
      description: "Experience butter-smooth frame-by-frame video playback driven entirely by your scroll position."
    },
    {
      title: "High Resolution",
      description: "Crystal clear imagery preloaded for instant playback, maintaining quality across all devices."
    },
    {
      title: "Interactive Story",
      description: "Engage with the content at your own pace. Scroll down to advance the timeline, scroll up to reverse."
    },
    {
      title: "Optimized Core",
      description: "Built with HTML5 Canvas and GSAP for maximum performance and minimum memory footprint."
    }
  ];

  return (
    <section className="min-h-screen w-full bg-black py-32 px-6 flex flex-col justify-center relative z-10">
      <div className="max-w-6xl mx-auto w-full">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Crafted for <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">Excellence</span>
          </h2>
          <p className="text-xl text-white/50 font-light max-w-2xl">
            Our architecture combines modern web technologies to deliver an unparalleled interactive experience.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <FeatureCard 
              key={index}
              title={feature.title}
              description={feature.description}
              delay={index * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;
