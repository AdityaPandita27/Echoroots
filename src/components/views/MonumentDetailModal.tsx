import React, { useState, useEffect } from 'react';
import { Monument, WeatherData, CurrencyCode, LanguageCode, CulturalStory } from '../../types';
import { fetchLiveWeather, translateWeatherCondition, translateWeekday } from '../../services/weatherService';
import { formatCurrency } from '../../services/currencyService';
import { useTranslation } from '../../hooks/useTranslation';
import { CULTURAL_STORIES_DATABASE } from '../../data/culturalStories';
import { getLocalizedMonument } from '../../data/monumentsData';

import { ImageWithFallback } from '../common/ImageWithFallback';

interface MonumentDetailModalProps {
  monument: Monument;
  onClose: () => void;
  onOpen3D: (monument: Monument) => void;
  onStartQuiz: (monument: Monument) => void;
  currency: CurrencyCode;
  language?: LanguageCode;
  isDarkMode?: boolean;
  onSupportArtisan?: (story: CulturalStory) => void;
}

export const MonumentDetailModal: React.FC<MonumentDetailModalProps> = ({
  monument: rawMonument,
  onClose,
  onOpen3D,
  onStartQuiz,
  currency,
  language = 'en',
  isDarkMode = true,
  onSupportArtisan
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'weather' | 'facts'>('overview');
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const t = useTranslation(language);
  const monument = React.useMemo(() => getLocalizedMonument(rawMonument, language), [rawMonument, language]);

  useEffect(() => {
    let isCurrent = true;
    setWeatherData(null);
    fetchLiveWeather(monument.location, monument.state, monument.coordinates).then((data) => {
      if (isCurrent) setWeatherData(data);
    });
    return () => {
      isCurrent = false;
    };
  }, [monument]);

  // Keyboard accessibility: Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Format location string cleanly without duplicating state name
  const formattedLocation = monument.location.toLowerCase().includes(monument.state.toLowerCase())
    ? monument.location
    : `${monument.location}, ${monument.state}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={monument.name}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-2xl animate-fade-in overflow-y-auto"
    >
      <div className={`relative w-full max-w-4xl my-auto rounded-[2rem] border shadow-[0_20px_60px_rgba(0,0,0,0.4)] overflow-hidden transition-all duration-300 ${
        isDarkMode
          ? 'bg-[#1E1B18]/95 border-[#C46A4A]/25 text-[#F5EDE4]'
          : 'bg-[#FAF8F4]/98 border-[#C46A4A]/20 text-[#2C2420]'
      }`}>
        {/* Top Banner: HD Photo */}
        <div className="relative w-full overflow-hidden">
          <div className="relative h-72 sm:h-96 w-full overflow-hidden">
            <ImageWithFallback
              src={monument.imageUrl}
              alt={monument.name}
              monumentName={monument.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className={`absolute inset-0 bg-gradient-to-t via-transparent to-black/20 ${
              isDarkMode ? 'from-[#1E1B18] via-[#1E1B18]/40' : 'from-[#FAF8F4] via-[#FAF8F4]/40'
            }`} />
          </div>

          {/* Close Button */}
          <div className="absolute top-4 right-4 z-30 flex justify-end items-center pointer-events-auto">
            <button
              onClick={onClose}
              aria-label="Close detail modal"
              className="w-9 h-9 rounded-full bg-black/60 border border-white/30 flex items-center justify-center text-white hover:bg-[#C46A4A] transition-all duration-280 cursor-pointer shadow-lg font-bold"
            >
              ✕
            </button>
          </div>

          {/* Title Banner overlay */}
          <div className="absolute bottom-6 left-6 right-6 space-y-2">
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-[#C46A4A] text-white text-xs font-bold uppercase shadow-sm">
                {monument.state}
              </span>
              <span className={`px-3 py-1 rounded-full border text-xs font-bold ${
                isDarkMode ? 'bg-[#7A9E7E]/20 border-[#7A9E7E]/40 text-[#8FB393]' : 'bg-[#7A9E7E]/15 border-[#7A9E7E]/30 text-[#4D7351]'
              }`}>
                {monument.era}
              </span>
              {monument.unesco && (
                <span className="px-3 py-1 rounded-full bg-[#D4845E]/20 border border-[#D4845E]/40 text-[#D4845E] text-xs font-bold shadow-sm">
                  {t['unescoHeritage'] || 'UNESCO WORLD HERITAGE'}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold drop-shadow-md">
              {monument.name}
            </h1>
            <div className="text-xs text-[#C46A4A] font-semibold">
              📍 {formattedLocation} • {t['builtBy'] || 'Built by'} {monument.builder || t['ancientRoyalMasters'] || 'Ancient Royal Masters'}
            </div>
          </div>
        </div>

        {/* Modal Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Quick Action Bar */}
          <div className={`flex flex-wrap justify-between items-center gap-3 p-4 rounded-3xl border ${
            isDarkMode ? 'bg-[#C46A4A]/10 border-[#C46A4A]/20' : 'bg-[#C46A4A]/8 border-[#C46A4A]/15'
          }`}>
            <div className="flex gap-4 items-center">
              <div>
                <div className={`text-[10px] uppercase font-bold ${isDarkMode ? 'text-[#F5EDE4]/50' : 'text-[#2C2420]/50'}`}>
                  {t['entryTicket'] || 'ENTRY TICKET'}
                </div>
                <div className="text-sm font-bold text-[#C46A4A]">
                  {formatCurrency(monument.avgTicketPriceINR ?? 0, currency)}
                </div>
              </div>

              {weatherData && (
                <div className="pl-4 border-l border-[#C46A4A]/15">
                  <div className={`text-[10px] uppercase font-bold ${isDarkMode ? 'text-[#F5EDE4]/50' : 'text-[#2C2420]/50'}`}>
                    {t['liveWeatherAtSite'] || 'LIVE WEATHER'}
                  </div>
                  <div className="text-sm font-bold text-[#7A9E7E] dark:text-[#8FB393]">
                    {weatherData.tempC}°C • {translateWeatherCondition(weatherData.condition, t)}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2.5">
              {(() => {
                const artisanStory = CULTURAL_STORIES_DATABASE.find((s) => s.monumentId === monument.id);
                if (artisanStory && onSupportArtisan) {
                  return (
                    <button
                      onClick={() => {
                        onClose();
                        onSupportArtisan(artisanStory);
                      }}
                      className="px-4 py-2 rounded-full bg-[#7A9E7E] text-white text-xs font-bold hover:bg-[#8FB393] transition-all duration-280 cursor-pointer shadow-md flex items-center gap-1.5 min-h-[44px]"
                      aria-label={`${t['supportArtisanBtn'] || '🤝 SUPPORT THIS ARTISAN'} - ${artisanStory.speaker}`}
                    >
                      <span>🤝</span>
                      <span>{t['supportArtisanBtn'] || 'SUPPORT THIS ARTISAN'}</span>
                    </button>
                  );
                }
                return null;
              })()}
              <button
                onClick={() => onOpen3D(monument)}
                className="px-4 py-2 rounded-full bg-[#C46A4A] text-white text-xs font-bold hover:bg-[#D4845E] transition-all duration-280 cursor-pointer shadow-md flex items-center gap-1.5 min-h-[44px]"
                aria-label={`${t['view3d'] || 'VIEW 3D MODEL'} ${monument.name}`}
              >
                <span>📦</span>
                <span>{t['view3d'] || 'VIEW 3D MODEL'}</span>
              </button>
              <button
                onClick={() => onStartQuiz(monument)}
                className="er-pill-btn-green text-xs min-h-[44px]"
                aria-label={`${t['takeHeritageQuiz'] || 'TAKE HERITAGE QUIZ'} ${monument.name}`}
              >
                🏆 {t['takeHeritageQuiz'] || 'TAKE HERITAGE QUIZ'}
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 border-b border-[#C46A4A]/12 pb-3 overflow-x-auto scrollbar-none">
            {[
              { id: 'overview', label: t['tabOverview'] || 'Overview & History' },
              { id: 'architecture', label: t['tabArchitecture'] || 'Architecture & Craft' },
              { id: 'weather', label: t['tabWeather'] || 'Live Weather & Forecast' },
              { id: 'facts', label: t['tabFacts'] || 'Historical Facts' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-full text-xs transition-all duration-280 cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-[#C46A4A] to-[#D4845E] text-white font-bold shadow-md'
                    : isDarkMode
                    ? 'text-[#F5EDE4]/60 hover:text-[#C46A4A] hover:bg-[#C46A4A]/10'
                    : 'text-[#2C2420]/60 hover:text-[#C46A4A] hover:bg-[#C46A4A]/8'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className={`space-y-4 text-sm leading-relaxed ${isDarkMode ? 'text-[#F5EDE4]/85' : 'text-[#2C2420]/85'}`}>
              <p className={`text-base italic border-l-3 border-[#C46A4A] pl-4 py-1 ${isDarkMode ? 'text-[#F5EDE4]' : 'text-[#2C2420]'}`}>
                "{monument.shortDescription}"
              </p>
              <p>{monument.fullHistory}</p>

              {/* Cultural Significance */}
              {monument.culturalSignificance && (
                <div className={`p-4 rounded-3xl border space-y-1.5 ${
                  isDarkMode ? 'bg-[#7A9E7E]/10 border-[#7A9E7E]/20' : 'bg-[#7A9E7E]/8 border-[#7A9E7E]/15'
                }`}>
                  <h4 className="font-bold text-[#7A9E7E] dark:text-[#8FB393] text-xs uppercase">
                    {t['culturalSignificanceHeader'] || 'CULTURAL SIGNIFICANCE'}
                  </h4>
                  <p className={`text-xs ${isDarkMode ? 'text-[#F5EDE4]/80' : 'text-[#2C2420]/80'}`}>
                    {monument.culturalSignificance}
                  </p>
                </div>
              )}

              {/* Why Famous */}
              <div className={`p-4 rounded-3xl border space-y-1.5 ${
                isDarkMode ? 'bg-[#C46A4A]/10 border-[#C46A4A]/20' : 'bg-[#C46A4A]/8 border-[#C46A4A]/15'
              }`}>
                <h4 className="font-bold text-[#C46A4A] text-xs uppercase">{t['whyFamousHeader'] || 'WHY IT IS FAMOUS'}</h4>
                <p className={`text-xs ${isDarkMode ? 'text-[#F5EDE4]/70' : 'text-[#2C2420]/70'}`}>{monument.whyFamous}</p>
              </div>

              {/* Best Time to Visit */}
              {monument.bestMonthsToVisit && monument.bestMonthsToVisit.length > 0 && (
                <div className={`p-4 rounded-3xl border space-y-1.5 ${
                  isDarkMode ? 'bg-[#D4845E]/10 border-[#D4845E]/20' : 'bg-[#D4845E]/8 border-[#D4845E]/15'
                }`}>
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-[#D4845E] text-xs uppercase">
                      🗓️ {t['bestMonthsToVisit'] || 'BEST MONTHS TO VISIT'}
                    </h4>
                    <span className="text-[11px] font-bold text-[#7A9E7E] dark:text-[#8FB393]">
                      {monument.bestMonthsToVisit.join(', ')}
                    </span>
                  </div>
                  {monument.bestMonthsReason && (
                    <p className={`text-xs ${isDarkMode ? 'text-[#F5EDE4]/70' : 'text-[#2C2420]/70'}`}>
                      {monument.bestMonthsReason}
                    </p>
                  )}
                </div>
              )}

              {/* Nearby Attractions */}
              {monument.nearbyAttractions && monument.nearbyAttractions.length > 0 && (
                <div className="space-y-2 pt-1">
                  <h4 className="font-bold text-[#C46A4A] text-xs uppercase">
                    📍 {t['nearbyAttractions'] || 'NEARBY ATTRACTIONS'}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {monument.nearbyAttractions.map((attr, aIdx) => (
                      <span
                        key={aIdx}
                        className={`px-3 py-1 rounded-full text-xs font-medium border ${
                          isDarkMode
                            ? 'bg-[#1E1B18] border-[#C46A4A]/25 text-[#F5EDE4]/80'
                            : 'bg-white border-[#C46A4A]/20 text-[#2C2420]/80'
                        }`}
                      >
                        {attr}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'architecture' && (
            <div className={`space-y-4 text-sm leading-relaxed ${isDarkMode ? 'text-[#F5EDE4]/85' : 'text-[#2C2420]/85'}`}>
              <div className={`p-4 rounded-3xl border flex flex-wrap justify-between gap-3 text-xs ${
                isDarkMode ? 'bg-[#1E1B18] border-[#C46A4A]/20' : 'bg-white border-[#C46A4A]/15'
              }`}>
                <div>
                  <span className="opacity-50 block uppercase text-[10px] font-bold">{t['builtCentury'] || 'BUILT CENTURY'}</span>
                  <span className="font-bold text-[#C46A4A]">{monument.builtCentury}</span>
                </div>
                <div>
                  <span className="opacity-50 block uppercase text-[10px] font-bold">{t['category'] || 'CATEGORY'}</span>
                  <span className="font-bold text-[#7A9E7E] dark:text-[#8FB393]">{monument.category}</span>
                </div>
                <div>
                  <span className="opacity-50 block uppercase text-[10px] font-bold">{t['builder'] || 'BUILDER'}</span>
                  <span className="font-bold">{monument.builder || t['ancientRoyalMasters'] || 'Ancient Royal Masters'}</span>
                </div>
              </div>

              <p>{monument.architectureDetails}</p>

              <div className={`p-4 rounded-3xl border space-y-1.5 ${
                isDarkMode ? 'bg-[#D4845E]/10 border-[#D4845E]/20' : 'bg-[#D4845E]/8 border-[#D4845E]/15'
              }`}>
                <h4 className="font-bold text-[#D4845E] text-xs uppercase">{t['archHighlightsHeader'] || 'ARCHITECTURAL HIGHLIGHTS'}</h4>
                <p className={`text-xs ${isDarkMode ? 'text-[#F5EDE4]/70' : 'text-[#2C2420]/70'}`}>
                  {t['archHighlightsDesc'] || 'Crafted with precision geometric alignment, acoustic resonant halls, and intricate natural stone work.'}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'weather' && (
            weatherData ? (
              <div className="space-y-4">
                <div className={`p-5 rounded-3xl border flex justify-between items-center ${
                  isDarkMode ? 'bg-[#C46A4A]/10 border-[#C46A4A]/20' : 'bg-[#C46A4A]/8 border-[#C46A4A]/15'
                }`}>
                  <div>
                    <div className="text-xs text-[#7A9E7E] dark:text-[#8FB393] uppercase font-bold">
                      {t['currentConditions'] || 'CURRENT CONDITIONS'}
                    </div>
                    <div className={`text-3xl font-bold mt-1 ${isDarkMode ? 'text-[#F5EDE4]' : 'text-[#2C2420]'}`}>
                      {weatherData.tempC}°C
                    </div>
                    <div className={`text-xs ${isDarkMode ? 'text-[#F5EDE4]/60' : 'text-[#2C2420]/60'}`}>
                      {t['feelsLike'] || 'Feels like'} {weatherData.feelsLikeC}°C • {translateWeatherCondition(weatherData.condition, t)}
                    </div>
                  </div>

                  <div className={`text-right text-xs space-y-1 ${isDarkMode ? 'text-[#F5EDE4]/70' : 'text-[#2C2420]/70'}`}>
                    <div>💧 {t['humidity'] || 'Humidity'}: {weatherData.humidityPct}%</div>
                    <div>💨 {t['windSpeed'] || 'Wind'}: {weatherData.windSpeedKmh} km/h</div>
                    <div>🌅 {t['sunrise'] || 'Sunrise'}: {weatherData.sunrise}</div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs text-[#C46A4A] font-bold uppercase mb-3">{t['forecast7Days'] || '7-DAY LIVE FORECAST'}</h4>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 overflow-x-auto pb-1">
                    {weatherData.forecast.map((f, fIdx) => (
                      <div
                        key={fIdx}
                        className={`p-2.5 rounded-2xl border text-center text-xs ${
                          isDarkMode ? 'bg-[#C46A4A]/10 border-[#C46A4A]/15' : 'bg-[#C46A4A]/8 border-[#C46A4A]/12'
                        }`}
                      >
                        <div className="text-[#C46A4A] font-bold truncate">{translateWeekday(f.day, language)}</div>
                        <div className={`font-bold my-1 ${isDarkMode ? 'text-[#F5EDE4]' : 'text-[#2C2420]'}`}>{f.tempMaxC}°</div>
                        <div className={`text-[10px] ${isDarkMode ? 'text-[#F5EDE4]/40' : 'text-[#2C2420]/40'}`}>{f.tempMinC}°</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className={`p-8 rounded-3xl border text-center space-y-3 ${
                isDarkMode ? 'bg-[#C46A4A]/8 border-[#C46A4A]/15' : 'bg-[#C46A4A]/5 border-[#C46A4A]/12'
              }`}>
                <div className="text-3xl animate-bounce">🌦️</div>
                <div className="text-sm font-bold text-[#C46A4A]">
                  {t['weatherLoading'] || 'Fetching Live Weather Data...'}
                </div>
                <p className={`text-xs max-w-md mx-auto ${isDarkMode ? 'text-[#F5EDE4]/60' : 'text-[#2C2420]/60'}`}>
                  {t['weatherLoadingDesc'] || 'Connecting to satellite weather sensors for temperature, humidity, and 7-day forecast.'}
                </p>
              </div>
            )
          )}

          {activeTab === 'facts' && (
            <div className="space-y-4">
              {/* Audio Story section if present */}
              {monument.audioStory && (
                <div className={`p-4 rounded-2xl border space-y-2 ${
                  isDarkMode ? 'bg-[#7A9E7E]/10 border-[#7A9E7E]/25' : 'bg-[#7A9E7E]/8 border-[#7A9E7E]/20'
                }`}>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-[#7A9E7E] dark:text-[#8FB393] uppercase">
                      🎧 {t['audioStoryTitle'] || 'AUDIO HERITAGE STORY'}
                    </span>
                    <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#7A9E7E]/20 text-[#7A9E7E] font-bold">
                      {monument.audioStory.duration}
                    </span>
                  </div>
                  <div className="text-xs font-bold">
                    {monument.audioStory.narrator} <span className="font-normal opacity-70">({monument.audioStory.narratorRole})</span>
                  </div>
                  <p className="text-xs italic opacity-90 border-l-2 border-[#7A9E7E] pl-3 py-1">
                    "{monument.audioStory.transcript}"
                  </p>
                </div>
              )}

              {/* Historical facts list */}
              <div className="space-y-3">
                {(monument.historicalFacts || monument.interestingFacts || []).map((fact, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-2xl border text-xs flex gap-3 items-start ${
                      isDarkMode
                        ? 'bg-[#C46A4A]/8 border-[#C46A4A]/15 text-[#F5EDE4]/85'
                        : 'bg-[#C46A4A]/6 border-[#C46A4A]/12 text-[#2C2420]/85'
                    }`}
                  >
                    <span className="text-[#C46A4A] font-bold">0{idx + 1}.</span>
                    <p>{fact}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
