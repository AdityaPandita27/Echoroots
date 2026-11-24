import React, { useState, useMemo } from 'react';
import { IndianState, Monument, LanguageCode } from '../../types';
import { INDIAN_STATES_DATABASE, getLocalizedState } from '../../data/statesData';
import { MONUMENTS_DATABASE, getLocalizedMonument } from '../../data/monumentsData';
import { useTranslation } from '../../hooks/useTranslation';
import { ImageWithFallback } from '../common/ImageWithFallback';

interface StateExplorerProps {
  onSelectMonument: (monument: Monument) => void;
  isDarkMode?: boolean;
  language?: LanguageCode;
}

export const StateExplorer: React.FC<StateExplorerProps> = ({ onSelectMonument, isDarkMode = true, language = 'en' }) => {
  const [activeStateCode, setActiveStateCode] = useState<string>(INDIAN_STATES_DATABASE[0].code);
  const t = useTranslation(language);

  const rawState = useMemo(() => {
    return INDIAN_STATES_DATABASE.find((s) => s.code === activeStateCode) || INDIAN_STATES_DATABASE[0];
  }, [activeStateCode]);

  const displayState = useMemo(() => {
    return getLocalizedState(rawState, language);
  }, [rawState, language]);

  const stateMonuments = useMemo(() => {
    return MONUMENTS_DATABASE.filter(
      (m) =>
        m.state.toLowerCase() === rawState.name.toLowerCase() ||
        m.state.toLowerCase() === displayState.name.toLowerCase() ||
        (rawState.monumentIds && rawState.monumentIds.includes(m.id))
    ).map((m) => getLocalizedMonument(m, language));
  }, [rawState, displayState, language]);

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className={`text-center p-8 rounded-3xl border backdrop-blur-xl shadow-xl transition-all ${
        isDarkMode
          ? 'bg-[#2C2420]/85 border-[#C46A4A]/20 text-[#F5EDE4]'
          : 'bg-[#FAF8F4]/90 border-[#C46A4A]/12 text-[#2C2420] shadow-[0_8px_30px_rgba(196,106,74,0.05)]'
      }`}>
        <div className="er-badge er-badge-green mb-3">
          <span>🇮🇳</span>
          <span>{t['discoverIndianStates'] || 'DISCOVER ALL INDIAN STATES & UNION TERRITORIES'}</span>
        </div>
        <h1 className={`text-2xl sm:text-4xl font-bold tracking-wide mb-3 ${
          isDarkMode ? 'text-[#F5EDE4]' : 'text-[#2C2420]'
        }`}>
          {t['stateDirectoryTitle'] || 'Indian State Heritage Directory'}
        </h1>
        <p className={`text-xs sm:text-sm max-w-xl mx-auto ${
          isDarkMode ? 'text-[#F5EDE4]/60' : 'text-[#2C2420]/60'
        }`}>
          {t['stateDirectorySubtitle'] || 'Explore local arts, authentic regional cuisines, optimal travel seasons, and architectural treasures across all regions of India.'}
        </p>
      </div>

      {/* State Selector Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {INDIAN_STATES_DATABASE.map((st) => {
          const locSt = getLocalizedState(st, language);
          return (
            <button
              key={st.code}
              onClick={() => setActiveStateCode(st.code)}
              className={`px-4 py-2.5 rounded-full text-xs whitespace-nowrap transition-all duration-280 cursor-pointer ${
                activeStateCode === st.code
                  ? 'bg-gradient-to-r from-[#C46A4A] to-[#D4845E] text-white font-bold shadow-md'
                  : isDarkMode
                  ? 'bg-[#2C2420]/80 border border-[#C46A4A]/15 text-[#F5EDE4]/70 hover:bg-[#C46A4A]/15 hover:text-[#F5EDE4]'
                  : 'bg-white border border-[#C46A4A]/12 text-[#2C2420]/70 hover:bg-[#C46A4A]/8'
              }`}
            >
              {locSt.name} ({locSt.capital})
            </button>
          );
        })}
      </div>

      {/* ACTIVE STATE BANNER & DETAILS */}
      <div className="relative rounded-3xl bg-[#1E1B18] border border-[#C46A4A]/25 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        <div className="relative h-64 sm:h-80 overflow-hidden">
          <ImageWithFallback
            src={displayState.bannerImage}
            alt={displayState.name}
            monumentName={displayState.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B18] via-[#1E1B18]/50 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6">
            <span className="px-3 py-1 rounded-full bg-[#C46A4A] text-white text-xs font-bold uppercase mb-2 inline-block">
              {displayState.region} {t['india'] || 'INDIA'} • {t['capital'] || 'CAPITAL'}: {displayState.capital.toUpperCase()}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#F5EDE4]">
              {displayState.name}
            </h2>
            <p className="text-sm text-[#C46A4A] mt-1">{displayState.tagline}</p>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6 text-[#F5EDE4]">
          <p className="text-sm sm:text-base leading-relaxed text-[#F5EDE4]/80">
            {displayState.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#C46A4A]/15">
            {/* Traditional Food */}
            <div className="p-4 rounded-2xl bg-[#2C2420] border border-[#C46A4A]/20 space-y-2">
              <div className="text-xs text-[#C46A4A] uppercase font-bold flex items-center gap-1.5">
                <span>🍲</span>
                <span>{t['traditionalFood'] || 'TRADITIONAL FOOD'}</span>
              </div>
              <ul className="text-xs space-y-1 text-[#F5EDE4]/70">
                {displayState.traditionalFood.map((food, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-1.5">
                    <span className="text-[#7A9E7E]">▸</span> {food}
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Culture & Arts */}
            <div className="p-4 rounded-2xl bg-[#2C2420] border border-[#C46A4A]/20 space-y-2">
              <div className="text-xs text-[#7A9E7E] uppercase font-bold flex items-center gap-1.5">
                <span>🎭</span>
                <span>{t['keyCulture'] || 'KEY CULTURE & ARTS'}</span>
              </div>
              <ul className="text-xs space-y-1 text-[#F5EDE4]/70">
                {displayState.keyCulture.map((cult, cIdx) => (
                  <li key={cIdx} className="flex items-center gap-1.5">
                    <span className="text-[#C46A4A]">▸</span> {cult}
                  </li>
                ))}
              </ul>
            </div>

            {/* Best Months to Visit */}
            <div className="p-4 rounded-2xl bg-[#2C2420] border border-[#C46A4A]/20 space-y-2">
              <div className="text-xs text-[#C46A4A] uppercase font-bold flex items-center gap-1.5">
                <span>🗓️</span>
                <span>{t['bestMonthsToVisit'] || 'BEST MONTHS TO VISIT'}</span>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {displayState.bestMonths.map((m, mIdx) => (
                  <span
                    key={mIdx}
                    className="px-2 py-1 rounded-lg bg-[#7A9E7E]/15 text-[#7A9E7E] text-[10px] font-semibold border border-[#7A9E7E]/30"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* STATE MONUMENTS LIST */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-[#F5EDE4] flex items-center gap-2">
          <span>🏛️</span>
          <span>{t['monuments'] || 'MONUMENTS'} IN {displayState.name.toUpperCase()} ({stateMonuments.length})</span>
        </h3>

        {stateMonuments.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-[#C46A4A]/5 border border-[#C46A4A]/15 text-[#F5EDE4]/50 text-xs">
            More monuments for {displayState.name} are being added to our 34+ database!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {stateMonuments.map((m) => (
              <div
                key={m.id}
                onClick={() => onSelectMonument(m)}
                className="p-4 rounded-2xl bg-[#2C2420] border border-[#C46A4A]/20 hover:border-[#C46A4A] transition-all duration-280 cursor-pointer space-y-3"
              >
                <ImageWithFallback
                  src={m.imageUrl}
                  alt={m.name}
                  monumentName={m.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-36 object-cover rounded-xl"
                />
                <div>
                  <h4 className="font-bold text-[#F5EDE4] text-sm">{m.name}</h4>
                  <div className="text-[11px] text-[#7A9E7E]">📍 {m.location}</div>
                  <p className="text-xs text-[#F5EDE4]/60 line-clamp-2 mt-1">
                    {m.shortDescription}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
