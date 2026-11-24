import React from 'react';
import { Monument, TripItinerary, CurrencyCode, LanguageCode, ViewMode, MockSupportTransaction } from '../../types';
import { MONUMENTS_DATABASE, getLocalizedMonument } from '../../data/monumentsData';
import { formatCurrency } from '../../services/currencyService';
import { useTranslation } from '../../hooks/useTranslation';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { getLocalizedArtisanName, getLocalizedArtisanCraft } from '../../data/artisanTranslations';

interface MyJourneyViewProps {
  savedMonumentIds: string[];
  savedItineraries: TripItinerary[];
  completedQuizzes: Record<string, number>;
  mockSupportTransactions?: MockSupportTransaction[];
  onSelectMonument: (monument: Monument) => void;
  onToggleSaveMonument: (id: string) => void;
  onDeleteItinerary: (id: string) => void;
  setActiveView: (view: ViewMode) => void;
  currency: CurrencyCode;
  language?: LanguageCode;
}

export const MyJourneyView: React.FC<MyJourneyViewProps> = ({
  savedMonumentIds,
  savedItineraries,
  completedQuizzes,
  mockSupportTransactions = [],
  onSelectMonument,
  onToggleSaveMonument,
  onDeleteItinerary,
  setActiveView,
  currency,
  language = 'en'
}) => {
  const savedMonuments = MONUMENTS_DATABASE.filter((m) => savedMonumentIds.includes(m.id)).map((m) => getLocalizedMonument(m, language));
  const t = useTranslation(language);

  const completedQuizEntries = Object.entries(completedQuizzes);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12 text-[#2C2420] dark:text-[#F5EDE4]">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#FAF8F4]/90 dark:bg-[#2C2420]/85 border border-[#C46A4A]/20 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] text-center">
        <div className="er-badge er-badge-green mb-3">
          <span>🧭</span>
          <span>{t['myPassportLog'] || 'MY HERITAGE PASSPORT & TRAVEL LOG'}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-wide mb-3">
          {t['mySavedRootsTitle'] || 'My Saved Roots & Journeys'}
        </h1>
        <p className="text-xs sm:text-sm text-[#2C2420]/60 dark:text-[#F5EDE4]/70 max-w-xl mx-auto">
          {t['mySavedRootsSubtitle'] || 'Your saved monuments, 7-day travel itineraries, and earned heritage quiz master badges.'}
        </p>
      </div>

      {/* STATS OVERVIEW */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        <div className="p-3 sm:p-4 rounded-2xl bg-[#FAF8F4] dark:bg-[#1E1B18] border border-[#C46A4A]/20 text-center">
          <div className="text-xl sm:text-2xl font-bold text-[#C46A4A]">
            {savedMonuments.length}
          </div>
          <div className="text-[9px] sm:text-[10px] text-[#2C2420]/60 dark:text-[#F5EDE4]/60 uppercase font-semibold truncate">
            {t['savedPlaces'] || 'SAVED PLACES'}
          </div>
        </div>

        <div className="p-3 sm:p-4 rounded-2xl bg-[#FAF8F4] dark:bg-[#1E1B18] border border-[#7A9E7E]/30 text-center">
          <div className="text-xl sm:text-2xl font-bold text-[#7A9E7E]">
            {savedItineraries.length}
          </div>
          <div className="text-[9px] sm:text-[10px] text-[#2C2420]/60 dark:text-[#F5EDE4]/60 uppercase font-semibold truncate">
            {t['itineraries'] || 'ITINERARIES'}
          </div>
        </div>

        <div className="p-3 sm:p-4 rounded-2xl bg-[#FAF8F4] dark:bg-[#1E1B18] border border-[#C46A4A]/20 text-center">
          <div className="text-xl sm:text-2xl font-bold text-[#C46A4A]">
            {completedQuizEntries.length}
          </div>
          <div className="text-[9px] sm:text-[10px] text-[#2C2420]/60 dark:text-[#F5EDE4]/60 uppercase font-semibold truncate">
            {t['quizzesPassed'] || 'QUIZZES PASSED'}
          </div>
        </div>
      </div>

      {/* SAVED MONUMENTS */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <span>🔖</span>
          <span>{t['savedMonumentsHeading'] || 'SAVED MONUMENTS'} ({savedMonuments.length})</span>
        </h2>

        {savedMonuments.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-[#FAF8F4] dark:bg-[#2C2420]/40 border border-[#C46A4A]/20 text-[#2C2420]/60 dark:text-[#F5EDE4]/60 text-xs space-y-4">
            <p>{t['noSavedMonuments'] || 'No saved monuments yet! Click the 📑 bookmark button on any monument card to save it here.'}</p>
            <button
              onClick={() => setActiveView('discover')}
              className="px-5 py-2.5 rounded-full bg-[#C46A4A] text-white font-bold text-xs hover:bg-[#D4845E] transition-all cursor-pointer shadow-md inline-flex items-center gap-1.5"
            >
              <span>🧭</span>
              <span>{t['exploreMonumentsBtn'] || 'EXPLORE MONUMENTS'}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {savedMonuments.map((m) => {
              const formattedLocation = m.location.toLowerCase().includes(m.state.toLowerCase())
                ? m.location
                : `${m.location}, ${m.state}`;

              return (
                <div
                  key={m.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectMonument(m)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectMonument(m);
                    }
                  }}
                  aria-label={`Inspect ${m.name}`}
                  className="p-4 rounded-2xl bg-[#FAF8F4] dark:bg-[#2C2420] border border-[#C46A4A]/20 hover:border-[#C46A4A] transition-all duration-280 cursor-pointer flex gap-4 items-center justify-between shadow-sm hover:shadow-md group relative"
                >
                  <div className="flex gap-4 items-center min-w-0 flex-1">
                    <ImageWithFallback
                      src={m.imageUrl}
                      alt={m.name}
                      monumentName={m.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 object-cover rounded-xl shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold text-sm text-[#2C2420] dark:text-[#F5EDE4] truncate">{m.name}</h4>
                      <div className="text-[11px] text-[#7A9E7E] dark:text-[#8FB393] font-medium truncate">📍 {formattedLocation}</div>
                      <div className="text-xs font-bold text-[#C46A4A] mt-1">
                        {formatCurrency(m.avgTicketPriceINR, currency)}
                      </div>
                    </div>
                  </div>

                  {/* Unsave Bookmark Control */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSaveMonument(m.id);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.stopPropagation();
                      }
                    }}
                    aria-label={`${t['removeSavedMonument'] || 'Remove from saved'} ${m.name}`}
                    title={t['removeSavedMonument'] || 'Remove from saved'}
                    className="w-9 h-9 rounded-full bg-[#C46A4A]/10 border border-[#C46A4A]/20 text-[#C46A4A] hover:bg-[#C46A4A] hover:text-white transition-all cursor-pointer flex items-center justify-center shrink-0 ml-2 shadow-xs"
                  >
                    🔖
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* SAVED ITINERARIES */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <span>✈️</span>
          <span>{t['savedItinerariesHeading'] || 'SAVED TRIP ITINERARIES'} ({savedItineraries.length})</span>
        </h2>

        {savedItineraries.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-[#FAF8F4] dark:bg-[#2C2420]/40 border border-[#C46A4A]/20 text-[#2C2420]/60 dark:text-[#F5EDE4]/60 text-xs space-y-4">
            <p>{t['noSavedItineraries'] || 'No saved itineraries yet! Use the Journey Planner to generate and save your customized trip.'}</p>
            <button
              onClick={() => setActiveView('plan_journey')}
              className="px-5 py-2.5 rounded-full bg-[#7A9E7E] text-white font-bold text-xs hover:bg-[#8FB393] transition-all cursor-pointer shadow-md inline-flex items-center gap-1.5"
            >
              <span>🗺️</span>
              <span>{t['planATripBtn'] || 'PLAN A TRIP'}</span>
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {savedItineraries.map((itin) => (
              <div
                key={itin.id}
                className="p-5 rounded-2xl bg-[#FAF8F4] dark:bg-[#2C2420] border border-[#7A9E7E]/40 flex justify-between items-center gap-4 shadow-sm"
              >
                <div className="space-y-1 min-w-0">
                  <h3 className="font-bold text-base sm:text-lg text-[#7A9E7E] truncate">{itin.title}</h3>
                  <div className="text-xs text-[#C46A4A] font-semibold">
                    {itin.daysCount} Days • {itin.travelers} Travelers • Budget:{' '}
                    {formatCurrency(itin.budgetINR, currency)}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onDeleteItinerary(itin.id)}
                  aria-label={`${t['deleteItinerary'] || 'Delete'} ${itin.title}`}
                  className="px-3 py-1.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white text-xs font-bold transition-all cursor-pointer shrink-0"
                >
                  🗑️ {t['deleteItinerary'] || 'Delete'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* QUIZ ACHIEVEMENTS & MASTERY */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <span>🏆</span>
          <span>{t['quizAchievementsTitle'] || 'QUIZ ACHIEVEMENTS & MASTERY'}</span>
        </h2>

        {completedQuizEntries.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-[#FAF8F4] dark:bg-[#2C2420]/40 border border-[#C46A4A]/20 text-[#2C2420]/60 dark:text-[#F5EDE4]/60 text-xs">
            {t['noCompletedQuizzes'] || 'No quiz badges earned yet. Take a Heritage Quiz on any monument detail page to earn badges!'}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {completedQuizEntries.map(([monumentId, score]) => {
              const m = MONUMENTS_DATABASE.find((item) => item.id === monumentId);
              return (
                <div
                  key={monumentId}
                  className="p-4 rounded-2xl bg-[#FAF8F4] dark:bg-[#2C2420] border border-[#7A9E7E]/30 flex items-center justify-between gap-3 shadow-xs"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="font-bold text-sm text-[#7A9E7E] dark:text-[#8FB393] truncate">
                      {m ? m.name : monumentId}
                    </div>
                    <div className="text-[11px] text-[#2C2420]/60 dark:text-[#F5EDE4]/60 font-medium">
                      Heritage Scholar Badge 🎖️
                    </div>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-[#7A9E7E] text-white font-bold text-xs shrink-0">
                    {score}/{m ? m.quiz.length : 5}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ARTISANS & HERITAGE SUPPORTED (MOCK DEMO) */}
      <div className="space-y-4 pt-4 border-t border-[#C46A4A]/20">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <span>💖</span>
            <span>{t['artisansSupportedTitle'] || 'ARTISANS & HERITAGE SUPPORTED'}</span>
          </h2>
          {mockSupportTransactions.length > 0 && (
            <div className="er-badge bg-[#7A9E7E]/20 text-[#7A9E7E] dark:text-[#8FB393]">
              <span>{t['demoSupportBadge'] || 'Demo Support'}</span>
            </div>
          )}
        </div>

        {mockSupportTransactions.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-[#FAF8F4] dark:bg-[#2C2420]/40 border border-[#C46A4A]/20 text-[#2C2420]/60 dark:text-[#F5EDE4]/60 text-xs">
            {t['noSupportedArtisans'] || 'No artisan supports yet. Listen to stories in Living Voices to support traditional craft masters!'}
          </div>
        ) : (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {mockSupportTransactions.map((tx) => (
                <div
                  key={tx.id}
                  className="p-4 rounded-2xl bg-[#FAF8F4] dark:bg-[#2C2420] border border-[#C46A4A]/20 space-y-2 shadow-xs"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-bold text-sm text-[#C46A4A] truncate">{getLocalizedArtisanName(tx.artisanName, language)}</div>
                      <div className="text-[11px] text-[#2C2420]/60 dark:text-[#F5EDE4]/60 font-medium">
                        🎨 {getLocalizedArtisanCraft(tx.craft, language)}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-bold text-sm text-[#7A9E7E] dark:text-[#8FB393]">₹{tx.amount}</div>
                      <div className="text-[10px] text-[#2C2420]/50 dark:text-[#F5EDE4]/50">{t['demoSupportBadge'] || 'Demo Support'}</div>
                    </div>
                  </div>
                  <div className="text-[10px] font-mono text-[#2C2420]/40 dark:text-[#F5EDE4]/40 pt-1 border-t border-[#C46A4A]/10 flex justify-between">
                    <span>{tx.transactionId}</span>
                    <span>{tx.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
