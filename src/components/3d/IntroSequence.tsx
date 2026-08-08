import React, { useState, useEffect, useRef } from 'react';
import { LanguageCode } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';

interface IntroSequenceProps {
  onComplete: () => void;
  language?: LanguageCode;
}

export const IntroSequence: React.FC<IntroSequenceProps> = ({ onComplete, language = 'en' }) => {
  const t = useTranslation(language);
  const [scene, setScene] = useState<number>(1);
  const [textIndex, setTextIndex] = useState<number>(0);
  const [displayedText, setDisplayedText] = useState<string>('');
  const [loadingPct, setLoadingPct] = useState<number>(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const texts = [
    t['introText1'] || 'EchoGuide — India’s Premier Cultural Platform.',
    t['introText2'] || 'ROOTS REMEMBER. STORIES TRAVEL THROUGH TIME.',
    t['introText3'] || 'DISCOVER 30+ 3D MONUMENTS & ANCIENT TEMPLES.',
    t['introText4'] || 'TRAVEL DEEPER. UNLOCK THE SOUL OF BHARAT.'
  ];

  // Typewriter Effect
  useEffect(() => {
    const fullText = texts[textIndex];
    let i = 0;
    setDisplayedText('');

    const interval = setInterval(() => {
      if (i < fullText.length) {
        setDisplayedText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 45);

    return () => clearInterval(interval);
  }, [textIndex]);

  // Loading Percentage counter & auto-completion
  useEffect(() => {
    const timer = setInterval(() => {
      setLoadingPct((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 300);
          return 100;
        }
        return prev + 10;
      });
    }, 80);

    return () => clearInterval(timer);
  }, [onComplete]);

  // Particle & Canvas animation for 3D intro
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle setup
    const particles = Array.from({ length: 90 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.5 + 0.5,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: -Math.random() * 0.6 - 0.2,
      opacity: Math.random() * 0.7 + 0.3
    }));

    let progress = 0;

    const render = () => {
      progress += 0.01;
      ctx.fillStyle = '#080c0e';
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      // Render glowing golden central seed / symbol
      if (progress < 2) {
        // Scene 1 & 2: Glowing golden particle seed
        ctx.save();
        ctx.shadowBlur = 30;
        ctx.shadowColor = '#FF9933';
        ctx.fillStyle = '#fefae0';
        ctx.beginPath();
        ctx.arc(cx, cy + Math.sin(progress * 2) * 10, 8, 0, Math.PI * 2);
        ctx.fill();

        // Subtle circular tricolor ripple
        ctx.strokeStyle = 'rgba(255, 153, 51, 0.4)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy + 15, ((progress * 40) % 80) + 10, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else if (progress < 5) {
        // Scene 3 & 4: Roots branch organically & Green central symbol
        ctx.save();
        ctx.strokeStyle = '#138808';
        ctx.lineWidth = 2;
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#138808';

        // Draw organic root branches
        for (let i = 0; i < 6; i++) {
          const angle = (i * Math.PI) / 3 + progress * 0.2;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          const flex = Math.sin(progress + i) * 20;
          ctx.quadraticCurveTo(
            cx + Math.cos(angle) * 60 + flex,
            cy + Math.sin(angle) * 60,
            cx + Math.cos(angle) * 130,
            cy + Math.sin(angle) * 130
          );
          ctx.stroke();
        }

        // Green central symbol
        ctx.fillStyle = '#0c1e15';
        ctx.strokeStyle = '#d4af37';
        ctx.beginPath();
        ctx.arc(cx, cy, 35, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      } else {
        // Scene 5, 6, 7: 3-Layer Logo Reveal & Reconnection
        ctx.save();

        // Golden echo waves expanding
        const waveRadius = ((progress * 30) % 120) + 30;
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, waveRadius, 0, Math.PI * 2);
        ctx.stroke();

        // 3D floating layers (Roots, Central Green Symbol, Golden Echo Waves)
        const offset = Math.sin(progress * 1.5) * 12;

        // Layer 1: Roots below
        ctx.strokeStyle = '#138808';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx - offset, cy + 20, 45, 0, Math.PI * 2);
        ctx.stroke();

        // Layer 2: Central Green Symbol
        ctx.fillStyle = '#0c1e15';
        ctx.strokeStyle = '#138808';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 38, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Layer 3: Golden Echo Waves
        ctx.strokeStyle = '#FF9933';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx + offset, cy - 15, 50, 0, Math.PI * 2);
        ctx.stroke();

        ctx.restore();
      }

      // Draw background particles
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.y < 0) p.y = height;
        if (p.x < 0 || p.x > width) p.x = Math.random() * width;

        ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  // Text transition timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTextIndex((prev) => {
        if (prev < texts.length - 1) return prev + 1;
        return prev;
      });
      setScene((prev) => (prev < 9 ? prev + 1 : prev));
    }, 2800);

    return () => clearInterval(timer);
  }, [texts.length]);

  return (
    <div
      onClick={onComplete}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#080c0e] text-[#fefae0] overflow-hidden select-none cursor-pointer"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Atmospheric Vignette */}
      <div className="absolute inset-0 bg-radial from-transparent via-[#080c0e]/60 to-[#080c0e] pointer-events-none" />

      {/* Top Header */}
      <div className="relative z-10 pt-8 text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10b981]/20 border border-[#10b981]/40 text-[#10b981] text-xs font-mono uppercase tracking-widest">
          <span>🇮🇳</span>
          <span>ECHOGUIDE • BHARAT HERITAGE PLATFORM</span>
        </div>
      </div>

      {/* Center Animated Logo & Typewriter Text */}
      <div className="relative z-10 px-6 max-w-2xl text-center my-auto transition-all duration-1000 transform space-y-6">
        {/* Animated Golden Logo Emblem */}
        <div className="relative w-28 h-28 mx-auto rounded-full bg-[#0c1e15] border-2 border-[#d4af37] flex items-center justify-center shadow-[0_0_50px_rgba(212,175,55,0.5)]">
          <div className="w-16 h-16 rounded-full border border-[#10b981] animate-ping opacity-75" />
          <span className="absolute text-3xl font-serif font-bold text-[#d4af37]">ॐ</span>
        </div>

        {/* Animated Typewriter Heading */}
        <h2 className="text-2xl md:text-4xl font-serif text-[#fefae0] tracking-wide min-h-[80px] drop-shadow-[0_0_20px_rgba(212,175,55,0.5)]">
          {displayedText}
          <span className="animate-pulse text-[#d4af37]">|</span>
        </h2>

        {/* Progress Bar & Percentage */}
        <div className="max-w-md mx-auto space-y-2">
          <div className="w-full h-2 rounded-full bg-[#0c1e15] border border-[#d4af37]/30 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#FF9933] via-white to-[#138808] transition-all duration-300"
              style={{ width: `${loadingPct}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-[11px] font-mono text-[#d4af37]">
            <span>{t['heritageEngineInitializing'] || 'HERITAGE ENGINE INITIALIZING'}</span>
            <span>{loadingPct}%</span>
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center items-center gap-2 pt-2">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === textIndex ? 'w-8 bg-[#d4af37]' : 'w-2 bg-[#10b981]/30'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="relative z-10 pb-8 px-8 w-full flex justify-between items-center">
        <div className="text-xs text-[#10b981]/80 font-mono">
          PHASE {scene} / 9 • IMMERSIVE BHARAT HERITAGE
        </div>
        <button
          onClick={onComplete}
          className="group flex items-center gap-2 px-6 py-3 rounded-full bg-[#0c1e15]/90 border border-[#d4af37] text-[#fefae0] text-xs font-mono font-bold tracking-widest uppercase backdrop-blur-md hover:bg-[#d4af37] hover:text-[#080c0e] transition-all duration-300 shadow-[0_0_30px_rgba(212,175,55,0.3)] cursor-pointer"
        >
          <span>{t['openEchoGuide'] || 'OPEN ECHOGUIDE'}</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>
    </div>
  );
};
