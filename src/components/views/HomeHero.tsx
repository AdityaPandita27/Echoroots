import React, { useState } from 'react';
import { ViewMode, Monument, LanguageCode, CurrencyCode } from '../../types';
import { MONUMENTS_DATABASE, getLocalizedMonument } from '../../data/monumentsData';
import { useTranslation } from '../../hooks/useTranslation';
import { formatCurrency } from '../../services/currencyService';
import { ImageWithFallback } from '../common/ImageWithFallback';

interface HomeHeroProps {
  setActiveView: (view: ViewMode) => void;
  onSelectMonument: (monument: Monument) => void;
  onOpen3D: (monument: Monument) => void;
  language: LanguageCode;
  currency: CurrencyCode;
  savedMonumentIds: string[];
  onToggleSaveMonument: (id: string) => void;
  isDarkMode?: boolean;
}

export const HomeHero: React.FC<HomeHeroProps> = ({
  setActiveView,
  onSelectMonument,
  onOpen3D,
  language,
  currency,
  savedMonumentIds,
  onToggleSaveMonument,
  isDarkMode = true
}) => {
  const [selectedStateFilter, setSelectedStateFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [miniEchoInput, setMiniEchoInput] = useState<string>('');
  const [autoRotate3D, setAutoRotate3D] = useState<boolean>(true);

  const t = useTranslation(language);
  const statesList = ['ALL', 'Rajasthan', 'Uttar Pradesh', 'Delhi', 'Gujarat', 'Karnataka', 'Tamil Nadu', 'Maharashtra', 'Madhya Pradesh', 'Odisha', 'Telangana', 'Punjab', 'West Bengal', 'Bihar'];

  const filteredMonuments = MONUMENTS_DATABASE.filter((m) => {
    const locM = getLocalizedMonument(m, language);
    const matchesState = selectedStateFilter === 'ALL' || m.state === selectedStateFilter;
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      searchQuery.trim() === '' ||
      locM.name.toLowerCase().includes(q) ||
      m.name.toLowerCase().includes(q) ||
      (m.hindiName && m.hindiName.includes(searchQuery)) ||
      locM.location.toLowerCase().includes(q) ||
      locM.state.toLowerCase().includes(q) ||
      locM.era.toLowerCase().includes(q);
    return matchesState && matchesQuery;
  }).map((m) => getLocalizedMonument(m, language));

  const tajMahalMonument = React.useMemo(() => {
    const base = MONUMENTS_DATABASE.find((m) => m.id === 'taj_mahal') || MONUMENTS_DATABASE[0];
    return getLocalizedMonument(base, language);
  }, [language]);

  return (
    <div className="space-y-12 pb-16">
      {/* MAIN CINEMATIC HERO DASHBOARD STAGE */}
      <div className={`relative rounded-[2rem] overflow-hidden border backdrop-blur-2xl transition-all shadow-2xl ${
        isDarkMode
          ? 'bg-[#1E1B18] border-[#C46A4A]/20 shadow-[0_20px_60px_rgba(0,0,0,0.6)]'
          : 'bg-[#1E1B18] border-[#C46A4A]/15 shadow-[0_16px_50px_rgba(0,0,0,0.4)]'
      }`}>
        <div className="relative min-h-[580px] lg:min-h-[660px] w-full overflow-hidden flex flex-col justify-center items-center p-6 sm:p-12">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=2000&q=90"
            alt="Taj Mahal Sunset Atmospheric"
            monumentName="Taj Mahal"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center scale-105 filter brightness-[0.6] contrast-110 saturate-[0.85]"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-[#1E1B18]/70 via-[#1E1B18]/35 to-[#1E1B18]/90" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(30,27,24,0.75)_100%)] pointer-events-none" />
          <div className="absolute inset-0 opacity-8 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto text-center px-4 space-y-6 my-auto pt-6">
            <div className="er-badge er-badge-green backdrop-blur-xl shadow-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7A9E7E] animate-ping" />
              <span>{t['webarBadge'] || 'WEBAR · HERITAGE PRESERVATION · INDIA'}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08] drop-shadow-2xl">
              {t['bringingIndia'] || "Bringing India's"}<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4845E] via-[#C46A4A] to-[#B85838] font-serif italic drop-shadow-md">
                {t['heritageToLife'] || 'Heritage to Life'}
              </span><br />
              {t['throughAR'] || 'Through Augmented Reality.'}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-stone-200/90 font-normal leading-relaxed max-w-2xl mx-auto drop-shadow-md">
              {t['heroSubtitle'] || 'Scan any Indian monument. Instantly unlock centuries of history, elder stories, architectural secrets — and a direct way to support the artisans keeping traditions alive.'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <button
                onClick={() => setActiveView('scan')}
                className="er-pill-btn"
              >
                <span>{t['tryArExperience'] || 'TRY AR EXPERIENCE'}</span>
              </button>

              <button
                onClick={() => setActiveView('live_map')}
                className="er-pill-btn-secondary"
              >
                <span>{t['heritageMap'] || 'HERITAGE MAP'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM ROW OF 6 FEATURE CARDS */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {[
          {
            title: '34+',
            subtitle: t['heritageMonuments'] || 'Heritage Monuments',
            img: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=300&q=80',
            onClick: () => setActiveView('discover')
          },
          {
            title: 'Interactive',
            subtitle: t['interactiveHeritageMap'] || 'Heritage Map',
            img: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=300&q=80',
            onClick: () => setActiveView('live_map')
          },
          {
            title: 'AI Powered',
            subtitle: t['aiPoweredScanner'] || 'Scanner',
            icon: '📷',
            onClick: () => setActiveView('scan')
          },
          {
            title: 'Personalized',
            subtitle: t['personalizedTravelPlan'] || 'Travel Plan',
            icon: '📍',
            onClick: () => setActiveView('plan_journey')
          },
          {
            title: 'Live Weather',
            subtitle: t['liveWeatherUpdates'] || '& Updates',
            icon: '🌤️',
            onClick: () => setActiveView('weather')
          },
          {
            title: 'Local Stories',
            subtitle: t['localStoriesVoices'] || '& Voices',
            icon: '🎙️',
            onClick: () => setActiveView('living_voices')
          }
        ].map((card, idx) => (
          <div
            key={idx}
            onClick={card.onClick}
            className={`group relative rounded-3xl p-4 border backdrop-blur-2xl transition-all duration-300 cursor-pointer shadow-sm hover:shadow-xl hover:border-[#C46A4A]/40 overflow-hidden flex flex-col justify-between h-36 ${
              isDarkMode
                ? 'bg-[#2C2420]/85 border-[#C46A4A]/15 text-[#F5EDE4]'
                : 'bg-[#FAF8F4]/90 border-[#C46A4A]/10 text-[#2C2420]'
            }`}
          >
            <div>
              <div className="text-sm font-bold text-[#C46A4A] group-hover:text-[#D4845E] transition-colors duration-280 leading-tight">
                {card.title}
              </div>
              <div className="text-[11px] opacity-70 mt-0.5">
                {card.subtitle}
              </div>
            </div>

            {card.img ? (
              <div className="mt-2 h-14 w-full rounded-2xl overflow-hidden border border-[#C46A4A]/15 relative">
                <ImageWithFallback
                  src={card.img}
                  alt={card.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            ) : (
              <div className="text-2xl self-end text-[#C46A4A] group-hover:scale-125 transition-transform duration-280">
                {card.icon}
              </div>
            )}
          </div>
        ))}
      </section>

      {/* STATE FILTERS */}
      <section className="space-y-4 pt-4">
        <div className="flex justify-between items-center">
          <h2 className={`text-lg font-bold tracking-wider uppercase flex items-center gap-2 ${
            isDarkMode ? 'text-[#F5EDE4]' : 'text-[#2C2420]'
          }`}>
            <span>🗺️</span>
            <span>{t['exploreByState'] || 'EXPLORE BY INDIAN STATE'}</span>
          </h2>
          <button
            onClick={() => setActiveView('explore_india')}
            className="text-xs font-semibold text-[#C46A4A] hover:underline cursor-pointer"
          >
            {t['viewAllStates'] || 'VIEW ALL STATES →'}
          </button>
        </div>

        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none">
          {statesList.map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStateFilter(st)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-280 cursor-pointer ${
                selectedStateFilter === st
                  ? 'bg-gradient-to-r from-[#C46A4A] to-[#D4845E] text-white font-bold shadow-md scale-105'
                  : isDarkMode
                    ? 'bg-[#2C2420]/80 border border-[#C46A4A]/15 text-stone-300 hover:bg-[#C46A4A]/15 hover:text-white'
                    : 'bg-[#FAF8F4]/90 border border-[#C46A4A]/12 text-[#2C2420]/70 hover:bg-[#C46A4A]/8 hover:text-[#C46A4A]'
              }`}
            >
              {st === 'ALL' ? (t['all34Monuments'] || '🌟 ALL 34+ MONUMENTS') : st}
            </button>
          ))}
        </div>
      </section>

      {/* MONUMENTS GRID */}
      <section className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className={`text-xl font-bold tracking-wider uppercase flex items-center gap-2 ${
            isDarkMode ? 'text-[#F5EDE4]' : 'text-[#2C2420]'
          }`}>
            <span>✨</span>
            <span>
              {selectedStateFilter === 'ALL'
                ? (t['featuredMonuments'] || 'FEATURED HERITAGE MONUMENTS')
                : `${selectedStateFilter.toUpperCase()} MONUMENTS`}
            </span>
            <span className="text-xs text-[#C46A4A] font-bold">
              ({filteredMonuments.length})
            </span>
          </h2>
        </div>

        {filteredMonuments.length === 0 ? (
          <div className={`p-12 text-center rounded-3xl border text-sm ${
            isDarkMode
              ? 'border-[#C46A4A]/15 bg-[#C46A4A]/5 text-stone-300'
              : 'border-[#C46A4A]/10 bg-[#C46A4A]/5 text-[#2C2420]/60'
          }`}>
            No monuments matched "{searchQuery}". Try searching another name or state!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMonuments.map((monument) => {
              const isSaved = savedMonumentIds.includes(monument.id);
              return (
                <div
                  key={monument.id}
                  data-monument-card="true"
                  className={`group relative rounded-[2rem] border backdrop-blur-2xl overflow-hidden transition-all duration-300 flex flex-col shadow-md hover:shadow-2xl hover:border-[#C46A4A]/40 ${
                    isDarkMode
                      ? 'bg-[#2C2420]/80 border-[#C46A4A]/15 text-[#F5EDE4]'
                      : 'bg-[#FAF8F4]/90 border-[#C46A4A]/10 text-[#2C2420]'
                  }`}
                >
                  {/* Monument Image Container */}
                  <div className="relative h-56 overflow-hidden">
                    <ImageWithFallback
                      src={monument.imageUrl}
                      alt={monument.name}
                      monumentName={monument.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B18]/80 via-transparent to-[#1E1B18]/25" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex justify-between items-center">
                      <span className="px-3.5 py-1 rounded-full bg-black/50 border border-[#C46A4A]/25 text-[10px] text-[#D4845E] uppercase backdrop-blur-md font-semibold">
                        {monument.state}
                      </span>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleSaveMonument(monument.id);
                        }}
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-sm border backdrop-blur-md transition-all duration-280 cursor-pointer ${
                          isSaved
                            ? 'bg-[#C46A4A] border-[#C46A4A] text-white shadow-lg'
                            : 'bg-black/40 border-white/25 text-white hover:bg-[#C46A4A]'
                        }`}
                        title={isSaved ? (t['removeFromSavedTooltip'] || 'Remove from Saved') : (t['saveMonumentTooltip'] || 'Save Monument')}
                        aria-label={isSaved ? (t['removeFromSavedTooltip'] || 'Remove from Saved') : (t['saveMonumentTooltip'] || 'Save Monument')}
                      >
                        {isSaved ? '🔖' : '📑'}
                      </button>
                    </div>

                    {/* Era & Unesco Badge */}
                    <div className="absolute bottom-3 left-3 flex gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#C46A4A]/25 border border-[#C46A4A]/35 text-[9px] text-[#D4845E] font-bold backdrop-blur-md">
                        {monument.era}
                      </span>
                      {monument.unesco && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#7A9E7E]/25 border border-[#7A9E7E]/35 text-[9px] text-[#7A9E7E] font-bold backdrop-blur-md">
                          UNESCO
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Monument Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className={`text-lg font-bold group-hover:text-[#C46A4A] transition-colors duration-280 line-clamp-1 ${
                        isDarkMode ? 'text-[#F5EDE4]' : 'text-[#2C2420]'
                      }`}>
                        {monument.name}
                      </h3>
                      <div className="text-xs text-[#C46A4A] mb-2 font-medium">
                        📍 {monument.location}, {monument.state}
                      </div>
                      <p className="text-xs opacity-70 line-clamp-2 leading-relaxed">
                        {monument.shortDescription}
                      </p>
                    </div>

                    {/* Entry Fee & Actions */}
                    <div className="pt-3 border-t border-[#C46A4A]/12 flex justify-between items-center gap-2">
                      <div>
                        <div className="text-[10px] uppercase opacity-50">{t['entryFee'] || 'ENTRY FEE'}</div>
                        <div className="text-xs font-bold text-[#C46A4A]">
                          {formatCurrency(monument.avgTicketPriceINR, currency)}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => onSelectMonument(monument)}
                          className="px-4 py-2 rounded-full bg-gradient-to-r from-[#C46A4A] to-[#D4845E] text-white text-[11px] font-bold shadow-md hover:scale-105 transition-all duration-280 cursor-pointer"
                        >
                          {t['exploreDetails'] || 'EXPLORE & DETAILS →'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

