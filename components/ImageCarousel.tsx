import React, { useState, useEffect } from 'react';

// Define the images directly in the component
const LOCAL_IMAGES = [
  '/imgs/1.png',
  '/imgs/2.png',
  '/imgs/3.png',
  '/imgs/4.png',
];

const FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1558494949-ef526b0042a0?w=800&q=80',
  'https://images.unsplash.com/photo-1591453089816-0fbb971b454c?w=800&q=80',
  'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
  'https://images.unsplash.com/photo-1563770095-39d468f9583d?w=800&q=80',
];

const ModelSlideshow: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % LOCAL_IMAGES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>, i: number) => {
    const target = e.target as HTMLImageElement;
    if (target.src !== FALLBACK_IMAGES[i]) {
        console.warn(`Failed to load local image: ${LOCAL_IMAGES[i]}. Switching to fallback.`);
        target.src = FALLBACK_IMAGES[i];
    }
  };

  return (
    <div className="w-full h-full relative bg-zinc-900 overflow-hidden group">
      {LOCAL_IMAGES.map((src, i) => (
        <div
          key={i}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            i === index ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <img
            src={src}
            alt={`Slide ${i + 1}`}
            className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
            onError={(e) => handleImageError(e, i)}
          />
          <div className="absolute inset-0 bg-red-600 mix-blend-multiply opacity-20 pointer-events-none" />
          <div className="absolute inset-0 opacity-30 pointer-events-none z-20"
               style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '4px 4px' }}>
          </div>
        </div>
      ))}
      <div className="absolute top-4 right-4 flex gap-2 z-30">
        {LOCAL_IMAGES.map((_, i) => (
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