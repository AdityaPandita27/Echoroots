import React, { useState, useEffect } from 'react';
import { WeatherData, LanguageCode } from '../../types';
import {
  searchLiveWeatherByQuery,
  translateWeatherCondition,
  translateWeekday,
  getWeatherMetricLabel,
  getQuickLocationName,
  getWeatherRecommendation
} from '../../services/weatherService';
import { useTranslation } from '../../hooks/useTranslation';

interface WeatherViewProps {
  isDarkMode?: boolean;
  language?: LanguageCode;
}

export const WeatherView: React.FC<WeatherViewProps> = ({ isDarkMode = true, language = 'en' }) => {
  const [query, setQuery] = useState<string>('Khatu Shyam Ji');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const t = useTranslation(language);

  const quickLocations = [
    'Khatu Shyam Ji',
    'Kedarnath',
    'Badrinath',
    'Taj Mahal Agra',
    'Jaipur',
    'Varanasi',
    'Hyderabad',
    'Golden Temple Amritsar',
    'New Delhi',
    'Mumbai'
  ];

  const handleSearch = async (targetLocation?: string) => {
    const locToSearch = targetLocation || query;
    if (!locToSearch.trim()) return;
    setLoading(true);
    try {
      const data = await searchLiveWeatherByQuery(locToSearch);
      setWeather(data);
    } catch (err) {
      console.error('Failed to fetch weather:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleSearch('Khatu Shyam Ji');
  }, []);

  const relativeMoistureLabel = getWeatherMetricLabel('relativeMoisture', language);
  const surfaceWindLabel = getWeatherMetricLabel('surfaceWind', language);
  const morningLightLabel = getWeatherMetricLabel('morningLight', language);
  const duskTwilightLabel = getWeatherMetricLabel('duskTwilight', language);
  const regionLabel = getWeatherMetricLabel('region', language);
  const lastUpdatedLabel = getWeatherMetricLabel('lastUpdated', language);
  const offlineCachedDataLabel = getWeatherMetricLabel('offlineCachedData', language);
  const feelsLikeLabel = getWeatherMetricLabel('feelsLike', language);

  return (
    <div className="space-y-8 pb-16 animate-fade-in">
      {/* Header Banner */}
      <div
        className={`text-center p-8 rounded-3xl border backdrop-blur-xl transition-all shadow-xl ${
          isDarkMode
            ? 'bg-[#2C2420]/85 border-[#C46A4A]/20 text-[#F5EDE4]'
            : 'bg-[#FAF8F4]/90 border-[#C46A4A]/12 text-[#2C2420] shadow-[0_8px_30px_rgba(196,106,74,0.05)]'
        }`}
      >
        <div className="er-badge er-badge-green mb-3">
          <span>🌤️</span>
          <span>{t['weatherRadarBadge'] || 'LIVE INDIAN HERITAGE WEATHER & CLIMATE RADAR'}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-wide mb-3">
          {t['weatherHeaderTitle'] || 'Live Weather Across India'}
        </h1>
        <p className={`text-xs sm:text-sm max-w-xl mx-auto ${
          isDarkMode ? 'text-[#F5EDE4]/60' : 'text-[#2C2420]/60'
        }`}>
          {t['weatherHeaderSubtitle'] || 'Type any state, city, temple or monument to get real-time temperature, wind speed, humidity, and 7-day forecast.'}
        </p>

        {/* Live Search Form */}
        <div className="mt-6 max-w-xl mx-auto flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            aria-label={t['weatherPlaceholder'] || 'Search weather by city or state'}
            placeholder={t['weatherPlaceholder'] || 'Type state or temple (e.g. Kedarnath, Jaipur, Khatu Shyam Ji)...'}
            className={`flex-1 px-5 py-3 rounded-full border text-sm focus:outline-none transition-all duration-280 ${
              isDarkMode
                ? 'bg-[#1E1B18] border-[#C46A4A]/25 text-[#F5EDE4] placeholder-[#F5EDE4]/30 focus:border-[#C46A4A]'
                : 'bg-white border-[#C46A4A]/15 text-[#2C2420] placeholder-[#2C2420]/35 focus:border-[#C46A4A]'
            }`}
          />
          <button
            type="button"
            onClick={() => handleSearch()}
            disabled={loading}
            aria-label={t['getWeatherBtn'] || 'Get Weather'}
            className="er-pill-btn disabled:opacity-50 min-h-[44px]"
          >
            {loading ? (t['searching'] || 'SEARCHING...') : (t['getWeatherBtn'] || '🔍 GET WEATHER')}
          </button>
        </div>

        {/* Quick Location Chips */}
        <div className="mt-4 flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
          {quickLocations.map((loc) => {
            const locDisplayName = getQuickLocationName(loc, language);
            return (
              <button
                key={loc}
                type="button"
                onClick={() => {
                  setQuery(loc);
                  handleSearch(loc);
                }}
                aria-label={`Search weather for ${locDisplayName}`}
                className={`px-3 py-1.5 rounded-full text-xs transition-all duration-280 cursor-pointer ${
                  query.toLowerCase() === loc.toLowerCase()
                    ? 'bg-[#7A9E7E] text-[#1E1B18] font-bold shadow-md'
                    : isDarkMode
                    ? 'bg-[#1E1B18]/80 border border-[#C46A4A]/15 text-[#F5EDE4]/70 hover:bg-[#C46A4A] hover:text-white'
                    : 'bg-white border border-[#C46A4A]/12 text-[#2C2420]/70 hover:bg-[#C46A4A]/10'
                }`}
              >
                📍 {locDisplayName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div
          className={`rounded-3xl border p-8 backdrop-blur-xl text-center space-y-4 animate-pulse shadow-xl ${
            isDarkMode
              ? 'bg-[#1E1B18]/90 border-[#C46A4A]/25 text-[#F5EDE4]'
              : 'bg-white/80 border-[#C46A4A]/12 text-[#2C2420]'
          }`}
        >
          <div className="text-4xl animate-bounce">📡</div>
          <h3 className="text-lg font-bold text-[#C46A4A]">
            {t['weatherSearchingTitle'] || 'Connecting to Weather Satellites...'}
          </h3>
          <p className={`text-xs max-w-md mx-auto ${isDarkMode ? 'text-[#F5EDE4]/60' : 'text-[#2C2420]/60'}`}>
            {t['weatherLoadingDesc'] || 'Connecting to satellite weather sensors for temperature, humidity, and 7-day forecast.'}
          </p>
        </div>
      )}

      {/* Weather Result Card */}
      {!loading && weather && (
        <div
          className={`rounded-[2rem] border p-6 sm:p-8 backdrop-blur-2xl transition-all shadow-2xl space-y-8 overflow-hidden relative ${
            isDarkMode
              ? 'liquid-glass-dark border-[#C46A4A]/25 text-[#F5EDE4]'
              : 'liquid-glass-light border-[#C46A4A]/18 text-[#2C2420]'
          }`}
        >
          {/* Ambient Background Glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#C46A4A]/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#7A9E7E]/10 blur-3xl pointer-events-none" />

          {/* Main Weather Overview Header */}
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-[#C46A4A]/15">
            <div className="space-y-2">
              {/* Animated Live Status Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7A9E7E]/15 border border-[#7A9E7E]/30 text-[#7A9E7E] text-[11px] font-bold uppercase tracking-wider backdrop-blur-md">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
                <span>{weather.isLive ? (t['weatherApiBadge'] || 'LIVE OPEN-METEO WEATHER API') : (t['offlineWeatherBadge'] || 'OFFLINE WEATHER DATA')}</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#C46A4A] via-[#D4845E] to-[#7A9E7E]">
                {getQuickLocationName(weather.city, language) || weather.city}
              </h2>
              <div className={`text-xs flex items-center gap-2 font-medium ${isDarkMode ? 'text-[#F5EDE4]/70' : 'text-[#2C2420]/70'}`}>
                <span>📍 {regionLabel}: {weather.state}</span>
                <span>•</span>
                <span>🕒 {lastUpdatedLabel}: {weather.lastUpdated === 'Offline Cached Data' ? offlineCachedDataLabel : weather.lastUpdated}</span>
              </div>
            </div>

            {/* Main Temperature Display Card */}
            <div className="group relative flex items-center gap-5 p-5 sm:px-7 sm:py-5 rounded-2xl border backdrop-blur-xl transition-all duration-300 hover:scale-[1.03] shadow-lg overflow-hidden cursor-default bg-gradient-to-br from-[#7A9E7E]/15 via-[#C46A4A]/10 to-transparent border-[#7A9E7E]/30">
              <span className="text-5xl sm:text-6xl animate-float filter drop-shadow-md select-none">
                {weather.condition.toLowerCase().includes('rain') ? '🌧️' : weather.condition.toLowerCase().includes('cloud') || weather.condition.toLowerCase().includes('overcast') ? '🌤️' : '☀️'}
              </span>
              <div>
                <div className="text-4xl sm:text-5xl font-extrabold text-[#7A9E7E] tracking-tight">{weather.tempC}°C</div>
                <div className="text-xs uppercase font-bold text-[#C46A4A] tracking-wider mt-0.5">
                  {translateWeatherCondition(weather.condition, language, t)}
                </div>
                <div className={`text-[11px] font-medium mt-0.5 ${isDarkMode ? 'text-[#F5EDE4]/60' : 'text-[#2C2420]/60'}`}>
                  {feelsLikeLabel} {weather.feelsLikeC}°C
                </div>
              </div>
            </div>
          </div>

          {/* Dynamically Generated Heritage Weather Recommendation */}
          <div className="relative z-10 p-4 rounded-2xl bg-[#C46A4A]/10 border border-[#C46A4A]/25 text-xs flex items-center gap-3 shadow-inner">
            <span className="text-lg shrink-0">🧭</span>
            <div className="leading-relaxed font-medium">
              {getWeatherRecommendation(weather, language)}
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: '💧', label: t['humidity'] || 'HUMIDITY', value: `${weather.humidityPct}%`, sub: relativeMoistureLabel, color: 'text-[#7A9E7E]' },
              { icon: '💨', label: t['windSpeed'] || 'WIND SPEED', value: `${weather.windSpeedKmh} km/h`, sub: surfaceWindLabel, color: 'text-[#7A9E7E]' },
              { icon: '🌅', label: t['sunrise'] || 'SUNRISE', value: weather.sunrise, sub: morningLightLabel, color: isDarkMode ? 'text-[#F5EDE4]' : 'text-[#2C2420]' },
              { icon: '🌇', label: t['sunset'] || 'SUNSET', value: weather.sunset, sub: duskTwilightLabel, color: isDarkMode ? 'text-[#F5EDE4]' : 'text-[#2C2420]' }
            ].map((m, i) => (
              <div
                key={i}
                className={`p-4 rounded-2xl border text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg backdrop-blur-xl group ${
                  isDarkMode
                    ? 'bg-[#2C2420]/70 border-[#C46A4A]/18 hover:border-[#C46A4A]/40'
                    : 'bg-[#FAF8F4]/80 border-[#C46A4A]/12 hover:border-[#C46A4A]/30 shadow-xs'
                }`}
              >
                <span className="text-2xl mb-1.5 block group-hover:scale-110 transition-transform duration-300 select-none">{m.icon}</span>
                <div className="text-[10px] uppercase text-[#C46A4A] font-bold tracking-wider">{m.label}</div>
                <div className={`text-xl font-extrabold my-0.5 ${m.color}`}>{m.value}</div>
                <div className={`text-[9px] ${isDarkMode ? 'text-[#F5EDE4]/40' : 'text-[#2C2420]/40'}`}>{m.sub}</div>
              </div>
            ))}
          </div>

          {/* 7-Day Forecast */}
          <div className="relative z-10 pt-2">
            <h3 className="text-sm font-bold tracking-widest uppercase mb-4 flex items-center gap-2 text-[#C46A4A]">
              <span>📅</span>
              <span>{t['sevenDayForecast'] || '7-DAY WEATHER FORECAST'}</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {weather.forecast.map((fc, fIdx) => (
                <div
                  key={fIdx}
                  className={`p-3.5 rounded-2xl border text-center space-y-1.5 transition-all duration-280 hover:scale-105 hover:shadow-md cursor-default backdrop-blur-xl ${
                    isDarkMode
                      ? 'bg-[#2C2420]/80 border-[#C46A4A]/18 hover:border-[#C46A4A]/40'
                      : 'bg-[#FAF8F4]/90 border-[#C46A4A]/12 hover:border-[#C46A4A]/30'
                  }`}
                >
                  <div className="text-xs font-bold text-[#C46A4A]">{translateWeekday(fc.day, language)}</div>
                  <div className="text-sm font-extrabold text-[#7A9E7E]">
                    {fc.tempMaxC}° <span className="text-xs font-normal opacity-60">/ {fc.tempMinC}°</span>
                  </div>
                  <div className={`text-[10px] truncate font-medium ${isDarkMode ? 'text-[#F5EDE4]/65' : 'text-[#2C2420]/65'}`}>
                    {translateWeatherCondition(fc.condition, language, t)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherView;
