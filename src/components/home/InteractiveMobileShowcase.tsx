import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ViewMode, LanguageCode } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { 
  QrCode, 
  Target, 
  Sparkles, 
  Volume2, 
  HeartHandshake, 
  Camera, 
  Globe, 
  Play, 
  Pause,
  CheckCircle2,
  Heart,
  ExternalLink
} from 'lucide-react';

interface InteractiveMobileShowcaseProps {
  setActiveView: (view: ViewMode) => void;
  language?: LanguageCode;
}

export const InteractiveMobileShowcase: React.FC<InteractiveMobileShowcaseProps> = ({ setActiveView, language = 'en' }) => {
  const [activeStep, setActiveStep] = useState<number>(2); // Default to Step 03: AR Overlay
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [givenTipAmount, setGivenTipAmount] = useState<number | null>(null);
  const t = useTranslation(language);

  // Motion values for interactive 3D phone tilt based on cursor position
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);
  const translateX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), springConfig);
  const translateY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-6, 6]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined') {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || 'ontouchstart' in window || navigator.maxTouchPoints > 0) {
        return;
      }
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const stepsList = [
    {
      id: 0,
      num: '01',
      title: t['scanQrCodeStep'] || 'Scan the QR Code',
      description: t['scanQrCodeDesc'] || 'Find an EchoGuide QR code at any partnered heritage site. No app download — just tap and go.',
      icon: QrCode,
      color: '#B84E32'
    },
    {
      id: 1,
      num: '02',
      title: t['pointAtMonumentStep'] || 'Point at the Monument',
      description: t['pointAtMonumentDesc'] || 'Aim your camera. Our WebAR engine identifies the monument in under 2 seconds.',
      icon: Target,
      color: '#C96A48'
    },
    {
      id: 2,
      num: '03',
      title: t['arOverlayActivates'] || 'AR Overlay Activates',
      description: t['arOverlayActivatesDesc'] || 'Archival historical facts, architecture details, and a cultural timeline appear as glass panels.',
      icon: Sparkles,
      color: '#D58A63'
    },
    {
      id: 3,
      num: '04',
      title: t['listenToLivingStories'] || 'Listen to Living Stories',
      description: t['listenToLivingStoriesDesc'] || 'Hear recorded oral histories from local elders — in your own language.',
      icon: Volume2,
      color: '#138808'
    },
    {
      id: 4,
      num: '05',
      title: t['supportAnArtisan'] || 'Support an Artisan',
      description: t['supportAnArtisanDesc'] || 'Fund a craftsperson directly via UPI. Real impact, instantly.',
      icon: HeartHandshake,
      color: '#B84E32'
    }
  ];


  return (
    <div className="w-full bg-[#1C130D] text-[#FAF4EC] rounded-[2.5rem] border border-[#B84E32]/30 p-6 sm:p-10 my-16 shadow-[0_20px_60px_rgba(0,0,0,0.5)] relative overflow-hidden">
      
      {/* Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#B84E32]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
        
        {/* LEFT COLUMN: INTERACTIVE SMARTPHONE MOCKUP */}
        <div 
          className="lg:col-span-5 flex justify-center [perspective:1000px] py-4"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <motion.div 
            style={{
              rotateX,
              rotateY,
              x: translateX,
              y: translateY,
              transformStyle: 'preserve-3d',
            }}
            className="group relative w-full max-w-[320px] sm:max-w-[340px] p-2.5 rounded-[3.2rem] bg-gradient-to-b from-[#4A3228] via-[#2A1B14] to-[#140B08] border border-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.85),0_12px_35px_rgba(184,78,50,0.25),inset_0_1px_2px_rgba(255,255,255,0.3)] transition-all duration-300 hover:shadow-[0_40px_90px_rgba(0,0,0,0.9),0_20px_45px_rgba(184,78,50,0.35)] select-none"
          >
            {/* PHYSICAL HARDWARE SIDE BUTTON ACCENTS */}
            <div className="absolute -left-[3px] top-24 w-[3px] h-6 bg-[#3A261D] rounded-l-sm border-l border-white/10" />
            <div className="absolute -left-[3px] top-36 w-[3px] h-10 bg-[#3A261D] rounded-l-sm border-l border-white/10" />
            <div className="absolute -left-[3px] top-48 w-[3px] h-10 bg-[#3A261D] rounded-l-sm border-l border-white/10" />
            <div className="absolute -right-[3px] top-36 w-[3px] h-14 bg-[#3A261D] rounded-r-sm border-r border-white/10" />

            {/* SCREEN INNER BEZEL & CANVAS */}
            <div className="relative aspect-[9/18.5] w-full rounded-[2.6rem] bg-black overflow-hidden flex flex-col justify-between border border-black/80 shadow-inner">
              
              {/* REALISTIC GLASS REFLECTION OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.06] to-transparent pointer-events-none z-30" />

              {/* DYNAMIC ISLAND PUNCH HOLE NOTCH */}
              <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-4.5 bg-black rounded-full z-30 flex items-center justify-between px-2.5 shadow-md border border-white/10">
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0a0e10] border border-stone-800 flex items-center justify-center">
                    <span className="w-1 h-1 rounded-full bg-blue-900/60" />
                  </span>
                </div>
                <span className="w-2 h-2 rounded-full bg-[#0c1215] border border-stone-800" />
              </div>
            
              {/* Phone Screen Background Image (Taj Mahal) */}
              <div className="absolute inset-0 w-full h-full">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1000&q=90"
                  alt="Taj Mahal WebAR View"
                  monumentName="Taj Mahal"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter brightness-[0.85] contrast-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/60" />
              </div>

              {/* TOP STATUS BAR & CAMERA ACTIVE BADGE */}
              <div className="relative z-20 pt-3.5 px-5 flex items-center justify-between text-white text-[11px] font-mono">
                <span className="font-bold tracking-tight">9:41</span>
                
                {/* Dynamic Camera Active Indicator */}
                <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/60 border border-emerald-500/40 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-mono font-bold text-emerald-300 uppercase">
                    {t['cameraActive'] || 'Camera Active'}
                  </span>
                </div>
              </div>

            {/* CENTER INTERACTIVE OVERLAYS BASED ON ACTIVE STEP */}
            <div className="relative z-20 px-4 my-auto space-y-3">
              
              {/* Step 01: QR Scanner Laser Overlay */}
              {activeStep === 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 rounded-2xl bg-black/70 border border-[#B84E32] backdrop-blur-xl text-center space-y-2 shadow-2xl"
                >
                  <div className="relative w-20 h-20 mx-auto border-2 border-dashed border-[#B84E32] rounded-xl flex items-center justify-center overflow-hidden">
                    <QrCode className="w-10 h-10 text-white" />
                    <div className="absolute top-0 inset-x-0 h-1 bg-[#B84E32] animate-bounce shadow-[0_0_10px_#B84E32]" />
                  </div>
                  <div className="text-[11px] font-mono font-bold text-amber-200 uppercase">
                    {t['qrCodeDetected'] || 'QR Code Detected'}
                  </div>
                  <div className="text-[10px] text-stone-300">
                    {t['openingWebAR'] || 'Opening WebAR Experience...'}
                  </div>
                </motion.div>
              )}

              {/* Step 02: AI Monument Detection HUD */}
              {activeStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3.5 rounded-2xl bg-black/75 border border-emerald-500/60 backdrop-blur-xl text-left space-y-1.5 shadow-2xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1">
                      <Target className="w-3 h-3" /> {t['aiRecognition'] || 'AI RECOGNITION'}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-300 font-bold">
                      {t['matchPct'] || '99.8% MATCH'}
                    </span>
                  </div>
                  <div className="text-sm font-extrabold text-white">
                    {t['tajMahal'] || 'Taj Mahal'}
                  </div>
                  <div className="text-[10px] text-stone-300">
                    {t['mughalArchitectureEra'] || 'Mughal Architecture • 1632 CE'}
                  </div>
                </motion.div>
              )}

              {/* Step 03: AR Glass Overlay Panels */}
              {activeStep === 2 && (
                <div className="space-y-2">
                  <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="p-2.5 rounded-xl bg-black/60 border border-white/20 backdrop-blur-md text-left text-xs font-semibold text-stone-200 flex items-center justify-between"
                  >
                    <span>🏛️ {t['whiteMarbleInlay'] || 'White Marble Inlay'}</span>
                    <span className="text-[10px] font-mono text-amber-300">Pietra Dura</span>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="p-2.5 rounded-xl bg-black/60 border border-[#B84E32]/50 backdrop-blur-md text-left text-xs font-semibold text-amber-100 flex items-center justify-between"
                  >
                    <span>👑 {t['shahJahanMumtaz'] || 'Shah Jahan & Mumtaz'}</span>
                    <span className="text-[10px] font-mono text-[#D58A63]">1632 CE</span>
                  </motion.div>
                </div>
              )}

              {/* Step 04: Living Stories Audio Player */}
              {activeStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3.5 rounded-2xl bg-black/80 border border-emerald-500/50 backdrop-blur-xl text-left space-y-2 shadow-2xl"
                >
                  <div className="text-[10px] font-mono text-emerald-400 uppercase font-bold flex items-center gap-1">
                    <Volume2 className="w-3 h-3" /> {t['elderOralHistory'] || 'ELDER ORAL HISTORY'}
                  </div>
                  <div className="text-xs font-bold text-white">
                    {t['secretsOfPietraDura'] || '"Secrets of Pietra Dura Artisans"'}
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                      className="w-8 h-8 rounded-full bg-emerald-500 text-black flex items-center justify-center cursor-pointer hover:scale-105"
                    >
                      {isPlayingAudio ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                    </button>
                    <div className="flex-1 h-2 rounded-full bg-stone-800 overflow-hidden relative">
                      <div className={`h-full bg-emerald-400 ${isPlayingAudio ? 'w-2/3 animate-pulse' : 'w-1/3'}`} />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 05: Artisan Micro-Patronage UPI Drawer */}
              {activeStep === 4 && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3.5 rounded-2xl bg-black/85 border border-[#B84E32] backdrop-blur-xl text-left space-y-2 shadow-2xl"
                >
                  <div className="text-[10px] font-mono text-[#D58A63] uppercase font-bold flex items-center gap-1">
                    <Heart className="w-3 h-3 text-[#B84E32] fill-[#B84E32]" /> {t['directArtisanUpi'] || 'DIRECT ARTISAN UPI'}
                  </div>
                  <div className="text-xs font-bold text-white">
                    {t['masterInlayArtisan'] || 'Master Inlay Artisan: Ustad Ahmad'}
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 pt-1">
                    {[50, 100, 500].map((amt) => (
                      <button
                        key={amt}
                        onClick={() => setGivenTipAmount(amt)}
                        className={`py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                          givenTipAmount === amt
                            ? 'bg-[#B84E32] text-white'
                            : 'bg-stone-900 border border-stone-700 text-stone-200 hover:bg-stone-800'
                        }`}
                      >
                        ₹{amt}
                      </button>
                    ))}
                  </div>
                  {givenTipAmount && (
                    <div className="text-[10px] font-mono text-emerald-400 font-bold flex items-center gap-1 pt-1">
                      <CheckCircle2 className="w-3 h-3" /> {t['upiPaymentReady'] || 'UPI Payment Ready'}
                    </div>
                  )}
                </motion.div>
              )}

            </div>

            {/* BOTTOM PHONE METADATA & BUTTON BAR */}
            <div className="relative z-20 p-4 bg-black/80 backdrop-blur-xl border-t border-white/10 space-y-2.5">
              
              {/* Monument Name Tag */}
              <div className="flex items-center justify-between text-left">
                <div>
                  <div className="text-xs font-extrabold text-white">
                    {t['tajMahal'] || 'Taj Mahal'}
                  </div>
                  <div className="text-[10px] font-mono text-[#D58A63]">
                    1632 CE • Agra, UP
                  </div>
                </div>

                <button
                  onClick={() => setActiveView('scan')}
                  className="px-3 py-1 rounded-full bg-[#B84E32] hover:bg-[#C96A48] text-white text-[10px] font-mono font-bold uppercase transition-transform active:scale-95 cursor-pointer shadow-md"
                >
                  {t['arScanBtn'] || 'AR Scan'}
                </button>
              </div>

              {/* Bottom Quick Action Bar */}
              <div className="grid grid-cols-3 gap-1.5 text-[10px] font-mono">
                <button
                  onClick={() => setActiveStep(3)}
                  className={`py-1.5 rounded-xl border flex items-center justify-center gap-1 transition-all cursor-pointer ${
                    activeStep === 3
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold'
                      : 'bg-stone-900/80 border-white/10 text-stone-300 hover:bg-stone-800'
                  }`}
                >
                  <Volume2 className="w-3 h-3 text-[#D58A63]" />
                  <span>{t['storyBarBtn'] || 'Story'}</span>
                </button>

                <button
                  onClick={() => setActiveStep(2)}
                  className={`py-1.5 rounded-xl border flex items-center justify-center gap-1 transition-all cursor-pointer ${
                    activeStep === 2
                      ? 'bg-[#B84E32]/20 border-[#B84E32] text-amber-200 font-bold'
                      : 'bg-stone-900/80 border-white/10 text-stone-300 hover:bg-stone-800'
                  }`}
                >
                  <Globe className="w-3 h-3 text-[#D58A63]" />
                  <span>{t['langBarBtn'] || 'Lang'}</span>
                </button>

                <button
                  onClick={() => setActiveStep(4)}
                  className={`py-1.5 rounded-xl border flex items-center justify-center gap-1 transition-all cursor-pointer ${
                    activeStep === 4
                      ? 'bg-[#B84E32]/20 border-[#B84E32] text-white font-bold'
                      : 'bg-stone-900/80 border-white/10 text-stone-300 hover:bg-stone-800'
                  }`}
                >
                  <Heart className="w-3 h-3 text-[#B84E32]" />
                  <span>{t['giveBarBtn'] || 'Give'}</span>
                </button>
              </div>

            </div>

            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: 5 INTERACTIVE STEPS LIST */}
        <div className="lg:col-span-7 space-y-3.5">
          {stepsList.map((step) => {
            const Icon = step.icon;
            const isActive = activeStep === step.id;

            return (
              <motion.div
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className={`group p-4 sm:p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-start gap-4 text-left ${
                  isActive
                    ? 'bg-[#331E13]/90 border-[#C96A48] shadow-[0_10px_30px_rgba(184,78,50,0.25)]'
                    : 'bg-[#241710]/50 border-white/10 hover:border-white/20 hover:bg-[#241710]/80'
                }`}
              >
                {/* Step Number Circle */}
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border flex items-center justify-center font-mono text-xs sm:text-sm font-bold shrink-0 transition-all ${
                    isActive
                      ? 'bg-[#B84E32] border-[#B84E32] text-white shadow-md'
                      : 'bg-stone-900/60 border-stone-700 text-stone-400 group-hover:text-stone-200'
                  }`}
                >
                  {step.num}
                </div>

                {/* Step Info Content */}
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#D58A63]' : 'text-stone-400'}`} />
                    <h3 className={`text-sm sm:text-base font-bold transition-colors ${
                      isActive ? 'text-white' : 'text-stone-200 group-hover:text-white'
                    }`}>
                      {step.title}
                    </h3>
                  </div>

                  <p className="text-xs text-stone-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
