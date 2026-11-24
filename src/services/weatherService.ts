import { WeatherData, Coordinates } from '../types';

export function translateWeatherCondition(condition: string, t: Record<string, string>): string {
  if (!condition) return condition;
  const lower = condition.toLowerCase();
  if (lower.includes('clear sky')) return t['weatherConditionClearSky'] || condition;
  if (lower.includes('mainly clear')) return t['weatherConditionMainlyClear'] || condition;
  if (lower.includes('partly cloudy')) return t['weatherConditionPartlyCloudy'] || condition;
  if (lower.includes('overcast')) return t['weatherConditionOvercast'] || condition;
  if (lower.includes('fog')) return t['weatherConditionFoggy'] || condition;
  if (lower.includes('drizzle')) return t['weatherConditionDrizzle'] || condition;
  if (lower.includes('thunderstorm')) return t['weatherConditionThunderstorm'] || condition;
  if (lower.includes('rain')) return t['weatherConditionRain'] || condition;
  if (lower.includes('sunny')) return t['weatherConditionSunny'] || condition;
  return condition;
}

// Simple in-memory cache: cacheKey -> { data: WeatherData, timestamp: number }
interface CacheEntry {
  data: WeatherData;
  timestamp: number;
}

const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes cache
const weatherCache = new Map<string, CacheEntry>();

/**
 * Search live weather by any state or city query name (e.g. "Rajasthan", "Kedarnath", "Mumbai", "Delhi")
 */
export async function searchLiveWeatherByQuery(query: string): Promise<WeatherData> {
  const cleanQuery = query.trim() || 'Delhi';
  const cacheKey = `query_${cleanQuery.toLowerCase()}`;

  const cached = weatherCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.data;
  }

  try {
    // 1. Geocoding API to find coordinates for the input state or city
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cleanQuery)}&count=1&language=en&format=json`;
    const geoRes = await fetch(geoUrl);
    if (!geoRes.ok) throw new Error('Geocoding request failed');
    const geoData = await geoRes.json();

    let lat = 28.6139;
    let lng = 77.209;
    let foundCity = cleanQuery;
    let foundState = 'India';

    if (geoData.results && geoData.results.length > 0) {
      const top = geoData.results[0];
      lat = top.latitude;
      lng = top.longitude;
      foundCity = top.name || cleanQuery;
      foundState = top.admin1 || top.country || 'India';
    }

    // 2. Fetch live weather & forecast from Open-Meteo
    const data = await fetchLiveWeather(foundCity, foundState, { lat, lng });
    weatherCache.set(cacheKey, { data, timestamp: Date.now() });
    return data;
  } catch (err) {
    console.warn('Geocoding search fallback:', err);
    return {
      city: cleanQuery,
      state: 'India',
      tempC: 29,
      feelsLikeC: 30,
      condition: 'Sunny & Pleasant',
      humidityPct: 52,
      windSpeedKmh: 14,
      sunrise: '06:10 AM',
      sunset: '06:55 PM',
      lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isLive: false,
      forecast: [
        { day: 'Mon', tempMaxC: 31, tempMinC: 21, condition: 'Sunny', rainChancePct: 5 },
        { day: 'Tue', tempMaxC: 32, tempMinC: 22, condition: 'Clear', rainChancePct: 0 },
        { day: 'Wed', tempMaxC: 30, tempMinC: 20, condition: 'Partly Cloudy', rainChancePct: 10 },
        { day: 'Thu', tempMaxC: 29, tempMinC: 19, condition: 'Sunny', rainChancePct: 5 },
        { day: 'Fri', tempMaxC: 31, tempMinC: 21, condition: 'Clear', rainChancePct: 0 },
        { day: 'Sat', tempMaxC: 33, tempMinC: 23, condition: 'Sunny', rainChancePct: 5 },
        { day: 'Sun', tempMaxC: 32, tempMinC: 22, condition: 'Clear', rainChancePct: 0 }
      ]
    };
  }
}

export async function fetchLiveWeather(
  city: string,
  state: string,
  coords: Coordinates
): Promise<WeatherData> {
  const cacheKey = `coords_${coords.lat.toFixed(2)}_${coords.lng.toFixed(2)}`;
  const cached = weatherCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return { ...cached.data, city, state };
  }

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lng}&current_weather=true&hourly=relative_humidity_2m&daily=temperature_2m_max,temperature_2m_min,weathercode,precipitation_probability_max,sunrise,sunset&timezone=auto`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Weather API request failed');
    const data = await res.json();

    const currentWeather = data.current_weather;
    const weatherCodeMap: Record<number, string> = {
      0: 'Clear Sky',
      1: 'Mainly Clear',
      2: 'Partly Cloudy',
      3: 'Overcast',
      45: 'Foggy',
      48: 'Depositing Rime Fog',
      51: 'Light Drizzle',
      61: 'Slight Rain',
      63: 'Moderate Rain',
      65: 'Heavy Rain',
      80: 'Slight Rain Showers',
      95: 'Thunderstorm'
    };

    const condition = weatherCodeMap[currentWeather.weathercode] || 'Pleasant';
    const daily = data.daily || {};
    const hourly = data.hourly || {};
    const forecastDays = daily.time || [];

    // Extract current humidity from hourly if available
    let humidity = 58;
    if (hourly.relative_humidity_2m && hourly.relative_humidity_2m.length > 0) {
      humidity = Math.round(hourly.relative_humidity_2m[0]);
    }

    // Format Sunrise & Sunset from ISO string
    const formatSunTime = (isoStr?: string, fallback = '06:15 AM') => {
      if (!isoStr) return fallback;
      try {
        const d = new Date(isoStr);
        return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      } catch (e) {
        return fallback;
      }
    };

    const sunriseStr = formatSunTime(daily.sunrise?.[0], '06:15 AM');
    const sunsetStr = formatSunTime(daily.sunset?.[0], '06:50 PM');

    const forecast = forecastDays.slice(0, 7).map((dateStr: string, idx: number) => {
      // Parse ISO date string safely
      const [year, month, day] = dateStr.split('-').map(Number);
      const d = new Date(Date.UTC(year, month - 1, day));
      const dayName = d.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' });

      const rainChance = daily.precipitation_probability_max?.[idx] ?? (daily.weathercode?.[idx] >= 50 ? 60 : 10);

      return {
        day: dayName,
        tempMaxC: Math.round(daily.temperature_2m_max?.[idx] ?? currentWeather.temperature + 2),
        tempMinC: Math.round(daily.temperature_2m_min?.[idx] ?? currentWeather.temperature - 5),
        condition: weatherCodeMap[daily.weathercode?.[idx]] || 'Sunny',
        rainChancePct: rainChance
      };
    });

    const result: WeatherData = {
      city,
      state,
      tempC: Math.round(currentWeather.temperature),
      feelsLikeC: Math.round(currentWeather.temperature + (currentWeather.temperature > 30 ? 2 : -1)),
      condition,
      humidityPct: humidity,
      windSpeedKmh: Math.round(currentWeather.windspeed || 12),
      sunrise: sunriseStr,
      sunset: sunsetStr,
      lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isLive: true,
      forecast
    };

    weatherCache.set(cacheKey, { data: result, timestamp: Date.now() });
    return result;
  } catch (err) {
    console.warn('Live weather fetch fallback:', err);
    return {
      city,
      state,
      tempC: 28,
      feelsLikeC: 29,
      condition: 'Sunny & Clear',
      humidityPct: 48,
      windSpeedKmh: 12,
      sunrise: '06:15 AM',
      sunset: '06:50 PM',
      lastUpdated: 'Offline Cached Data',
      isLive: false,
      forecast: [
        { day: 'Mon', tempMaxC: 30, tempMinC: 20, condition: 'Sunny', rainChancePct: 5 },
        { day: 'Tue', tempMaxC: 31, tempMinC: 21, condition: 'Clear', rainChancePct: 10 },
        { day: 'Wed', tempMaxC: 29, tempMinC: 19, condition: 'Partly Cloudy', rainChancePct: 15 },
        { day: 'Thu', tempMaxC: 28, tempMinC: 18, condition: 'Sunny', rainChancePct: 5 },
        { day: 'Fri', tempMaxC: 30, tempMinC: 20, condition: 'Clear', rainChancePct: 0 },
        { day: 'Sat', tempMaxC: 32, tempMinC: 22, condition: 'Sunny', rainChancePct: 10 },
        { day: 'Sun', tempMaxC: 31, tempMinC: 21, condition: 'Clear', rainChancePct: 5 }
      ]
    };
  }
}
