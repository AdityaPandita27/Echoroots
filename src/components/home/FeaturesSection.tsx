import React from 'react';
import { motion } from 'motion/react';
import { ViewMode, LanguageCode } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';
import { 
  Scan, 
  Volume2, 
  Globe2, 
  HeartHandshake, 
  QrCode, 
  Smartphone, 
  Sparkles, 
  Landmark,
  ArrowRight
} from 'lucide-react';
import { InteractiveMobileShowcase } from './InteractiveMobileShowcase';

interface FeaturesSectionProps {
  setActiveView: (view: ViewMode) => void;
  language?: LanguageCode;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ setActiveView, language = 'en' }) => {
  const t = useTranslation(language);

  const featureCards = [
    {
      id: 'webar',
      title: t['webarTitle'] || 'WebAR Heritage Tours',
      description:
        t['webarDesc'] || 'Instant AR activation through your browser — no app downloads. Point your camera at any monument and step into living history.',
      icon: Scan,
      iconBg: 'bg-[#C46A4A]/10 border-[#C46A4A]/20 text-[#C46A4A]'
    },
    {
      id: 'stories',
      title: t['livingStoriesTitle'] || 'Living Stories',
      description:
        t['livingStoriesDesc'] || 'Hear recorded oral histories from local elders and master artisans — wisdom carried through generations, now preserved forever.',
      icon: Volume2,
      iconBg: 'bg-[#D4845E]/10 border-[#D4845E]/20 text-[#D4845E]'
    },
    {
      id: 'multilingual',
      title: t['multilingualTitle'] || 'Multilingual Experience',
      description:
        t['multilingualDesc'] || 'English, Hindi, and 12 regional languages — making heritage truly accessible to every Indian, in their mother tongue.',
      icon: Globe2,
      iconBg: 'bg-[#7A9E7E]/10 border-[#7A9E7E]/20 text-[#7A9E7E]'
    },
    {
      id: 'artisans',
      title: t['supportArtisansTitle'] || 'Support Local Artisans',
      description:
        t['supportArtisansDesc'] || 'Directly fund craftspeople preserving dying art forms through integrated UPI micro-patronage — culture kept alive by community.',
      icon: HeartHandshake,
      iconBg: 'bg-[#C46A4A]/10 border-[#C46A4A]/20 text-[#C46A4A]'
    }
  ];

  const steps = [
    {
      num: '01',
      title: t['step1Title'] || 'Scan the QR',
      description:
        t['step1Desc'] || 'Find an EchoGuide QR code at any partnered heritage site and open the link on your phone.',
      icon: QrCode,
      colorClass: 'border-[#C46A4A] text-[#C46A4A] bg-[#C46A4A]/5'
    },
    {
      num: '02',
      title: t['step2Title'] || 'Point & Discover',
      description:
        t['step2Desc'] || 'Aim your camera at the monument. Our WebAR engine recognises it instantly and overlays rich content.',
      icon: Smartphone,
      colorClass: 'border-[#7A9E7E] text-[#7A9E7E] bg-[#7A9E7E]/5'
    },
    {
      num: '03',
      title: t['step3Title'] || 'Experience & Give',
      description:
        t['step3Desc'] || 'Explore timelines, hear living stories, and directly fund local artisans with a single tap.',
      icon: Sparkles,
      colorClass: 'border-[#D4845E] text-[#D4845E] bg-[#D4845E]/5'
    }
  ];


  return (
    <div className="w-full bg-[#FAF8F4] text-[#2C2420] relative overflow-hidden">
      
      {/* Background Geometric Indian Motif Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#C46A4A 1.5px, transparent 1.5px), radial-gradient(#C46A4A 1.5px, #FAF8F4 1.5px)`,
          backgroundSize: '36px 36px',
          backgroundPosition: '0 0, 18px 18px'
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 space-y-28 relative z-10">
        
        {/* SECTION 1: FEATURES INTRODUCTION & 2x2 GRID */}
        <div className="space-y-14">
          
          {/* Eyebrow & Main Section Header */}
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="er-badge er-badge-terracotta"
            >
              <span>{t['coreFeatures'] || 'CORE FEATURES'}</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#2C2420] leading-tight"
            >
              {t['oneScan'] || 'One Scan.'}<br />
              <span className="text-[#C46A4A]">{t['universeOfCulture'] || 'A Universe of Culture.'}</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-[#2C2420]/60 text-sm sm:text-base leading-relaxed"
            >
              {t['featuresSubtitle'] || 'EchoGuide transforms every heritage visit into a living, breathing cultural experience — no expertise required.'}
            </motion.p>
          </div>

          {/* 2x2 Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {featureCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="group relative p-8 rounded-[2rem] bg-white/60 backdrop-blur-xl border border-[#C46A4A]/10 shadow-[0_10px_30px_rgba(196,106,74,0.04)] hover:shadow-[0_20px_40px_rgba(196,106,74,0.1)] hover:border-[#C46A4A]/25 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Icon Header Box */}
                    <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${card.iconBg} group-hover:scale-110 transition-transform duration-280`}>
                      <Icon className="w-6 h-6" />
                    </div>

                    <h3 className="text-xl font-extrabold text-[#2C2420] tracking-tight group-hover:text-[#C46A4A] transition-colors duration-280">
                      {card.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#2C2420]/60 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* INTERACTIVE MOBILE PHONE SHOWCASE (TAJ MAHAL WEBAR PREVIEW) */}
        <InteractiveMobileShowcase setActiveView={setActiveView} language={language} />

        {/* SECTION 2: THREE STEPS TO HISTORY */}
        <div className="space-y-16 pt-8">
          {/* Header */}
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#2C2420]"
            >
              {t['threeStepsHeading'] || 'Three Steps to History'}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-[#2C2420]/60 text-sm sm:text-base font-medium"
            >
              {t['threeStepsSubtitle'] || 'The simplest way to experience cultural heritage.'}
            </motion.p>
          </div>

          {/* Steps Container */}
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            
            {/* Connecting Horizontal Line on Desktop */}
            <div className="hidden md:block absolute top-[2.25rem] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-[#C46A4A]/25 via-[#7A9E7E]/25 to-[#D4845E]/25 -z-0" />

            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className="relative z-10 flex flex-col items-center text-center space-y-4 px-2"
                >
                  {/* Step Number Circle */}
                  <div className={`w-14 h-14 rounded-full border-2 bg-white flex items-center justify-center text-base font-extrabold shadow-sm ${step.colorClass}`}>
                    {step.num}
                  </div>

                  {/* Icon Box */}
                  <div className="p-3 rounded-2xl bg-[#FAF8F4] border border-[#C46A4A]/10 text-[#2C2420]/70">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg font-bold text-[#2C2420]">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#2C2420]/60 leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* SECTION 3: FINAL CALL TO ACTION CARD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[2.5rem] bg-gradient-to-br from-[#C46A4A] via-[#B85838] to-[#8C4230] text-white p-10 sm:p-16 text-center shadow-[0_20px_50px_rgba(196,106,74,0.3)] overflow-hidden space-y-6 max-w-4xl mx-auto"
        >
          {/* Decorative Subtle Glowing Background Light */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4845E]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#7A9E7E]/15 rounded-full blur-3xl pointer-events-none" />

          {/* Landmark Icon Pill */}
          <div className="inline-flex p-3.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-white/90 mx-auto">
            <Landmark className="w-6 h-6" />
          </div>

          <div className="space-y-2 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              {t['readyToStep'] || 'Ready to Step into History?'}
            </h2>
            <p className="text-white/70 text-xs sm:text-sm font-medium">
              {t['beginArJourney'] || 'Begin your AR heritage journey now — no download required.'}
            </p>
          </div>

          <div className="pt-2">
            <button
              onClick={() => setActiveView('scan')}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#B85838] font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-xl hover:bg-[#FAF8F4] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <span>{t['launchArExp'] || 'Launch AR Experience'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  );
};
