import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ViewMode, LanguageCode } from '../../types';
import { HomeNavbar } from './HomeNavbar';
import { FloatingInfoBadge } from './FloatingInfoBadge';
import { FeaturesSection } from './FeaturesSection';
import { Footer } from '../layout/Footer';
import { useTranslation } from '../../hooks/useTranslation';
import { 
  Camera, 
  Map, 
  Globe2, 
  ChevronDown, 
  Layers
} from 'lucide-react';

interface CinematicHomeHeroProps {
  setActiveView: (view: ViewMode) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
}

export const CinematicHomeHero: React.FC<CinematicHomeHeroProps> = ({
  setActiveView,
  language,
  setLanguage
}) => {
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const t = useTranslation(language);

  // Mouse parallax effect for hero background image
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 12;
      const y = (e.clientY / innerHeight - 0.5) * 12;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-[#1E1B18] text-[#F5EDE4] relative overflow-x-hidden">
      
      {/* FLOATING TOP NAVBAR */}
      <HomeNavbar
        activeView="home"
        setActiveView={setActiveView}
        language={language}
        setLanguage={setLanguage}
      />

      {/* 1. CINEMATIC FULL-SCREEN HERO LANDING SECTION (100SVH) */}
      <section className="relative w-full h-[100svh] min-h-[640px] max-h-[1080px] flex flex-col justify-between items-center overflow-hidden">
        
        {/* Full Viewport Atmospheric Heritage Monument Background with Parallax */}
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
          <motion.img
            src="https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=2400&q=95"
            alt="Taj Mahal Atmospheric Heritage"
            referrerPolicy="no-referrer"
            animate={{
              x: mousePos.x,
              y: mousePos.y,
              scale: 1.05
            }}
            transition={{ type: 'spring', damping: 30, stiffness: 50 }}
            className="w-full h-full object-cover object-center filter brightness-[0.6] contrast-[1.1] saturate-[0.8]"
          />

          {/* Dark Top & Side Overlays for Typography Contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1E1B18]/90 via-[#1E1B18]/25 to-[#1E1B18]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(30,27,24,0.7)_100%)]" />

          {/* Bottom Fog Gradient */}
          <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-[#1E1B18] via-[#1E1B18]/80 to-transparent" />
        </div>

        {/* FLOATING INFORMATION BADGES */}

        {/* Top-Left: AR Active status */}
        <FloatingInfoBadge positionClass="top-[22%] left-[6%] lg:left-[10%]" delay={0.2} floatY={5}>
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7A9E7E] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#7A9E7E]" />
          </span>
          <span className="font-semibold text-[11px] tracking-wider text-[#7A9E7E] uppercase">
            {t['arActive'] || 'AR Active'}
          </span>
        </FloatingInfoBadge>

        {/* Bottom-Left: 29 Languages badge */}
        <FloatingInfoBadge positionClass="bottom-[28%] left-[5%] lg:left-[8%]" delay={0.4} floatY={7}>
          <div className="w-6 h-6 rounded-lg bg-[#C46A4A]/15 border border-[#C46A4A]/30 flex items-center justify-center text-[#D4845E]">
            <Globe2 className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-bold text-stone-200">
            {t['languages29'] || '29 Languages'}
          </span>
        </FloatingInfoBadge>

        {/* Top-Right: Monument selector badge */}
        <FloatingInfoBadge positionClass="top-[22%] right-[6%] lg:right-[10%]" delay={0.3} floatY={6}>
          <div className="flex flex-col text-left">
            <span className="text-[9px] text-stone-400 tracking-widest uppercase font-bold">
              {t['monumentLabel'] || 'MONUMENT'}
            </span>
            <div className="flex items-center gap-1.5 font-bold text-xs text-white">
              <span>{t['tajMahal'] || 'Taj Mahal'}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#D4845E]" />
            </div>
          </div>
        </FloatingInfoBadge>

        {/* Bottom-Right: 3D Reconstructions badge */}
        <FloatingInfoBadge positionClass="bottom-[28%] right-[5%] lg:right-[8%]" delay={0.5} floatY={8}>
          <div className="w-6 h-6 rounded-lg bg-[#7A9E7E]/15 border border-[#7A9E7E]/30 flex items-center justify-center text-[#7A9E7E]">
            <Layers className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-bold text-stone-200">
            {t['reconstructions3d'] || '3D Reconstructions'}
          </span>
        </FloatingInfoBadge>

        {/* Spacer for Floating Navbar */}
        <div className="h-20" />

        {/* CENTER HERO CONTENT */}
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 my-auto space-y-5">
          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] text-[#F5EDE4]"
          >
            {t['bringingIndia'] || "Bringing India's"}<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4845E] via-[#C46A4A] to-[#B85838] drop-shadow-sm">
              {t['heritageToLife'] || 'Heritage to Life'}
            </span><br />
            {t['throughAR'] || 'Through Augmented Reality.'}
          </motion.h1>

          {/* Subtitle Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm md:text-base text-stone-300/90 font-normal leading-relaxed max-w-xl mx-auto drop-shadow-md"
          >
            {t['cinematicHeroSubtitle'] || 'Scan any Indian monument. Instantly unlock centuries of history, elder stories, architectural secrets — and a direct way to support the artisans keeping traditions alive.'}
          </motion.p>

          {/* SCROLL Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="pt-1 flex flex-col items-center justify-center gap-1 text-[10px] tracking-widest text-stone-400 uppercase font-semibold"
          >
            <span>{t['scroll'] || 'SCROLL'}</span>
            <ChevronDown className="w-3 h-3 animate-bounce text-[#D4845E]" />
          </motion.div>

          {/* CTA Buttons Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center gap-3.5 pt-2"
          >
            {/* Primary AR Button */}
            <button
              onClick={() => setActiveView('scan')}
              className="er-pill-btn"
            >
              <Camera className="w-4 h-4" />
              <span>{t['startArExp'] || 'Start AR Experience'}</span>
            </button>

            {/* Secondary Map Button */}
            <button
              onClick={() => setActiveView('live_map')}
              className="er-pill-btn-secondary"
            >
              <Map className="w-4 h-4 text-[#D4845E]" />
              <span>{t['exploreHeritageMap'] || 'Explore Heritage Map'}</span>
            </button>
          </motion.div>
        </div>

        {/* Bottom Spacer */}
        <div className="h-10" />
      </section>

      {/* 2, 3, 4: FEATURES & PROCESS & CTA SECTIONS */}
      <FeaturesSection setActiveView={setActiveView} language={language} />

      {/* 5: COMPACT FOOTER */}
      <Footer setActiveView={setActiveView} language={language} />

    </div>
  );
};

