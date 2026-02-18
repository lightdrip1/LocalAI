import React, { useState, useEffect } from 'react';

// Primary local images
// Assumes you have an 'imgs' folder in your public root directory containing these files.
const LOCAL_IMAGES = [
  'imgs/1.png',
  'imgs/2.png',
  'imgs/3.png',
  'imgs/4.png',
];

// Fallback images (Unsplash) to ensure UI doesn't break if local files are missing or paths are incorrect
const FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1558494949-ef526b0042a0?w=800&q=80',
  'https://images.unsplash.com/photo-1591453089816-0fbb971b454c?w=800&q=80',
  'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
  'https://images.unsplash.com/photo-1563770095-39d468f9583d?w=800&q=80',
];

const ModelSlideshow: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [activeImages, setActiveImages] = useState<string[]>(LOCAL_IMAGES);
  const [imagesLoaded, setImagesLoaded] = useState<boolean[]>(new Array(LOCAL_IMAGES.length).fill(false));

  useEffect(() => {
    // Attempt to load local images first
    LOCAL_IMAGES.forEach((src, i) => {
      const img = new Image();
      img.src = src;
      
      img.onload = () => {
        setImagesLoaded(prev => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
      };

      img.onerror = () => {
        // If local load fails (404), switch this specific slide to fallback
        console.warn(`Failed to load local image: ${src}. Switching to fallback.`);
        setActiveImages(prev => {
          const next = [...prev];
          next[i] = FALLBACK_IMAGES[i];
          return next;
        });
        
        // Load the fallback image to clear the loading spinner
        const fallback = new Image();
        fallback.src = FALLBACK_IMAGES[i];
        fallback.onload = () => {
          setImagesLoaded(prev => {
            const next = [...prev];
            next[i] = true;
            return next;
          });
        };
      };
    });

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % LOCAL_IMAGES.length);
    }, 4000); // 4 seconds per slide
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full h-full relative bg-zinc-900 overflow-hidden group">
      {activeImages.map((src, i) => (
        <div
          key={i}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            i === index ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Image */}
          <img
            src={src}
            alt={`Slide ${i + 1}`}
            className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
            style={{ display: imagesLoaded[i] ? 'block' : 'none' }}
          />
          
          {/* Loading Spinner */}
          {!imagesLoaded[i] && (
             <div className="w-full h-full flex items-center justify-center bg-zinc-800">
               <div className="w-8 h-8 border-4 border-white border-t-red-600 rounded-full animate-spin"></div>
             </div>
          )}
          
          {/* Overlays for brutalist look */}
          <div className="absolute inset-0 bg-red-600 mix-blend-multiply opacity-20 pointer-events-none" />
          <div className="absolute inset-0 opacity-30 pointer-events-none z-20" 
               style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '4px 4px' }}>
          </div>
        </div>
      ))}

      {/* Slide Indicators */}
      <div className="absolute top-4 right-4 flex gap-2 z-30">
        {activeImages.map((_, i) => (
          <div
            key={i}
            onClick={() => setIndex(i)}
            className={`cursor-pointer h-1.5 transition-all duration-300 ${
              i === index ? 'w-8 bg-red-600' : 'w-4 bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ModelSlideshow;