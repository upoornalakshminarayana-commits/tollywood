import React, { useMemo, useState, useCallback } from 'react';
import { useImagePreloader } from './hooks/useImagePreloader';
import Loader from './components/Loader';
import HeroSection from './components/HeroSection';
import StorySection from './components/StorySection';
import ConclusionSection from './components/ConclusionSection';

const TOTAL_FRAMES = 75; // exact 75 frames
const FRAME_OFFSET = 6;  // files start at ezgif-frame-006.jpg

function App() {
  // Only becomes true when StorySection reports frame >= 74 (last frame reached)
  const [isAnimationFinished, setIsAnimationFinished] = useState(false);

  const imageSequence = useMemo(() => {
    return (index) => {
      // The maximum frame number we actually have is 73
      const frameNum = Math.min(index + FRAME_OFFSET, 73);
      const paddedIndex = String(frameNum).padStart(3, '0');
      return new URL(`./assets/ezgif-frame-${paddedIndex}.jpg`, import.meta.url).href;
    };
  }, []);

  const { images, loadedPercentage, isLoaded } = useImagePreloader(imageSequence, TOTAL_FRAMES);

  // Stable callback — called by StorySection when state.frame cross the threshold
  const handleAnimationComplete = useCallback((finished) => {
    setIsAnimationFinished(finished);
  }, []);

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-gold-accent/40 selection:text-white">
      {!isLoaded && <Loader progress={loadedPercentage} />}

      {isLoaded && (
        <main>
          <HeroSection />

          <StorySection
            images={images}
            totalFrames={TOTAL_FRAMES}
            onComplete={handleAnimationComplete}
          />

          {/*
            ConclusionSection is NOT in the DOM at all until isAnimationFinished === true.
            It is NEVER triggered by scroll position, IntersectionObserver, or viewport.
            It mounts ONLY when the StorySection fires onComplete(true) (frame >= 74).
          */}
          {isAnimationFinished && <ConclusionSection />}
        </main>
      )}
    </div>
  );
}

export default App;
