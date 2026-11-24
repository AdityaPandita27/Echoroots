import React, { useState, useEffect } from 'react';
import { CulturalStory, LanguageCode, Monument } from '../../types';
import { CULTURAL_STORIES_DATABASE } from '../../data/culturalStories';
import { MONUMENTS_DATABASE } from '../../data/monumentsData';
import { useTranslation } from '../../hooks/useTranslation';
import { getLocalizedArtisanName } from '../../data/artisanTranslations';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { Play, Pause, Heart, Landmark, Sparkles, Volume2, Mic, MapPin } from 'lucide-react';

interface LivingVoicesViewProps {
  language?: LanguageCode;
  onSelectMonument?: (monument: Monument) => void;
  onSupportArtisan?: (story: CulturalStory) => void;
}

export const LivingVoicesView: React.FC<LivingVoicesViewProps> = ({
  language = 'en',
  onSelectMonument,
  onSupportArtisan
}) => {
  const [activeStory, setActiveStory] = useState<CulturalStory>(CULTURAL_STORIES_DATABASE[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speechSupported, setSpeechSupported] = useState<boolean>(true);
  const t = useTranslation(language);

  // Speech Synthesis Cleanup
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Stop speech when activeStory or language changes
  useEffect(() => {
    setIsPlaying(false);
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }, [activeStory.id, language]);

  useEffect(() => {
    if (typeof window !== 'undefined' && !window.speechSynthesis) {
      setSpeechSupported(false);
    }
  }, []);

  const getLocalized = (field: Record<LanguageCode, string>) => field[language] || field['en'] || '';

  const getCategoryLabel = (category: CulturalStory['category']) => {
    switch (category) {
      case 'Artisan': return t['categoryArtisan'] || 'Artisan';
      case 'Local Elder': return t['categoryLocalElder'] || 'Local Elder';
      case 'Storyteller': return t['categoryStoryteller'] || 'Storyteller';
      case 'Cultural Practitioner': return t['categoryCulturalPractitioner'] || 'Cultural Practitioner';
      default: return category;
    }
  };

  const handleToggleAudio = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      setSpeechSupported(false);
      return;
    }

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    } else {
      window.speechSynthesis.cancel();
      const textToSpeak = getLocalized(activeStory.transcriptText);
      const utterance = new SpeechSynthesisUtterance(textToSpeak);

      const langMap: Record<LanguageCode, string> = {
        en: 'en-US', hi: 'hi-IN', fr: 'fr-FR', ja: 'ja-JP',
        es: 'es-ES', de: 'de-DE', it: 'it-IT', pt: 'pt-PT',
        ko: 'ko-KR', zh: 'zh-CN', ru: 'ru-RU', ar: 'ar-SA'
      };

      utterance.lang = langMap[language] || 'en-US';
      utterance.rate = 0.95;

      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => {
        setIsPlaying(false);
        setSpeechSupported(false);
      };

      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
    }
  };

  const handleOpenMonument = (monumentId?: string) => {
    if (!monumentId || !onSelectMonument) return;
    const found = MONUMENTS_DATABASE.find((m) => m.id === monumentId);
    if (found) {
      onSelectMonument(found);
    }
  };

  return (
    <div className="space-y-8 pb-12 text-[#2C2420] dark:text-[#F5EDE4] max-w-full mx-auto">
      {/* 1. HEADER SECTION */}
      <div className="p-6 sm:p-8 rounded-[2rem] bg-[#FAF8F4]/90 dark:bg-[#2C2420]/85 border border-[#C46A4A]/18 backdrop-blur-2xl shadow-xl transition-all text-center space-y-3">
        <div className="er-badge er-badge-green mb-1">
          <Mic className="w-3.5 h-3.5" />
          <span>{t['oralTraditionBadge'] || 'ORAL TRADITION & LIVING HERITAGE'}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#2C2420] dark:text-[#F5EDE4]">
          {t['livingVoicesTitle'] || 'Living Voices of India'}
        </h1>
        <p className="text-xs sm:text-sm text-[#2C2420]/70 dark:text-[#F5EDE4]/70 max-w-xl mx-auto leading-relaxed">
          {t['livingVoicesSubtitle'] || 'Listen to oral accounts from 7th generation master artisans, temple historians, desert bards, and community elders.'}
        </p>
      </div>

      {/* 2. FEATURED HERO STORY SECTION */}
      <div className="relative rounded-[2.5rem] border border-[#C46A4A]/25 backdrop-blur-2xl p-6 sm:p-8 shadow-2xl overflow-hidden bg-gradient-to-br from-[#FAF8F4]/95 via-[#FAF8F4]/80 to-[#C46A4A]/10 dark:from-[#2C2420]/95 dark:via-[#2C2420]/85 dark:to-[#C46A4A]/15 space-y-6">
        {/* Ambient Glow Orbs */}
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#C46A4A]/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#7A9E7E]/10 blur-3xl pointer-events-none" />

        {/* Top Control Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#C46A4A]/15">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#C46A4A]/15 border border-[#C46A4A]/30 text-[#C46A4A] text-[11px] font-bold uppercase tracking-wider">
              {getCategoryLabel(activeStory.category)}
            </span>
            <span className="text-xs font-semibold text-[#7A9E7E] flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>{activeStory.region}</span>
            </span>
          </div>

          {activeStory.monumentId && onSelectMonument && (
            <button
              type="button"
              onClick={() => handleOpenMonument(activeStory.monumentId)}
              className="px-3.5 py-1.5 rounded-full bg-[#7A9E7E]/15 border border-[#7A9E7E]/30 text-[#7A9E7E] hover:bg-[#7A9E7E] hover:text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Landmark className="w-3.5 h-3.5" />
              <span>{activeStory.monumentName}</span>
            </button>
          )}
        </div>

        {/* Hero Grid: Left Photo + Right Details */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left Artisan Visual Card */}
          <div className="md:col-span-5 relative rounded-2xl overflow-hidden border border-[#C46A4A]/20 shadow-xl group h-64 sm:h-72 lg:h-80">
            <ImageWithFallback
              src={activeStory.thumbnailUrl}
              alt={getLocalized(activeStory.title)}
              monumentName={activeStory.monumentName}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
              <div className="text-xs font-bold text-[#D4845E] uppercase tracking-wider">
                {getLocalizedArtisanName(activeStory.speaker, language)}
              </div>
              <div className="text-[11px] opacity-90">
                {getLocalized(activeStory.role)}
              </div>
            </div>
          </div>

          {/* Right Content & Actions */}
          <div className="md:col-span-7 space-y-5">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2C2420] dark:text-[#F5EDE4] leading-snug">
                {getLocalized(activeStory.title)}
              </h2>
              <div className="text-xs text-[#C46A4A] font-bold tracking-wide mt-1 uppercase">
                {getLocalizedArtisanName(activeStory.speaker, language)} • {getLocalized(activeStory.role)}
              </div>
            </div>

            {/* Verbatim Transcript */}
            <div className="space-y-2">
              <span className="text-[10px] text-[#C46A4A] uppercase font-bold tracking-wider block">
                {t['verbatimTranscript'] || 'VERBATIM TRANSCRIPT:'}
              </span>
              <p className="text-xs sm:text-sm leading-relaxed text-[#2C2420]/85 dark:text-[#F5EDE4]/85 italic bg-[#C46A4A]/8 p-4 rounded-2xl border border-[#C46A4A]/18">
                "{getLocalized(activeStory.transcriptText)}"
              </p>
            </div>

            {/* Audio Spectrum Animation */}
            {isPlaying && (
              <div className="p-3 rounded-2xl bg-[#7A9E7E]/15 border border-[#7A9E7E]/30 flex items-center gap-1.5 justify-center overflow-hidden">
                <Volume2 className="w-4 h-4 text-[#7A9E7E] animate-pulse mr-2" />
                {Array.from({ length: 20 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="w-1 rounded-full bg-[#7A9E7E] animate-pulse"
                    style={{
                      height: `${Math.sin(idx * 0.8) * 16 + 18}px`,
                      animationDuration: `${0.4 + (idx % 5) * 0.2}s`
                    }}
                  />
                ))}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleToggleAudio}
                disabled={!speechSupported}
                className={`${
                  isPlaying ? 'er-pill-btn-green' : 'er-pill-btn'
                } min-h-[44px] flex items-center gap-2 ${!speechSupported ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlaying ? (t['pauseNarration'] || 'PAUSE NARRATION') : (t['listenAudioNarration'] || 'LISTEN TO STORY')}</span>
              </button>

              {onSupportArtisan && (
                <button
                  type="button"
                  onClick={() => onSupportArtisan(activeStory)}
                  className="px-5 py-2.5 rounded-full bg-[#1E1B18] border border-[#C46A4A] text-[#C46A4A] text-xs font-bold hover:bg-[#C46A4A] hover:text-white transition-all cursor-pointer flex items-center gap-2 shadow-md min-h-[44px]"
                >
                  <Heart className="w-3.5 h-3.5 text-[#C46A4A]" />
                  <span>{t['supportArtisanBtn'] || 'SUPPORT THIS ARTISAN'}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Key Wisdom Badge */}
        <div className="relative z-10 p-4 rounded-2xl bg-[#7A9E7E]/12 border border-[#7A9E7E]/25 flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-[#7A9E7E] shrink-0" />
          <div>
            <div className="text-[10px] text-[#7A9E7E] dark:text-[#8FB393] uppercase font-bold tracking-wider">
              {t['heritageWisdom'] || 'HERITAGE WISDOM'}
            </div>
            <p className="text-xs font-bold text-[#2C2420] dark:text-[#F5EDE4]">
              {getLocalized(activeStory.keyWisdom)}
            </p>
          </div>
        </div>
      </div>

      {/* 3. INTERACTIVE STORY COLLECTION CARDS */}
      <div className="space-y-4 pt-2">
        <h3 className="text-sm font-bold tracking-widest uppercase text-[#C46A4A] flex items-center gap-2">
          <span>🎙️</span>
          <span>EXPLORE ALL CULTURAL STORIES & VOICES ({CULTURAL_STORIES_DATABASE.length})</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CULTURAL_STORIES_DATABASE.map((story) => {
            const isSelected = activeStory.id === story.id;
            const titleText = getLocalized(story.title);

            return (
              <div
                key={story.id}
                role="button"
                tabIndex={0}
                onClick={() => setActiveStory(story)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveStory(story);
                  }
                }}
                aria-label={`Select story ${titleText} by ${story.speaker}`}
                className={`p-4 rounded-2xl border backdrop-blur-xl transition-all duration-300 cursor-pointer flex gap-4 items-center group relative overflow-hidden ${
                  isSelected
                    ? 'liquid-glass-orange text-white border-white/40 shadow-lg scale-[1.02]'
                    : 'bg-[#FAF8F4]/90 dark:bg-[#2C2420]/80 border-[#C46A4A]/18 hover:border-[#C46A4A]/40 hover:-translate-y-0.5 text-[#2C2420] dark:text-[#F5EDE4] shadow-xs'
                }`}
              >
                <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-white/20">
                  <ImageWithFallback
                    src={story.thumbnailUrl}
                    alt={titleText}
                    monumentName={story.monumentName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {isSelected && (
                    <div className="absolute inset-0 bg-[#C46A4A]/40 flex items-center justify-center">
                      <Volume2 className="w-5 h-5 text-white animate-bounce" />
                    </div>
                  )}
                </div>

                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[10px] uppercase font-bold tracking-wider ${isSelected ? 'text-white/90' : 'text-[#C46A4A]'}`}>
                      {getCategoryLabel(story.category)}
                    </span>
                    {isSelected && (
                      <span className="px-2 py-0.5 rounded-full bg-white/20 text-white text-[9px] font-bold uppercase tracking-wider">
                        ACTIVE STORY
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-sm leading-snug truncate">{titleText}</h4>
                  <div className={`text-[11px] truncate ${isSelected ? 'text-white/80' : 'opacity-70'}`}>
                    {getLocalizedArtisanName(story.speaker, language)} • {story.region}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
