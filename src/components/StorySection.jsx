import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * StorySection
 *
 * Props:
 *   images        — preloaded Image[] array
 *   totalFrames   — total number of frames (75)
 *   onComplete    — callback fired ONCE when currentFrame >= totalFrames - 1
 *                   (i.e. the final frame has been reached via scroll)
 */
const StorySection = ({ images, totalFrames, onComplete }) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const overlayRef = useRef(null);
  // Track whether we already fired onComplete so it only fires once
  const completedRef = useRef(false);

  useEffect(() => {
    if (!images || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const container = containerRef.current;
    const overlay = overlayRef.current;

    // ── Canvas sizing ──────────────────────────────────────────────────────
    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();

    // ── Cover-fit renderer with cross-fade interpolation ───────────────────
    const renderFrame = (index) => {
      const floorIndex = Math.floor(index);
      const ceilIndex  = Math.ceil(index);

      const img1 = images[Math.max(0, Math.min(floorIndex, images.length - 1))];
      const img2 = images[Math.max(0, Math.min(ceilIndex,  images.length - 1))];

      if (!img1) return;

      const cw = canvas.width;
      const ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);

      const drawCover = (img, alpha) => {
        if (!img) return;
        ctx.globalAlpha = alpha;
        const scale = Math.max(cw / img.width, ch / img.height);
        const dw = img.width * scale;
        const dh = img.height * scale;
        ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      };

      drawCover(img1, 1.0);
      if (floorIndex !== ceilIndex && img2 && img1 !== img2) {
        drawCover(img2, index - floorIndex);
      }
      ctx.globalAlpha = 1.0;
    };

    renderFrame(0);

    // ── Resize handler ─────────────────────────────────────────────────────
    let lastWidth = window.innerWidth;
    let lastHeight = window.innerHeight;

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      // Re-render only if width changes or height changes significantly (e.g., orientation change, not address bar toggle)
      if (w !== lastWidth || Math.abs(h - lastHeight) > 80) {
        lastWidth = w;
        lastHeight = h;
        setSize();
        renderFrame(state.frame);
      }
    };
    window.addEventListener('resize', onResize);

    // ── Scroll-driven animation ────────────────────────────────────────────
    const state = { frame: 0 };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        // 1500vh for frames + 200vh for fade-to-black
        end: '+=1700%',
        pin: true,
        scrub: 1.2,
        anticipatePin: 1,
      },
    });

    // Phase 1 (0 → 88 %): scrub all 75 frames
    tl.to(state, {
      frame: totalFrames - 1,
      ease: 'none',
      duration: 0.88,
      onUpdate: () => {
        renderFrame(state.frame);

        // ─── KEY CHECK: fire onComplete when the LAST frame is reached ───
        // Uses strict frame index comparison — NEVER scroll percentage.
        const currentFrame = Math.floor(state.frame);
        const finished = currentFrame >= totalFrames - 1;
        if (completedRef.current !== finished) {
          completedRef.current = finished;
          if (typeof onComplete === 'function') {
            onComplete(finished);
          }
        }
      },
    }, 0);

    // Phase 2 (88 → 100 %): fade canvas to black before ConclusionSection
    tl.to(overlay, {
      opacity: 1,
      ease: 'power2.inOut',
      duration: 0.12,
    }, 0.88);

    return () => {
      window.removeEventListener('resize', onResize);
      tl.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [images, totalFrames, onComplete]);

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-black"
      style={{ height: '100vh' }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
      />
      {/* Black overlay — animated in only after the last frame */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-black pointer-events-none"
        style={{ opacity: 0 }}
      />
    </div>
  );
};

export default StorySection;
