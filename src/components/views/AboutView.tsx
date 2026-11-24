import React from 'react';
import { ViewMode, LanguageCode } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';
import { 
  Sparkles, 
  Landmark, 
  Compass, 
  Map, 
  CloudSun, 
  Calendar, 
  WifiOff, 
  Volume2, 
  Globe2, 
  Code2, 
  Cpu, 
  Layers, 
  Heart, 
  Users, 
  ShieldCheck,
  ArrowRight
} from 'lucide-react';

interface AboutViewProps {
  setActiveView: (view: ViewMode) => void;
  isDarkMode?: boolean;
  language?: LanguageCode;
}

export const AboutView: React.FC<AboutViewProps> = ({ setActiveView, isDarkMode = true, language = 'en' }) => {
  const t = useTranslation(language);
  const features = [
    {
      title: t['aboutFeatCompanionTitle'] || 'AI Heritage Companion',
      description: t['aboutFeatCompanionDesc'] || 'Powered by Gemini AI to answer questions on 34+ Indian monuments, royal dynasties, and architectural secrets in real time.',
      icon: Sparkles,
      color: 'text-[#C46A4A]',
      bg: 'bg-[#C46A4A]/10 border-[#C46A4A]/20'
    },
    {
      title: t['aboutFeatScannerTitle'] || 'AR Monument Scanner',
      description: t['aboutFeatScannerDesc'] || 'Instant browser-based WebAR recognition that identifies monuments, eras, and architectural features directly through your camera.',
      icon: Landmark,
      color: 'text-[#D4845E]',
      bg: 'bg-[#D4845E]/10 border-[#D4845E]/20'
    },
    {
      title: t['aboutFeatMapTitle'] || 'Interactive Heritage Map',
      description: t['aboutFeatMapDesc'] || 'High-precision Leaflet map covering monuments, historical coordinates, and state-by-state heritage directories across India.',
      icon: Map,
      color: 'text-[#7A9E7E]',
      bg: 'bg-[#7A9E7E]/10 border-[#7A9E7E]/20'
    },
    {
      title: t['aboutFeatWeatherTitle'] || 'Live Weather Radar',
      description: t['aboutFeatWeatherDesc'] || 'Real-time temperature, wind speed, humidity, and 7-day climate forecasts for heritage locations powered by Open-Meteo.',
      icon: CloudSun,
      color: 'text-[#C46A4A]',
      bg: 'bg-[#C46A4A]/10 border-[#C46A4A]/20'
    },
    {
      title: t['aboutFeatPlannerTitle'] || 'Journey Planner',
      description: t['aboutFeatPlannerDesc'] || 'Custom multi-day itineraries with estimated ticket costs, travel times, daily schedules, and multi-currency budget breakdowns.',
      icon: Calendar,
      color: 'text-[#D4845E]',
      bg: 'bg-[#D4845E]/10 border-[#D4845E]/20'
    },
    {
      title: t['aboutFeatOfflineTitle'] || 'Offline Support',
      description: t['aboutFeatOfflineDesc'] || 'Downloadable vector map tiles, offline turn-by-turn waypoints, audio briefing guides, and emergency numbers for remote travel.',
      icon: WifiOff,
      color: 'text-[#7A9E7E]',
      bg: 'bg-[#7A9E7E]/10 border-[#7A9E7E]/20'
    },
    {
      title: t['aboutFeatStoriesTitle'] || 'Heritage Stories',
      description: t['aboutFeatStoriesDesc'] || 'Verbatim oral accounts and recorded traditions from 7th generation master artisans, desert bards, and community elders.',
      icon: Volume2,
      color: 'text-[#C46A4A]',
      bg: 'bg-[#C46A4A]/10 border-[#C46A4A]/20'
    },
    {
      title: t['aboutFeatMultilingualTitle'] || 'Multilingual Experience',
      description: t['aboutFeatMultilingualDesc'] || 'Available in English, Hindi, and regional languages to make Indian heritage accessible to every citizen in their mother tongue.',
      icon: Globe2,
      color: 'text-[#7A9E7E]',
      bg: 'bg-[#7A9E7E]/10 border-[#7A9E7E]/20'
    }
  ];

  const techStack = [
    { name: 'React', category: t['uiFramework'] || 'UI Framework', icon: Code2, badge: 'Frontend' },
    { name: 'TypeScript', category: t['typeSafeLogic'] || 'Type-Safe Logic', icon: Cpu, badge: 'Language' },
    { name: 'Leaflet', category: t['cartographyMaps'] || 'Cartography & Maps', icon: Map, badge: 'GIS Engine' },
    { name: 'Gemini AI', category: t['visionConversationalAi'] || 'Vision & Conversational AI', icon: Sparkles, badge: 'Intelligence' },
    { name: 'Open-Meteo', category: t['liveClimateData'] || 'Live Climate Data', icon: CloudSun, badge: 'Weather API' },
    { name: 'Tailwind CSS', category: t['stylingDesignTokens'] || 'Styling & Design Tokens', icon: Layers, badge: 'Styling' }
  ];

  const teamMembers = [
    { name: 'Shubh Vaishnoi' },
    { name: 'Aditya Pandita' }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-16 pb-20 animate-fade-in text-[#2C2420] dark:text-[#F5EDE4]">
      
      {/* 1. HERO SECTION */}
      <section className="relative rounded-[2.5rem] bg-[#1E1B18] text-white p-8 sm:p-14 overflow-hidden border border-[#C46A4A]/25 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        {/* Background glow effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C46A4A]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#7A9E7E]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="er-badge er-badge-terracotta">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t['heritageReimaginedBadge'] || 'HERITAGE REIMAGINED THROUGH TECHNOLOGY'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            {(() => {
              const fullHeading = t['aboutEchoRoots'] || t['aboutEchoGuide'] || (language === 'hi' ? 'इकोरूट्स के बारे में' : `${t['aboutHeading'] || 'About'} EchoRoots`);
              const brand = fullHeading.includes('इकोरूट्स') ? 'इकोरूट्स' : 'EchoRoots';
              if (fullHeading.includes(brand)) {
                const parts = fullHeading.split(brand);
                return (
                  <>
                    {parts[0]}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4845E] via-[#C46A4A] to-[#B85838]">
                      {brand}
                    </span>
                    {parts[1]}
                  </>
                );
              }
              return (
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4845E] via-[#C46A4A] to-[#B85838]">
                  {fullHeading}
                </span>
              );
            })()}
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-stone-300 leading-relaxed">
            {t['aboutDescription'] || (language === 'hi' ? "इकोरूट्स एक इमर्सिव डिजिटल हेरिटेज साथी है जो भारत की 5,000 साल पुरानी वास्तुकला और सांस्कृतिक विरासत को संरक्षित व प्रदर्शित करने के लिए समर्पित है। वेब-आधारित WebAR, संवादी एआई, इंटरैक्टिव मानचित्र और मौखिक इतिहास के संयोजन से, हम दुनियाभर के यात्रियों और नागरिकों के लिए प्राचीन स्मारकों को जीवंत बनाते हैं।" : "EchoRoots is an immersive digital heritage companion dedicated to preserving and celebrating India's 5,000-year-old architectural and cultural legacy. By combining browser-native WebAR, conversational AI, interactive cartography, and living oral histories, we bring ancient monuments to life for travelers and citizens worldwide.")}
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => setActiveView('discover')}
              className="er-pill-btn"
            >
              <span>{t['exploreMonumentsBtn'] || 'Explore Monuments'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveView('echo_ai')}
              className="er-pill-btn-secondary"
            >
              <span>{t['chatWithEchoBtn'] || 'Chat with Echo AI'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. MISSION SECTION */}
      <section className="p-8 sm:p-12 rounded-[2rem] bg-[#FAF8F4]/90 dark:bg-[#2C2420]/85 border border-[#C46A4A]/20 backdrop-blur-2xl shadow-xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#7A9E7E]/15 border border-[#7A9E7E]/30 flex items-center justify-center text-[#7A9E7E]">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <div className="er-badge er-badge-green mb-1">{t['ourPurposeBadge'] || 'OUR PURPOSE'}</div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2C2420] dark:text-[#F5EDE4]">
              {t['ourCoreMissionTitle'] || 'Our Core Mission'}
            </h2>
          </div>
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-[#2C2420]/80 dark:text-[#F5EDE4]/80">
          {t['missionDescription'] || 'India is home to over 4,000 protected monuments and tens of thousands of sacred architectural treasures. Yet millions of stories, elder oral traditions, and craftsmanship secrets remain unrecorded.'}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
          <div className="p-5 rounded-2xl bg-[#C46A4A]/8 border border-[#C46A4A]/15 space-y-2">
            <div className="text-sm font-bold text-[#C46A4A] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              <span>{t['digitalPreservationTitle'] || 'Digital Preservation'}</span>
            </div>
            <p className="text-xs text-[#2C2420]/70 dark:text-[#F5EDE4]/70 leading-relaxed">
              {t['digitalPreservationDesc'] || 'Archiving architectural nuances, acoustic properties, and elder memories into permanent digital repositories.'}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#7A9E7E]/8 border border-[#7A9E7E]/15 space-y-2">
            <div className="text-sm font-bold text-[#7A9E7E] flex items-center gap-2">
              <Globe2 className="w-4 h-4" />
              <span>{t['universalAccessTitle'] || 'Universal Access'}</span>
            </div>
            <p className="text-xs text-[#2C2420]/70 dark:text-[#F5EDE4]/70 leading-relaxed">
              {t['universalAccessDesc'] || 'Eliminating barriers by providing instant web-based AR, offline map packages, and 12+ regional translations.'}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#D4845E]/8 border border-[#D4845E]/15 space-y-2">
            <div className="text-sm font-bold text-[#D4845E] flex items-center gap-2">
              <Heart className="w-4 h-4" />
              <span>{t['artisanSupportTitle'] || 'Artisan Support'}</span>
            </div>
            <p className="text-xs text-[#2C2420]/70 dark:text-[#F5EDE4]/70 leading-relaxed">
              {t['artisanSupportDesc'] || 'Empowering local craftspeople, temple guides, and bards keeping traditions alive through direct digital appreciation.'}
            </p>
          </div>
        </div>
      </section>

      {/* 3. FEATURES GRID */}
      <section className="space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="er-badge er-badge-terracotta mx-auto">{t['platformCapabilitiesBadge'] || 'PLATFORM CAPABILITIES'}</div>
          <h2 className="text-3xl sm:text-4xl font-extrabold">
            {t['comprehensiveHeritageSuiteTitle'] || 'Comprehensive Heritage Suite'}
          </h2>
          <p className="text-xs sm:text-sm opacity-70">
            {t['comprehensiveHeritageSuiteSubtitle'] || 'Eight interconnected modules engineered to elevate every heritage discovery journey.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-[2rem] bg-[#FAF8F4] dark:bg-[#2C2420]/80 border border-[#C46A4A]/15 shadow-md hover:shadow-xl hover:border-[#C46A4A]/35 transition-all duration-300 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${feat.bg} ${feat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#2C2420] dark:text-[#F5EDE4]">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-[#2C2420]/70 dark:text-[#F5EDE4]/70 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. TECHNOLOGY SECTION */}
      <section className="p-8 sm:p-12 rounded-[2rem] bg-[#1E1B18] text-white border border-[#C46A4A]/20 shadow-2xl space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-[#C46A4A]/15">
          <div>
            <div className="er-badge er-badge-green mb-2">{t['engineeringArchitectureBadge'] || 'ENGINEERING ARCHITECTURE'}</div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F5EDE4]">
              {t['poweredByWebStackTitle'] || 'Powered by Modern Web Stack'}
            </h2>
          </div>
          <span className="text-xs text-[#C46A4A] font-semibold">{t['clientFirstEdgeReady'] || '100% Client-First & Edge Ready'}</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {techStack.map((tech, idx) => {
            const Icon = tech.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#2C2420] border border-[#C46A4A]/20 text-center space-y-2 hover:border-[#C46A4A] transition-all duration-280"
              >
                <div className="w-10 h-10 mx-auto rounded-xl bg-[#C46A4A]/15 border border-[#C46A4A]/30 flex items-center justify-center text-[#D4845E]">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-sm font-bold text-[#F5EDE4]">{tech.name}</div>
                <div className="text-[10px] text-[#7A9E7E] font-semibold">{tech.category}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. TEAM / PROJECT SECTION */}
      <section className="space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="er-badge er-badge-green mx-auto">{t['peopleBehindProjectBadge'] || 'PEOPLE BEHIND THE PROJECT'}</div>
          <h2 className="text-3xl sm:text-4xl font-extrabold">
            {t['teamTitle'] || 'Heritage Research & Technology Team'}
          </h2>
          <p className="text-xs sm:text-sm opacity-70">
            {t['teamSubtitle'] || 'A passionate coalition of historians, software engineers, and cultural preservationists.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              className="p-8 rounded-[2rem] bg-[#FAF8F4] dark:bg-[#2C2420]/80 border border-[#C46A4A]/15 text-center flex items-center justify-center shadow-md hover:shadow-xl transition-all duration-300"
            >
              <h3 className="text-xl font-extrabold text-[#2C2420] dark:text-[#F5EDE4]">{member.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* 6. FOOTER CARD */}
      <section className="rounded-[2.5rem] bg-gradient-to-br from-[#C46A4A] via-[#B85838] to-[#8C4230] text-white p-10 sm:p-14 text-center shadow-[0_20px_50px_rgba(196,106,74,0.3)] space-y-4 max-w-4xl mx-auto">
        <div className="w-12 h-12 mx-auto rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white">
          <Heart className="w-6 h-6 fill-white" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight max-w-2xl mx-auto leading-snug">
          {t['aboutFooterQuote'] || '"Built to make India\'s heritage more accessible through modern technology."'}
        </h2>
        <p className="text-xs sm:text-sm text-white/80 font-medium">
          {t['aboutFooterSubtitle'] || 'Preserving history for future generations, one monument at a time.'}
        </p>
      </section>

    </div>
  );
};
