import React, { useState, useEffect } from 'react';
import { MONUMENTS_DATABASE } from '../../data/monumentsData';
import { ImageWithFallback } from '../common/ImageWithFallback';

interface BackgroundSlideDeckProps {
  isDarkMode?: boolean;
}

const getSlideImage = (id: string, fallback: string) => {
  const m = MONUMENTS_DATABASE.find(item => item.id === id);
  return m ? m.imageUrl : fallback;
};

const MONUMENT_SLIDES = [
  {
    id: 'taj-mahal',
    url: getSlideImage('taj-mahal', 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=2000&q=90'),
    title: 'Taj Mahal',
    location: 'Agra, Uttar Pradesh'
  },
  {
    id: 'golden-temple',
    url: getSlideImage('golden-temple', 'https://commons.wikimedia.org/wiki/Special:FilePath/Golden_Temple_Amritsar_India.jpg?width=1200'),
    title: 'Golden Temple',
    location: 'Amritsar, Punjab'
  },
  {
    id: 'hawa-mahal',
    url: getSlideImage('hawa-mahal', 'https://commons.wikimedia.org/wiki/Special:FilePath/Hawa_Mahal_2011.jpg?width=1200'),
    title: 'Hawa Mahal',
    location: 'Jaipur, Rajasthan'
  },
  {
    id: 'humayuns-tomb',
    url: getSlideImage('humayuns-tomb', 'https://commons.wikimedia.org/wiki/Special:FilePath/Humayun_tomb.jpg?width=1200'),
    title: "Humayun's Tomb",
    location: 'New Delhi'
  },
  {
    id: 'konark-sun-temple',
    url: getSlideImage('konark-sun-temple', 'https://commons.wikimedia.org/wiki/Special:FilePath/13th%20Century%20sculptures%20at%20Konark%20Sun%20Temple%20Puri%20district%2C%20Odisha%2C%20India.jpg?width=1200'),
    title: 'Konark Sun Temple',
    location: 'Odisha'
  },
  {
    id: 'red-fort',
    url: getSlideImage('red-fort', 'https://commons.wikimedia.org/wiki/Special:FilePath/Red_Fort_in_Delhi_03-2016_img3.jpg?width=1200'),
    title: 'Red Fort',
    location: 'Delhi'
  }
];

export const BackgroundSlideDeck: React.FC<BackgroundSlideDeckProps> = ({ isDarkMode = true }) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % MONUMENT_SLIDES.length);
    }, 6500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
      {/* Animated Monument Slide Deck Images */}
      {MONUMENT_SLIDES.map((slide, index) => {
        const isActive = index === currentIndex;
        return (
          <div
            key={slide.url}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
            } transition-transform duration-[6500ms]`}
          >
            <ImageWithFallback
              src={slide.url}
              alt={slide.title}
              monumentName={slide.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter brightness-[0.65] contrast-105"
            />
          </div>
        );
      })}

      {/* Warm Orange & Cream Liquid Gradient Overlays */}
      <div
        className={`absolute inset-0 transition-colors duration-700 ${
          isDarkMode
            ? 'bg-gradient-to-b from-[#140b06]/85 via-[#1c0f08]/65 to-[#0b0603]/90'
            : 'bg-gradient-to-b from-[#fff8f0]/85 via-[#ffeede]/70 to-[#fff0e0]/88'
        }`}
      />

      {/* Radial Vignette & Subtle Light Refraction Grid */}
      <div
        className={`absolute inset-0 pointer-events-none ${
          isDarkMode
            ? 'bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(10,5,2,0.75)_100%)]'
            : 'bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(255,248,240,0.6)_100%)]'
        }`}
      />
      <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      {/* Floating Animated Ambient Light Orbs (Liquid Refractions) */}
      <div className="absolute top-[-10%] left-[-10%] w-[550px] h-[550px] rounded-full bg-gradient-to-br from-orange-500/25 via-amber-400/15 to-transparent blur-[130px] animate-float pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[650px] h-[650px] rounded-full bg-gradient-to-tl from-amber-600/20 via-orange-400/15 to-transparent blur-[150px] pointer-events-none" />
      <div className="absolute top-[35%] right-[15%] w-[400px] h-[400px] rounded-full bg-gradient-to-r from-orange-500/15 via-rose-500/10 to-transparent blur-[120px] pointer-events-none" />

      {/* Current Slide Indicator Pill (Subtle Glass Badge bottom-left) */}
      <div className="absolute bottom-6 left-6 z-10 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 border border-white/20 backdrop-blur-xl text-[10px] font-mono text-stone-300 shadow-lg">
        <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse shadow-[0_0_8px_#f97316]" />
        <span className="font-bold text-orange-200">{MONUMENT_SLIDES[currentIndex].title}</span>
        <span className="opacity-60">• {MONUMENT_SLIDES[currentIndex].location}</span>
      </div>
    </div>
  );
};
