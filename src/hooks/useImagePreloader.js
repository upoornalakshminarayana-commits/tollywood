import { useState, useEffect } from 'react';

export const useImagePreloader = (imageSequence, totalFrames) => {
  const [images, setImages] = useState([]);
  const [loadedPercentage, setLoadedPercentage] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let loadedCount = 0;
    const loadedImages = new Array(totalFrames);

    const checkComplete = () => {
      if (loadedCount === totalFrames) {
        // Safe copy of loaded images array
        const finalImages = [...loadedImages];
        
        // Forward fill missing images
        let lastValidImg = null;
        for (let i = 0; i < totalFrames; i++) {
          if (finalImages[i]) {
            lastValidImg = finalImages[i];
          } else if (lastValidImg) {
            finalImages[i] = lastValidImg;
          }
        }
        
        // Backward fill missing images (for any leading nulls)
        let nextValidImg = null;
        for (let i = totalFrames - 1; i >= 0; i--) {
          if (finalImages[i]) {
            nextValidImg = finalImages[i];
          } else if (nextValidImg) {
            finalImages[i] = nextValidImg;
          }
        }

        setImages(finalImages);
        setIsLoaded(true);
      }
    };

    const loadImage = (index) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = imageSequence(index);
        img.onload = () => {
          loadedImages[index] = img;
          loadedCount++;
          setLoadedPercentage(Math.floor((loadedCount / totalFrames) * 100));
          checkComplete();
          resolve();
        };
        img.onerror = () => {
          console.warn(`Failed to load image at index ${index} (URL: ${img.src})`);
          loadedImages[index] = null;
          loadedCount++;
          setLoadedPercentage(Math.floor((loadedCount / totalFrames) * 100));
          checkComplete();
          resolve();
        };
      });
    };

    const loadAllImages = async () => {
      const promises = [];
      for (let i = 0; i < totalFrames; i++) {
        promises.push(loadImage(i));
      }
      await Promise.all(promises);
    };

    loadAllImages();
  }, [imageSequence, totalFrames]);

  return { images, loadedPercentage, isLoaded };
};
