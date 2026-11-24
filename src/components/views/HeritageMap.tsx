import React, { useEffect, useRef, useState } from 'react';
import { Monument, CurrencyCode, WeatherData, LanguageCode } from '../../types';
import { MONUMENTS_DATABASE, getLocalizedMonument } from '../../data/monumentsData';
import { INDIAN_STATES_DATABASE } from '../../data/statesData';
import { formatCurrency } from '../../services/currencyService';
import { fetchLiveWeather, translateWeatherCondition } from '../../services/weatherService';
import { useTranslation } from '../../hooks/useTranslation';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { 
  MapPin, 
  Sparkles, 
  Clock, 
  Ticket, 
  Calendar, 
  CloudSun, 
  ArrowRight, 
  Layers, 
  Compass, 
  X, 
  ChevronRight,
  Download,
  Landmark,
  MessageSquare
} from 'lucide-react';

interface HeritageMapProps {
  onSelectMonument: (monument: Monument) => void;
  onOpen3D?: (monument: Monument) => void;
  currency: CurrencyCode;
  onOpenOfflineMaps?: () => void;
  onPlanJourney?: () => void;
  onAskEcho?: (monument?: Monument) => void;
  language?: LanguageCode;
}

export const HeritageMap: React.FC<HeritageMapProps> = ({
  onSelectMonument,
  onOpen3D,
  currency,
  onOpenOfflineMaps,
  onPlanJourney,
  onAskEcho,
  language = 'en'
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const leafletMapRef = useRef<any>(null);
  const markersGroupRef = useRef<any>(null);
  const [selectedState, setSelectedState] = useState<string>('ALL');
  const [selectedMonument, setSelectedMonument] = useState<Monument | null>(null);
  const [siteWeather, setSiteWeather] = useState<WeatherData | null>(null);
  const [loadingWeather, setLoadingWeather] = useState<boolean>(false);
  const t = useTranslation(language);

  const STATE_NAMES_TRANSLATIONS: Record<string, Record<string, string>> = {
    hi: {
      'Rajasthan': 'राजस्थान', 'Uttar Pradesh': 'उत्तर प्रदेश', 'Delhi (NCT)': 'दिल्ली',
      'Gujarat': 'गुजरात', 'Tamil Nadu': 'तमिलनाडु', 'Maharashtra': 'महाराष्ट्र',
      'Karnataka': 'कर्नाटक', 'Punjab': 'पंजाब', 'West Bengal': 'पश्चिम बंगाल',
      'Bihar': 'बिहार', 'Uttarakhand': 'उत्तराखंड', 'Jammu and Kashmir': 'जम्मू और कश्मीर',
      'Odisha': 'ओडिशा', 'Madhya Pradesh': 'मध्य प्रदेश', 'Telangana': 'तेलंगाना'
    },
    ja: {
      'Rajasthan': 'ラージャスターン州', 'Uttar Pradesh': 'ウッタル・プラデーシュ州', 'Delhi (NCT)': 'デリー',
      'Gujarat': 'グジャラート州', 'Tamil Nadu': 'タミル・ナードゥ州', 'Maharashtra': 'マハーラーシュトラ州',
      'Karnataka': 'カルナータカ州', 'Punjab': 'パンジャーブ州', 'West Bengal': '西ベンガル州',
      'Bihar': 'ビハール州', 'Uttarakhand': 'ウッタラーカンド州', 'Jammu and Kashmir': 'ジャンムー・カシミール州',
      'Odisha': 'オリッサ州', 'Madhya Pradesh': 'マディヤ・プラデーシュ州', 'Telangana': 'テランガーナ州'
    },
    ko: {
      'Rajasthan': '라자스탄주', 'Uttar Pradesh': '우타르프라데시주', 'Delhi (NCT)': '델리',
      'Gujarat': '구자라트주', 'Tamil Nadu': '타밀나두주', 'Maharashtra': '마하라슈트라주',
      'Karnataka': '카르나타카주', 'Punjab': '펀자브주', 'West Bengal': '서벵골주',
      'Bihar': '비하르주', 'Uttarakhand': '우타라칸드주', 'Jammu and Kashmir': '잠무 카슈미르',
      'Odisha': '오디샤주', 'Madhya Pradesh': '마디아프라데시주', 'Telangana': '텔랑가나주'
    },
    zh: {
      'Rajasthan': '拉贾斯坦邦', 'Uttar Pradesh': '北方邦', 'Delhi (NCT)': '德里',
      'Gujarat': '古吉拉特邦', 'Tamil Nadu': '泰米尔纳德邦', 'Maharashtra': '马哈拉施特拉邦',
      'Karnataka': '卡纳塔克邦', 'Punjab': '旁遮普邦', 'West Bengal': '西孟加拉邦',
      'Bihar': '比哈尔邦', 'Uttarakhand': '北阿坎德邦', 'Jammu and Kashmir': '查谟和克什米尔',
      'Odisha': '奥迪沙邦', 'Madhya Pradesh': '中央邦', 'Telangana': '特伦甘纳邦'
    },
    ru: {
      'Rajasthan': 'Раджастхан', 'Uttar Pradesh': 'Уттар-Прадеш', 'Delhi (NCT)': 'Дели',
      'Gujarat': 'Гуджарат', 'Tamil Nadu': 'Тамилнад', 'Maharashtra': 'Махараштра',
      'Karnataka': 'Карнатака', 'Punjab': 'Пенджаб', 'West Bengal': 'Западная Бенгалия',
      'Bihar': 'Бихар', 'Uttarakhand': 'Уттаракханд', 'Jammu and Kashmir': 'Джамму и Кашмир',
      'Odisha': 'Одиша', 'Madhya Pradesh': 'Мадхья-Прадеш', 'Telangana': 'Телангана'
    },
    ar: {
      'Rajasthan': 'راجستان', 'Uttar Pradesh': 'أوتار براديش', 'Delhi (NCT)': 'دلهي',
      'Gujarat': 'غوجارات', 'Tamil Nadu': 'تاميل نادو', 'Maharashtra': 'ماهاراشترا',
      'Karnataka': 'كارناتاكا', 'Punjab': 'البنجاب', 'West Bengal': 'البنغال الغربية',
      'Bihar': 'بيهار', 'Uttarakhand': 'أوتاراخند', 'Jammu and Kashmir': 'جامو وكشمير',
      'Odisha': 'أوديشا', 'Madhya Pradesh': 'ماديا براديش', 'Telangana': 'تيلانجانا'
    }
  };

  const renderMarkers = (map: any, lang: LanguageCode | string) => {
    const L = (window as any).L;
    if (!L || !map) return;

    if (!markersGroupRef.current) {
      markersGroupRef.current = L.layerGroup().addTo(map);
    }
    markersGroupRef.current.clearLayers();

    MONUMENTS_DATABASE.forEach((rawMonument) => {
      const monument = getLocalizedMonument(rawMonument, lang);
      const customIcon = L.divIcon({
        className: 'custom-heritage-marker',
        html: `<div style="
          width: 22px;
          height: 22px;
          background: #C46A4A;
          border: 2px solid #ffffff;
          border-radius: 50%;
          box-shadow: 0 0 16px rgba(196, 106, 74, 0.8);
          cursor: pointer;
          transition: transform 0.2s ease;
        "></div>`,
        iconSize: [22, 22],
        iconAnchor: [11, 11]
      });

      const marker = L.marker([monument.coordinates.lat, monument.coordinates.lng], {
        icon: customIcon
      });

      // Tooltip on hover
      marker.bindTooltip(
        `<div style="font-family: inherit; font-size: 11px; font-weight: 700; color: #1E1B18; padding: 2px 4px;">${monument.name}</div>`,
        { direction: 'top', offset: [0, -10], opacity: 0.95 }
      );

      // Popup on click
      marker.bindPopup(
        `<div style="font-family: inherit; font-size: 12px; color: #1E1B18; min-width: 160px; padding: 3px;">
          <strong style="color: #C46A4A; font-size: 13px; display: block; margin-bottom: 2px;">${monument.name}</strong>
          <span style="font-size: 11px; color: #555; display: block; margin-bottom: 4px;">📍 ${monument.location}</span>
          <span style="font-size: 10px; color: #666; line-height: 1.35; display: block;">${monument.shortDescription.slice(0, 95)}...</span>
        </div>`
      );

      marker.on('click', () => {
        handleSelectMonument(rawMonument);
      });

      marker.addTo(markersGroupRef.current);
    });
  };

  // Initialize Leaflet Map
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const loadLeaflet = async () => {
      if (!(window as any).L) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(link);

        await new Promise((resolve) => {
          const script = document.createElement('script');
          script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
          script.onload = resolve;
          document.head.appendChild(script);
        });
      }

      const L = (window as any).L;
      if (!L || !mapContainerRef.current) return;

      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
      }

      // Initialize Leaflet Map over India
      const map = L.map(mapContainerRef.current, {
        center: [22.5937, 78.9629],
        zoom: 5,
        zoomControl: true
      });
      leafletMapRef.current = map;

      // OpenStreetMap Map Tiles
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
        maxZoom: 19
      }).addTo(map);

      // Add Custom Terracotta Markers
      renderMarkers(map, language);
    };

    loadLeaflet();
  }, []);

  // Update markers when language changes
  useEffect(() => {
    if (leafletMapRef.current) {
      renderMarkers(leafletMapRef.current, language);
    }
  }, [language]);

  // Fetch live weather when selected monument changes
  useEffect(() => {
    if (!selectedMonument) {
      setSiteWeather(null);
      return;
    }

    setLoadingWeather(true);
    fetchLiveWeather(selectedMonument.location, selectedMonument.state, selectedMonument.coordinates)
      .then((data) => {
        setSiteWeather(data);
      })
      .catch((err) => {
        console.warn('Failed to fetch site weather:', err);
      })
      .finally(() => {
        setLoadingWeather(false);
      });
  }, [selectedMonument]);

  // Handle Select Monument on Map or List
  const handleSelectMonument = (monument: Monument) => {
    setSelectedMonument(monument);
    if (leafletMapRef.current) {
      leafletMapRef.current.setView([monument.coordinates.lat, monument.coordinates.lng], 7, {
        animate: true,
        duration: 0.8
      });
    }
  };

  // Handle State Selection Pan
  const handleSelectState = (stateCode: string) => {
    setSelectedState(stateCode);
    if (stateCode === 'ALL') {
      leafletMapRef.current?.setView([22.5937, 78.9629], 5);
      return;
    }
    const foundState = INDIAN_STATES_DATABASE.find((s) => s.code === stateCode);
    if (foundState && leafletMapRef.current) {
      leafletMapRef.current.setView([foundState.coordinates.lat, foundState.coordinates.lng], 7);
    }
  };

  // Featured quick picks for empty state
  const quickPicks = React.useMemo(() => {
    return MONUMENTS_DATABASE.slice(0, 5).map((m) => getLocalizedMonument(m, language));
  }, [language]);

  const activeMonument = React.useMemo(() => {
    return selectedMonument ? getLocalizedMonument(selectedMonument, language) : null;
  }, [selectedMonument, language]);

  return (
    <div className="space-y-6 pb-2 text-[#2C2420] dark:text-[#F5EDE4] max-w-full mx-auto">
      
      {/* 1. HEADER CONTROL BAR */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-6 sm:p-8 rounded-[2rem] bg-[#FAF8F4]/90 dark:bg-[#2C2420]/85 border border-[#C46A4A]/18 backdrop-blur-2xl shadow-xl transition-all">
        <div>
          <div className="er-badge er-badge-terracotta mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>{t['mapHeaderBadge'] || 'INTERACTIVE HERITAGE MAP OF INDIA'}</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight text-[#2C2420] dark:text-[#F5EDE4]">
            {t['mapHeaderTitle'] || '34+ Heritage Sites & Coordinates'}
          </h1>
        </div>

        {/* Right Action Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {onOpenOfflineMaps && (
            <button
              onClick={onOpenOfflineMaps}
              className="er-pill-btn flex items-center gap-2 text-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t['offlineRoutesBtn'] || 'Offline Route Maps'}</span>
            </button>
          )}

          {/* State Selector Dropdown */}
          <select
            value={selectedState}
            onChange={(e) => handleSelectState(e.target.value)}
            className="px-5 py-2.5 rounded-full bg-[#C46A4A]/10 border border-[#C46A4A]/25 text-[#C46A4A] text-xs font-bold focus:outline-none cursor-pointer hover:bg-[#C46A4A]/20 transition-all"
          >
            <option value="ALL">{t['allIndiaOption'] || '🌟 ALL INDIA (34+ MONUMENTS)'}</option>
            {INDIAN_STATES_DATABASE.map((st) => (
              <option key={st.code} value={st.code} className="bg-[#2C2420] text-white">
                {STATE_NAMES_TRANSLATIONS[language]?.[st.name] || st.name} ({st.capital})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 2. SPLIT VIEW LAYOUT: MAP (LEFT ~67%) + SIDE PANEL (RIGHT ~33%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* LEFT MAP CANVAS (67% width on desktop) */}
        <div className="lg:col-span-8 relative rounded-[2rem] border border-[#C46A4A]/20 overflow-hidden shadow-2xl h-[400px] sm:h-[500px] lg:h-[580px]">
          <div ref={mapContainerRef} className="w-full h-full z-10" />

          {/* Active selection banner overlay at top left of map */}
          {activeMonument && (
            <div className="absolute top-4 left-4 z-20 px-4 py-2 rounded-full bg-[#1E1B18]/90 border border-[#C46A4A]/40 text-xs font-semibold text-stone-200 backdrop-blur-md shadow-xl flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C46A4A] animate-ping" />
              <span>{t['selectedMonumentLabel'] || 'Selected:'} <strong className="text-white">{activeMonument.name}</strong></span>
            </div>
          )}
        </div>

        {/* RIGHT INFORMATION PANEL (33% width on desktop) */}
        <div className="lg:col-span-4 h-[400px] sm:h-[500px] lg:h-[580px] overflow-y-auto rounded-[2rem] bg-[#FAF8F4]/90 dark:bg-[#2C2420]/85 border border-[#C46A4A]/20 backdrop-blur-2xl p-5 sm:p-6 shadow-xl scrollbar-none space-y-5">
          
          {/* STATE A: PLACEHOLDER (NO MONUMENT SELECTED) */}
          {!selectedMonument && (
            <div className="h-full flex flex-col justify-between space-y-6 text-center py-4">
              <div className="space-y-4 my-auto">
                <div className="w-16 h-16 rounded-3xl bg-[#C46A4A]/10 border border-[#C46A4A]/25 flex items-center justify-center text-[#C46A4A] mx-auto shadow-md">
                  <Compass className="w-8 h-8 animate-spin" style={{ animationDuration: '20s' }} />
                </div>

                <div className="space-y-2 max-w-xs mx-auto">
                  <h3 className="text-xl font-extrabold text-[#2C2420] dark:text-[#F5EDE4]">
                    {t['selectAMonument'] || 'Select a Monument'}
                  </h3>
                  <p className="text-xs text-[#2C2420]/60 dark:text-[#F5EDE4]/60 leading-relaxed">
                    {t['selectMonumentDesc'] || 'Click any terracotta marker across India on the map to inspect architectural secrets, builder history, entry fees, and live weather.'}
                  </p>
                </div>
              </div>

              {/* QUICK FEATURED PICK LIST */}
              <div className="space-y-2 pt-4 border-t border-[#C46A4A]/15 text-left">
                <span className="text-[10px] text-[#C46A4A] font-bold tracking-widest uppercase block">
                  {t['orChooseFeatured'] || 'OR CHOOSE A FEATURED SITE:'}
                </span>
                
                <div className="space-y-2">
                  {quickPicks.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => handleSelectMonument(m)}
                      className="w-full p-2.5 rounded-2xl bg-[#C46A4A]/8 border border-[#C46A4A]/15 hover:border-[#C46A4A]/40 flex items-center justify-between transition-all duration-280 cursor-pointer group"
                    >
                      <div className="flex items-center gap-3">
                        <ImageWithFallback
                          src={m.imageUrl}
                          alt={m.name}
                          monumentName={m.name}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-xl object-cover"
                        />
                        <div className="text-left">
                          <div className="text-xs font-bold group-hover:text-[#C46A4A] transition-colors">{m.name}</div>
                          <div className="text-[10px] opacity-60">📍 {m.location}, {m.state}</div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#C46A4A] group-hover:translate-x-1 transition-transform" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STATE B: ACTIVE MONUMENT SELECTED */}
          {activeMonument && (
            <div className="space-y-5 animate-fade-in">
              
              {/* Top Bar with Deselect Button */}
              <div className="flex justify-between items-center pb-2 border-b border-[#C46A4A]/15">
                <span className="text-[10px] text-[#C46A4A] uppercase font-bold tracking-wider flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span>{activeMonument.location}, {activeMonument.state}</span>
                </span>
                <button
                  onClick={() => setSelectedMonument(null)}
                  className="w-7 h-7 rounded-full bg-[#C46A4A]/10 border border-[#C46A4A]/25 flex items-center justify-center text-xs hover:bg-[#C46A4A] hover:text-white cursor-pointer transition-colors duration-280"
                  title={t['closeSelectionTooltip'] || 'Close Selection'}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Monument Banner Image with Badges */}
              <div className="relative h-44 rounded-2xl overflow-hidden border border-[#C46A4A]/20 shadow-md">
                <ImageWithFallback
                  src={activeMonument.imageUrl}
                  alt={activeMonument.name}
                  monumentName={activeMonument.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <div className="absolute top-3 left-3 right-3 flex justify-between items-center">
                  <span className="px-3 py-1 rounded-full bg-black/60 border border-[#C46A4A]/30 text-[#D4845E] text-[10px] font-bold uppercase backdrop-blur-md">
                    {activeMonument.state}
                  </span>
                  {activeMonument.isUnescoHeritage && (
                    <span className="px-3 py-1 rounded-full bg-[#7A9E7E]/90 text-white text-[10px] font-bold shadow-md">
                      {t['unescoHeritage'] || 'UNESCO WORLD HERITAGE'}
                    </span>
                  )}
                </div>

                <div className="absolute bottom-3 left-3 right-3">
                  <h2 className="text-xl font-extrabold text-white leading-snug drop-shadow-md">
                    {activeMonument.name}
                  </h2>
                </div>
              </div>

              {/* Era & Builder */}
              <div className="text-xs space-y-1">
                <div className="text-[#C46A4A] font-semibold">
                  {t['builtIn'] || 'Built in'} {activeMonument.era} {t['by'] || 'by'} {activeMonument.builder || t['ancientRoyalMasters'] || 'Ancient Royal Masters'}
                </div>
                <p className="text-[#2C2420]/75 dark:text-[#F5EDE4]/75 leading-relaxed">
                  {activeMonument.shortDescription}
                </p>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <div className="p-3 rounded-xl bg-[#C46A4A]/8 border border-[#C46A4A]/15 text-left space-y-1">
                  <div className="text-[10px] text-[#C46A4A] uppercase font-bold flex items-center gap-1">
                    <Ticket className="w-3 h-3" />
                    <span>{t['entryTicket'] || 'ENTRY TICKET'}</span>
                  </div>
                  <div className="text-xs font-bold text-[#C46A4A]">
                    {formatCurrency(activeMonument.avgTicketPriceINR || activeMonument.entryFeeINR || 0, currency)}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#7A9E7E]/8 border border-[#7A9E7E]/15 text-left space-y-1">
                  <div className="text-[10px] text-[#7A9E7E] uppercase font-bold flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{t['visitingHours'] || 'VISITING HOURS'}</span>
                  </div>
                  <div className="text-xs font-bold text-[#7A9E7E] truncate">
                    {activeMonument.visitingHours || '06:00 AM - 06:00 PM'}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#D4845E]/8 border border-[#D4845E]/15 text-left space-y-1">
                  <div className="text-[10px] text-[#D4845E] uppercase font-bold flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{t['bestSeason'] || 'BEST SEASON'}</span>
                  </div>
                  <div className="text-xs font-bold text-[#D4845E] truncate">
                    {activeMonument.bestMonthsToVisit?.slice(0, 2).join(', ') || 'Oct - Mar'}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#C46A4A]/8 border border-[#C46A4A]/15 text-left space-y-1">
                  <div className="text-[10px] text-[#C46A4A] uppercase font-bold flex items-center gap-1">
                    <Landmark className="w-3 h-3" />
                    <span>{t['architectureLabel'] || 'ARCHITECTURE'}</span>
                  </div>
                  <div className="text-xs font-bold truncate">
                    {activeMonument.architectureStyle || activeMonument.era}
                  </div>
                </div>
              </div>

              {/* LIVE WEATHER AT SITE */}
              <div className="p-4 rounded-2xl bg-[#7A9E7E]/10 border border-[#7A9E7E]/25 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="text-[10px] text-[#7A9E7E] uppercase font-bold flex items-center gap-1.5">
                    <CloudSun className="w-3.5 h-3.5" />
                    <span>{t['liveWeatherAtSite'] || 'LIVE WEATHER AT SITE'}</span>
                  </div>
                  {loadingWeather && (
                    <span className="text-[9px] text-[#7A9E7E] animate-pulse font-semibold">{t['updatingStatus'] || 'Updating...'}</span>
                  )}
                </div>

                {siteWeather ? (
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">☀️</span>
                      <div>
                        <div className="text-xl font-extrabold text-[#7A9E7E]">{siteWeather.tempC}°C</div>
                        <div className="text-[10px] uppercase opacity-75">
                          {translateWeatherCondition(siteWeather.condition, t)}
                        </div>
                      </div>
                    </div>
                    <div className="text-right text-[10px] opacity-75 space-y-0.5">
                      <div>💧 {t['humidity'] || 'Humidity'}: {siteWeather.humidityPct}%</div>
                      <div>💨 {t['windSpeed'] || 'Wind'}: {siteWeather.windSpeedKmh} km/h</div>
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-[#7A9E7E] italic py-1">
                    {t['fetchingClimateMetrics'] || 'Fetching live climate metrics...'}
                  </div>
                )}
              </div>

              {/* Quick Facts */}
              {(activeMonument.historicalFacts || activeMonument.interestingFacts) && (
                <div className="space-y-2 pt-1">
                  <span className="text-[10px] text-[#C46A4A] uppercase font-bold tracking-wider block">
                    {t['quickHistoricalFacts'] || 'QUICK HISTORICAL FACTS:'}
                  </span>
                  <ul className="text-xs space-y-1.5 text-[#2C2420]/80 dark:text-[#F5EDE4]/80">
                    {(activeMonument.historicalFacts || activeMonument.interestingFacts || []).slice(0, 2).map((fact, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-1.5">
                        <span className="text-[#C46A4A] font-bold">▸</span>
                        <span className="leading-snug">{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-2 pt-2 border-t border-[#C46A4A]/15">
                <button
                  onClick={() => onSelectMonument(activeMonument)}
                  className="w-full er-pill-btn justify-center text-xs"
                >
                  <span>{t['openDetails'] || 'Open Details'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onAskEcho ? onAskEcho(activeMonument) : null}
                  className="w-full px-4 py-2.5 rounded-full bg-[#1E1B18] border border-[#C46A4A] text-[#C46A4A] text-xs font-bold hover:bg-[#C46A4A] hover:text-white cursor-pointer transition-all duration-280 flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{t['askEchoAbout'] || 'Ask EchoGuide about the monument'}</span>
                </button>

                {onPlanJourney && (
                  <button
                    onClick={onPlanJourney}
                    className="w-full er-pill-btn-green justify-center text-xs"
                  >
                    <span>{t['planJourney'] || 'Plan Journey'}</span>
                  </button>
                )}
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
};
