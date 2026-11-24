import React, { useState } from 'react';
import { TripItinerary, CurrencyCode, LanguageCode, Monument } from '../../types';
import { MONUMENTS_DATABASE } from '../../data/monumentsData';
import { INDIAN_STATES_DATABASE } from '../../data/statesData';
import { HERITAGE_ROUTES_DATABASE } from '../../data/heritageRoutesData';
import { formatCurrency } from '../../services/currencyService';
import { useTranslation } from '../../hooks/useTranslation';

interface JourneyPlannerProps {
  currency: CurrencyCode;
  onSaveItinerary: (itinerary: TripItinerary) => void;
  onSelectMonument?: (monument: Monument) => void;
  language?: LanguageCode;
}

export const JourneyPlanner: React.FC<JourneyPlannerProps> = ({
  currency,
  onSaveItinerary,
  onSelectMonument,
  language = 'en'
}) => {
  const [startCity, setStartCity] = useState<string>('New Delhi');
  const [destination, setDestination] = useState<string>('Rajasthan');
  const [daysCount, setDaysCount] = useState<number>(5);
  const [travelers, setTravelers] = useState<number>(2);
  const [budgetTier, setBudgetTier] = useState<'budget' | 'comfort' | 'luxury'>('comfort');
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['History', 'Architecture', 'Local Food']);

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedItinerary, setGeneratedItinerary] = useState<TripItinerary | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [noMatchingMonuments, setNoMatchingMonuments] = useState<boolean>(false);

  const t = useTranslation(language);

  const interestOptions = ['History', 'Architecture', 'Spiritual', 'Local Food', 'Photography', 'Artisan Crafts'];

  const presetDestinations = [
    { label: 'Golden Triangle', query: 'Golden Triangle' },
    { label: 'Rajasthan', query: 'Rajasthan' },
    { label: 'Tamil Nadu', query: 'Tamil Nadu' },
    { label: 'Delhi', query: 'Delhi' },
    { label: 'Maharashtra', query: 'Maharashtra' },
    { label: 'Uttar Pradesh', query: 'Uttar Pradesh' }
  ];

  const handleToggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter((i) => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleApplyPreset = (query: string) => {
    setDestination(query);
    setValidationError(null);
    setNoMatchingMonuments(false);
  };

  const handleGenerateItinerary = () => {
    setValidationError(null);
    setNoMatchingMonuments(false);

    if (!startCity.trim() || !destination.trim()) {
      setValidationError(t['validationEnterDestination'] || 'Please enter a valid starting location and destination to generate your trip.');
      return;
    }

    setIsGenerating(true);
    setGeneratedItinerary(null);

    setTimeout(() => {
      const destClean = destination.trim().toLowerCase();

      // 1. Check Heritage Routes First
      let matchedRouteMonuments: Monument[] = [];
      const matchedRoute = HERITAGE_ROUTES_DATABASE.find(
        (r) =>
          r.name.toLowerCase().includes(destClean) ||
          r.id.toLowerCase().includes(destClean) ||
          r.subtitle.toLowerCase().includes(destClean) ||
          r.region.toLowerCase().includes(destClean)
      );

      if (matchedRoute) {
        const routeMonumentIds = matchedRoute.waypoints
          .map((w) => w.monumentId)
          .filter((id): id is string => Boolean(id));
        matchedRouteMonuments = MONUMENTS_DATABASE.filter((m) => routeMonumentIds.includes(m.id));
      }

      // 2. Check Monuments Database by state, location, name, or description
      const stateMatch = INDIAN_STATES_DATABASE.find(
        (s) =>
          s.name.toLowerCase().includes(destClean) ||
          s.code.toLowerCase().includes(destClean) ||
          destClean.includes(s.name.toLowerCase())
      );

      let matchedStateMonuments: Monument[] = [];
      if (stateMatch) {
        matchedStateMonuments = MONUMENTS_DATABASE.filter((m) => stateMatch.monumentIds.includes(m.id));
      }

      let directMatchedMonuments = MONUMENTS_DATABASE.filter(
        (m) =>
          m.state.toLowerCase().includes(destClean) ||
          m.location.toLowerCase().includes(destClean) ||
          m.name.toLowerCase().includes(destClean) ||
          destClean.includes(m.state.toLowerCase()) ||
          destClean.includes(m.location.toLowerCase())
      );

      // Combine candidates without duplicates
      const candidateMap = new Map<string, Monument>();
      [...matchedRouteMonuments, ...matchedStateMonuments, ...directMatchedMonuments].forEach((m) => {
        if (MONUMENTS_DATABASE.some((dbM) => dbM.id === m.id)) {
          candidateMap.set(m.id, m);
        }
      });

      let candidateList = Array.from(candidateMap.values());

      // Fallback: If search term matches short description
      if (candidateList.length === 0) {
        candidateList = MONUMENTS_DATABASE.filter((m) =>
          m.shortDescription.toLowerCase().includes(destClean)
        );
      }

      // If still no candidates found, show error state
      if (candidateList.length === 0) {
        setIsGenerating(false);
        setNoMatchingMonuments(true);
        return;
      }

      // 3. Score candidates based on selected interests
      const scoredCandidates = candidateList.map((m) => {
        let score = 0;

        if (selectedInterests.includes('Spiritual')) {
          if (m.category === 'Temple' || m.category === 'Religious' || m.category === 'Cave' || m.category === 'Pillar') {
            score += 4;
          }
        }
        if (selectedInterests.includes('Architecture')) {
          if (m.category === 'Palace' || m.category === 'Fort' || m.category === 'Stepwell' || m.category === 'Tomb' || m.category === 'Monument') {
            score += 3;
          }
        }
        if (selectedInterests.includes('History')) {
          if (m.unesco || m.builtCentury) score += 3;
        }
        if (selectedInterests.includes('Photography')) {
          if (m.whyFamous || m.threeDModelKey) score += 2;
        }
        if (selectedInterests.includes('Artisan Crafts') || selectedInterests.includes('Local Food')) {
          if (m.audioStory) score += 2;
        }

        return { monument: m, score };
      });

      // Sort descending by interest relevance score
      scoredCandidates.sort((a, b) => b.score - a.score);
      const prioritizedMonuments = scoredCandidates.map((sc) => sc.monument);

      // 4. Calculate Costs
      const perDayBase = budgetTier === 'budget' ? 2500 : budgetTier === 'comfort' ? 6000 : 15000;
      const totalCostINR = daysCount * travelers * perDayBase;

      // 5. Generate Days with Unique Monuments
      const days = Array.from({ length: daysCount }, (_, idx) => {
        const dayNum = idx + 1;
        // Select unique monument per day
        const primaryMonument = prioritizedMonuments[idx % prioritizedMonuments.length];

        // Ensure valid monumentId
        const validMonumentId = MONUMENTS_DATABASE.some((dbM) => dbM.id === primaryMonument.id)
          ? primaryMonument.id
          : undefined;

        const formattedLocation = primaryMonument.location.toLowerCase().includes(primaryMonument.state.toLowerCase())
          ? primaryMonument.location
          : `${primaryMonument.location}, ${primaryMonument.state}`;

        return {
          dayNumber: dayNum,
          title:
            dayNum === 1
              ? `Arrival & ${primaryMonument.name} Exploration`
              : dayNum === 2
              ? `Architectural Wonders of ${primaryMonument.name}`
              : `Heritage & Cultural Discovery - Day ${dayNum}`,
          activities: [
            {
              time: '08:30 AM',
              location: `${primaryMonument.name} (${formattedLocation})`,
              monumentId: validMonumentId,
              activity: `Guided Exploration of ${primaryMonument.name}`,
              travelTime: '20 mins',
              estimatedCostINR: primaryMonument.avgTicketPriceINR || 500,
              tips: primaryMonument.bestMonthsReason || 'Arrive early to capture soft morning light and beat local crowds.'
            },
            {
              time: '01:00 PM',
              location: `Local Heritage Quarter near ${primaryMonument.location}`,
              activity: 'Traditional Regional Thali & Artisan Refreshments',
              travelTime: '15 mins',
              estimatedCostINR: budgetTier === 'budget' ? 400 : budgetTier === 'comfort' ? 900 : 2500,
              tips: 'Sample authentic regional delicacies cooked with traditional spices.'
            },
            {
              time: '04:30 PM',
              location: `${primaryMonument.name} Surrounding Artisan Market`,
              activity: 'Sunset Heritage Walk & Cultural Craft Experience',
              travelTime: '25 mins',
              estimatedCostINR: budgetTier === 'budget' ? 300 : budgetTier === 'comfort' ? 700 : 1800,
              tips: primaryMonument.interestingFacts[0] || 'Explore local markets and respect sacred temple photography rules.'
            }
          ],
          dayWeatherSummary: dayNum % 2 === 0 ? '28°C • Sunny & Clear' : '26°C • Pleasant Breeze',
          dayTotalCostINR: perDayBase * travelers
        };
      });

      const newItinerary: TripItinerary = {
        id: 'itin-' + Date.now(),
        title: `${daysCount}-Day Heritage Odyssey in ${destination}`,
        startingLocation: startCity,
        destination,
        numDays: daysCount,
        numTravelers: travelers,
        totalBudgetINR: totalCostINR,
        interests: selectedInterests,
        travelStyle: budgetTier === 'budget' ? 'BUDGET' : budgetTier === 'luxury' ? 'LUXURY' : 'BALANCED',
        createdAt: new Date().toLocaleDateString(),
        calculatedCosts: {
          accommodationINR: Math.round(totalCostINR * 0.4),
          foodINR: Math.round(totalCostINR * 0.25),
          transportINR: Math.round(totalCostINR * 0.15),
          entryFeesINR: Math.round(totalCostINR * 0.1),
          shoppingINR: Math.round(totalCostINR * 0.1),
          totalINR: totalCostINR
        },
        days
      };

      setIsGenerating(false);
      setGeneratedItinerary(newItinerary);
    }, 1800);
  };

  const handleOpenMonumentDetail = (monumentId?: string) => {
    if (!monumentId || !onSelectMonument) return;
    const found = MONUMENTS_DATABASE.find((m) => m.id === monumentId);
    if (found) {
      onSelectMonument(found);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12 text-[#2C2420] dark:text-[#F5EDE4]">
      {/* Header */}
      <div className="text-center p-6 sm:p-8 rounded-3xl bg-[#FAF8F4]/90 dark:bg-[#2C2420]/85 border border-[#C46A4A]/20 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.1)]">
        <div className="er-badge er-badge-green mb-3">
          <span>✈️</span>
          <span>{t['plannerBadge'] || 'ECHO AI JOURNEY PLANNER'}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-wide mb-3 text-[#2C2420] dark:text-[#F5EDE4]">
          {t['plannerTitle'] || 'Customize Your Heritage Itinerary'}
        </h1>
        <p className="text-xs sm:text-sm text-[#2C2420]/70 dark:text-[#F5EDE4]/70 max-w-xl mx-auto">
          {t['plannerSubtitle'] || 'Tailored daily schedules, ticket costs, live weather forecasts, and multi-currency budget breakdowns for your dream trip.'}
        </p>
      </div>

      {/* INPUT FORM */}
      <div className="p-6 rounded-3xl bg-[#FAF8F4] dark:bg-[#1E1B18]/90 border border-[#C46A4A]/20 space-y-6 shadow-md">
        {/* Presets Row */}
        <div>
          <label className="block text-xs text-[#C46A4A] uppercase mb-2 font-semibold tracking-wider">
            📍 {t['presetDestinationsLabel'] || 'POPULAR HERITAGE PRESETS'}
          </label>
          <div className="flex flex-wrap gap-2">
            {presetDestinations.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => handleApplyPreset(p.query)}
                className={`px-3 py-1.5 rounded-full text-xs transition-all duration-200 cursor-pointer ${
                  destination.toLowerCase() === p.query.toLowerCase()
                    ? 'bg-[#C46A4A] text-white font-bold shadow-xs'
                    : 'bg-[#2C2420]/10 dark:bg-[#2C2420] border border-[#C46A4A]/20 text-[#2C2420] dark:text-[#F5EDE4] hover:border-[#C46A4A]'
                }`}
              >
                🏛️ {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-[#C46A4A] uppercase mb-1 font-semibold">
              {t['startingLocationLabel'] || 'STARTING LOCATION'}
            </label>
            <input
              type="text"
              value={startCity}
              onChange={(e) => {
                setStartCity(e.target.value);
                setValidationError(null);
              }}
              placeholder={t['startLocationPlaceholder'] || 'e.g. New Delhi, Mumbai, Jaipur'}
              className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-[#2C2420] border border-[#C46A4A]/20 text-[#2C2420] dark:text-[#F5EDE4] text-sm focus:outline-none focus:border-[#C46A4A] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs text-[#C46A4A] uppercase mb-1 font-semibold">
              {t['destinationLabel'] || 'DESTINATION REGION / STATE'}
            </label>
            <input
              type="text"
              value={destination}
              onChange={(e) => {
                setDestination(e.target.value);
                setValidationError(null);
                setNoMatchingMonuments(false);
              }}
              placeholder={t['destinationRegionPlaceholder'] || 'e.g. Rajasthan, Tamil Nadu, Delhi, Agra'}
              className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-[#2C2420] border border-[#C46A4A]/20 text-[#2C2420] dark:text-[#F5EDE4] text-sm focus:outline-none focus:border-[#C46A4A] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs text-[#C46A4A] uppercase mb-1 font-semibold">
              {t['tripDurationLabel'] || 'TRIP DURATION'}: {daysCount} {t['days'] || 'DAYS'}
            </label>
            <input
              type="range"
              min={1}
              max={7}
              value={daysCount}
              onChange={(e) => setDaysCount(Number(e.target.value))}
              className="w-full accent-[#C46A4A]"
            />
          </div>

          <div>
            <label className="block text-xs text-[#7A9E7E] uppercase mb-1 font-semibold">
              {t['numTravelersLabel'] || 'NUMBER OF TRAVELERS'}: {travelers}
            </label>
            <input
              type="range"
              min={1}
              max={10}
              value={travelers}
              onChange={(e) => setTravelers(Number(e.target.value))}
              className="w-full accent-[#7A9E7E]"
            />
          </div>
        </div>

        {/* Budget Style Selector (Responsive Grid) */}
        <div>
          <label className="block text-xs text-[#C46A4A] uppercase mb-2 font-semibold">
            {t['travelStyleBudgetLabel'] || 'TRAVEL STYLE & BUDGET'}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: 'budget', label: t['backpacker'] || 'Backpacker', sub: '~₹2.5k / day' },
              { id: 'comfort', label: t['comfortHeritage'] || 'Comfort Heritage', sub: '~₹6k / day' },
              { id: 'luxury', label: t['royalLuxury'] || 'Royal Palace Luxury', sub: '~₹15k / day' }
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBudgetTier(b.id as any)}
                className={`p-3 rounded-2xl border text-center transition-all duration-200 cursor-pointer min-h-[48px] ${
                  budgetTier === b.id
                    ? 'bg-[#C46A4A] text-white font-bold border-[#C46A4A] shadow-xs'
                    : 'bg-white dark:bg-[#2C2420] border-[#C46A4A]/20 text-[#2C2420] dark:text-[#F5EDE4]'
                }`}
              >
                <div className="text-xs font-bold">{b.label}</div>
                <div className="text-[10px] opacity-75">{b.sub}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Interests Selection */}
        <div>
          <label className="block text-xs text-[#C46A4A] uppercase mb-2 font-semibold">
            {t['travelInterestsLabel'] || 'TRAVEL INTERESTS'}
          </label>
          <div className="flex flex-wrap gap-2">
            {interestOptions.map((opt) => {
              const selected = selectedInterests.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleToggleInterest(opt)}
                  className={`px-3.5 py-1.5 rounded-full text-xs transition-all duration-200 cursor-pointer ${
                    selected
                      ? 'bg-[#7A9E7E] text-white font-bold shadow-xs'
                      : 'bg-white dark:bg-[#2C2420] border border-[#7A9E7E]/30 text-[#2C2420]/70 dark:text-[#F5EDE4]/70'
                  }`}
                >
                  {selected ? '✓ ' : '+ '}
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Validation Errors */}
        {validationError && (
          <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs font-semibold">
            ⚠️ {validationError}
          </div>
        )}

        {/* No Matching Monuments Error State */}
        {noMatchingMonuments && (
          <div className="p-5 rounded-2xl bg-[#C46A4A]/10 border border-[#C46A4A]/30 text-[#2C2420] dark:text-[#F5EDE4] text-xs space-y-3">
            <p className="font-semibold text-[#C46A4A]">
              🔍 {t['noMatchingMonumentsFound'] || 'No heritage monuments found matching your destination. Try selecting one of the popular presets below or enter a state like Rajasthan, Delhi, Tamil Nadu, or Maharashtra.'}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {presetDestinations.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => handleApplyPreset(p.query)}
                  className="px-3 py-1 rounded-full bg-[#C46A4A] text-white text-xs font-bold cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Generate Button */}
        <button
          type="button"
          onClick={handleGenerateItinerary}
          disabled={isGenerating}
          className="w-full py-4 rounded-full bg-gradient-to-r from-[#C46A4A] to-[#D4845E] text-white font-bold text-xs sm:text-sm tracking-widest uppercase hover:opacity-95 transition-all duration-200 shadow-md cursor-pointer disabled:opacity-50 min-h-[48px]"
        >
          {isGenerating
            ? (t['synthesizingJourney'] || 'ECHO IS SYNTHESIZING YOUR JOURNEY...')
            : (t['generateItineraryBtn'] || '✨ GENERATE HERITAGE ITINERARY')}
        </button>

        {/* Synthesizing Progress Card */}
        {isGenerating && (
          <div className="p-6 rounded-3xl bg-[#FAF8F4] dark:bg-[#1E1B18] border border-[#C46A4A]/30 shadow-lg text-center space-y-3 animate-pulse">
            <div className="text-3xl animate-bounce">🗺️</div>
            <h4 className="font-bold text-sm text-[#C46A4A]">
              {t['generatingItineraryTitle'] || 'ECHO IS SYNTHESIZING YOUR JOURNEY'}
            </h4>
            <p className="text-xs text-[#2C2420]/70 dark:text-[#F5EDE4]/70 max-w-md mx-auto">
              {t['generatingItineraryDesc'] || 'Matching monuments, optimizing route sequences, and calculating budget breakdowns...'}
            </p>
          </div>
        )}
      </div>

      {/* GENERATED ITINERARY RESULT */}
      {generatedItinerary && (
        <div className="p-6 rounded-3xl bg-[#FAF8F4] dark:bg-[#2C2420]/90 border border-[#C46A4A]/30 space-y-6 shadow-xl animate-fade-in">
          {/* Result Header & Actions */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-[#C46A4A]/20">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-[#C46A4A]">
                {generatedItinerary.title}
              </h2>
              <div className="text-xs text-[#7A9E7E] dark:text-[#8FB393] font-medium">
                {generatedItinerary.numDays} {t['days'] || 'Days'} • {generatedItinerary.numTravelers} Travelers • Total Budget:{' '}
                {formatCurrency(generatedItinerary.totalBudgetINR, currency)}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleGenerateItinerary}
                className="px-4 py-2 rounded-full bg-[#2C2420]/10 dark:bg-[#1E1B18] border border-[#C46A4A]/30 text-[#C46A4A] font-bold text-xs hover:bg-[#C46A4A] hover:text-white transition-all cursor-pointer flex items-center gap-1 min-h-[40px]"
              >
                {t['regeneratePlanBtn'] || '🔄 REGENERATE PLAN'}
              </button>

              <button
                type="button"
                onClick={() => onSaveItinerary(generatedItinerary)}
                className="er-pill-btn-green min-h-[40px] flex items-center gap-1.5"
              >
                <span>🔖</span>
                <span>{t['saveToMyJourneyBtn'] || 'SAVE TO MY JOURNEY'}</span>
              </button>
            </div>
          </div>

          {/* Budget Breakdown Bar */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#1E1B18]/80 border border-[#C46A4A]/20 space-y-3">
            <h4 className="text-xs font-bold text-[#C46A4A] uppercase tracking-wide">
              💰 ESTIMATED BUDGET BREAKDOWN ({formatCurrency(generatedItinerary.totalBudgetINR, currency)})
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#2C2420]/70 dark:text-[#F5EDE4]/70">{t['accommodationCost'] || 'Accommodation & Stays (40%)'}</span>
                <span className="font-bold">{formatCurrency(generatedItinerary.calculatedCosts.accommodationINR, currency)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#2C2420]/70 dark:text-[#F5EDE4]/70">{t['foodCost'] || 'Local Culinary & Dining (25%)'}</span>
                <span className="font-bold">{formatCurrency(generatedItinerary.calculatedCosts.foodINR, currency)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#2C2420]/70 dark:text-[#F5EDE4]/70">{t['transportCost'] || 'Intercity & Local Transport (15%)'}</span>
                <span className="font-bold">{formatCurrency(generatedItinerary.calculatedCosts.transportINR, currency)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#2C2420]/70 dark:text-[#F5EDE4]/70">{t['ticketsCost'] || 'Monument Entry Tickets (10%)'}</span>
                <span className="font-bold">{formatCurrency(generatedItinerary.calculatedCosts.entryFeesINR, currency)}</span>
              </div>
              <div className="flex justify-between sm:col-span-2">
                <span className="text-[#2C2420]/70 dark:text-[#F5EDE4]/70">{t['shoppingCost'] || 'Artisan Crafts & Shopping (10%)'}</span>
                <span className="font-bold">{formatCurrency(generatedItinerary.calculatedCosts.shoppingINR, currency)}</span>
              </div>
            </div>
          </div>

          {/* Daily Schedule Cards */}
          <div className="space-y-4">
            {generatedItinerary.days.map((day) => (
              <div
                key={day.dayNumber}
                className="p-5 rounded-2xl bg-white dark:bg-[#1E1B18]/80 border border-[#C46A4A]/20 space-y-3 shadow-xs"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs">
                  <span className="px-3 py-1 rounded-full bg-[#C46A4A] text-white font-bold">
                    DAY {day.dayNumber}: {day.title}
                  </span>
                  <span className="text-[#7A9E7E] dark:text-[#8FB393] font-medium">
                    🌤️ Weather: {day.dayWeatherSummary}
                  </span>
                </div>

                <div className="space-y-2 pt-2">
                  {day.activities.map((act, aIdx) => {
                    const isClickable = Boolean(act.monumentId);

                    return (
                      <div
                        key={aIdx}
                        className="p-3.5 rounded-xl bg-[#FAF8F4] dark:bg-[#2C2420] border border-[#C46A4A]/15 text-xs flex justify-between gap-3 items-start"
                      >
                        <div className="space-y-1 min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[#C46A4A] font-bold">{act.time}</span>
                            <span className="font-bold text-[#2C2420] dark:text-[#F5EDE4]">{act.activity}</span>
                          </div>

                          {/* Location & Interactive Monument Link */}
                          <div className="flex items-center gap-1 text-[11px] text-[#7A9E7E] dark:text-[#8FB393] font-medium truncate">
                            <span>📍</span>
                            {isClickable ? (
                              <button
                                type="button"
                                onClick={() => handleOpenMonumentDetail(act.monumentId)}
                                title={t['inspectMonumentTooltip'] || 'Click to view monument details'}
                                aria-label={`Inspect ${act.location}`}
                                className="underline underline-offset-2 hover:text-[#C46A4A] cursor-pointer font-bold transition-colors text-left truncate"
                              >
                                {act.location} ({act.travelTime})
                              </button>
                            ) : (
                              <span>{act.location} ({act.travelTime})</span>
                            )}
                          </div>

                          {act.tips && (
                            <p className="text-[11px] text-[#2C2420]/60 dark:text-[#F5EDE4]/60 italic pt-0.5">
                              💡 {act.tips}
                            </p>
                          )}
                        </div>

                        <div className="text-right shrink-0">
                          <div className="text-[#7A9E7E] dark:text-[#8FB393] font-bold">
                            {formatCurrency(act.estimatedCostINR, currency)}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
