import React from 'react';
import { motion } from 'framer-motion';

// ── Floating gold particle ─────────────────────────────────────────────────
const PARTICLES = Array.from({ length: 40 }, (_, i) => ({
  left: `${(i * 2.5) % 100}%`,
  top: `${55 + ((i * 7) % 40)}%`,
  duration: 4 + (i % 5),
  delay: (i * 0.25) % 6,
}));

const Particle = ({ left, top, duration, delay }) => (
  <motion.span
    className="absolute w-[2px] h-[2px] rounded-full bg-gold-accent"
    style={{ left, top }}
    animate={{ y: [0, -70, 0], opacity: [0, 0.7, 0] }}
    transition={{ duration, repeat: Infinity, delay, ease: 'easeInOut' }}
  />
);

// ── Single animated line — triggered on MOUNT, not on viewport ─────────────
// This component is only rendered when the last frame is reached,
// so mount === the right moment to start animating.
const FadeLine = ({ children, delay, className, style }) => (
  <motion.div
    initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }}
    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    transition={{ duration: 1.8, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
    style={style}
  >
    {children}
  </motion.div>
);

// ── Gold divider ───────────────────────────────────────────────────────────
const GoldLine = ({ delay }) => (
  <motion.div
    initial={{ scaleX: 0, opacity: 0 }}
    animate={{ scaleX: 1, opacity: 1 }}
    transition={{ duration: 1.4, delay, ease: [0.16, 1, 0.3, 1] }}
    className="w-24 h-[1px] mx-auto bg-gradient-to-r from-transparent via-gold-accent to-transparent origin-center"
    style={{ boxShadow: '0 0 10px rgba(212,175,55,0.6)' }}
  />
);

// ── Main component — ONLY mounted when frame index >= 74 ──────────────────
const ConclusionSection = () => (
  <motion.section
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1.5, ease: 'easeOut' }}
    className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black overflow-hidden"
  >

    {/* Radial gold spotlight */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background:
          'radial-gradient(ellipse 70% 55% at 50% 52%, rgba(212,175,55,0.08) 0%, rgba(0,0,0,0) 70%)',
      }}
    />
    {/* Second soft halo */}
    <div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
      style={{
        background: 'radial-gradient(circle, rgba(212,175,55,0.05) 0%, transparent 70%)',
        filter: 'blur(50px)',
      }}
    />

    {/* Film grain */}
    <div className="film-grain" />

    {/* Floating particles */}
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {PARTICLES.map((p, i) => <Particle key={i} {...p} />)}
    </div>

    {/* ── Content ── */}
    <div 
      className="relative z-10 w-full max-w-[1400px] mx-auto flex flex-col items-center justify-center text-center gap-6 md:gap-14"
      style={{ padding: 'clamp(1rem, 3vw, 4rem)' }}
    >

      {/* Opening ornament */}
      <FadeLine
        delay={0.1}
        className="text-gold-accent/25 font-serif leading-none select-none"
        style={{ textShadow: '0 0 40px rgba(212,175,55,0.3)', fontSize: 'clamp(3rem, 12vw, 8rem)' }}
      >
        ❝
      </FadeLine>

      {/* ── Main quote — 3 staggered lines ── */}
      <div className="flex flex-col gap-3 md:gap-5 w-full">
        <FadeLine
          delay={0.4}
          className="font-light leading-snug tracking-wide text-white"
          style={{ fontSize: 'clamp(1rem, 3vw, 2.5rem)' }}
        >
          Cinema is where{' '}
          <span
            className="text-gold-accent font-medium"
            style={{ textShadow: '0 0 28px rgba(212,175,55,0.45)' }}
          >
            imagination
          </span>{' '}
          becomes reality,
        </FadeLine>

        <FadeLine
          delay={0.95}
          className="font-light leading-snug tracking-wide text-white"
          style={{ fontSize: 'clamp(1rem, 3vw, 2.5rem)' }}
        >
          emotions become{' '}
          <span
            className="text-gold-accent font-medium"
            style={{ textShadow: '0 0 28px rgba(212,175,55,0.45)' }}
          >
            memories,
          </span>
        </FadeLine>

        <FadeLine
          delay={1.5}
          className="font-light leading-snug tracking-wide text-white"
          style={{ fontSize: 'clamp(1rem, 3vw, 2.5rem)' }}
        >
          and stories{' '}
          <span
            className="text-gold-accent font-medium"
            style={{ textShadow: '0 0 28px rgba(212,175,55,0.45)' }}
          >
            live forever
          </span>{' '}
          in our hearts.
        </FadeLine>
      </div>

      {/* Divider */}
      <GoldLine delay={2.2} />

      {/* ── Secondary quote ── */}
      <FadeLine
        delay={2.5}
        className="font-light italic tracking-widest text-white/55 w-full"
        style={{ fontSize: 'clamp(1rem, 3vw, 2.5rem)' }}
      >
        Every frame captures a moment.{' '}
        <br className="hidden md:block" />
        Every story leaves a legacy.
      </FadeLine>

      {/* Divider */}
      <GoldLine delay={3.2} />

      {/* ── Final thank-you ── */}
      <div className="flex flex-col gap-3 md:gap-4 items-center w-full">
        <FadeLine
          delay={3.5}
          className="font-semibold tracking-[0.14em] uppercase"
          style={{ fontSize: 'clamp(1.2rem, 5vw, 4rem)' }}
        >
          <span
            className="text-gold-accent"
            style={{ textShadow: '0 0 32px rgba(212,175,55,0.8)' }}
          >
            Thank You
          </span>{' '}
          <span className="text-white">For Exploring</span>
        </FadeLine>

        <FadeLine
          delay={4.0}
          className="font-semibold tracking-[0.14em] uppercase text-white"
          style={{ fontSize: 'clamp(1.2rem, 5vw, 4rem)' }}
        >
          The World of Telugu Cinema
        </FadeLine>

        {/* Subtext */}
        <FadeLine
          delay={4.6}
          className="mt-3 md:mt-5 tracking-[0.28em] uppercase text-white/30 font-light"
          style={{ fontSize: 'clamp(0.8rem, 1.5vw, 1.2rem)' }}
        >
          A journey through dreams, passion, and unforgettable storytelling.
        </FadeLine>
      </div>

      {/* Closing ornament */}
      <FadeLine
        delay={5.0}
        className="text-gold-accent/20 text-8xl font-serif leading-none rotate-180 select-none"
      >
        ❝
      </FadeLine>

    </div>
  </motion.section>
);

export default ConclusionSection;
