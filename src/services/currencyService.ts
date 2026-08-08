import { CurrencyCode, CurrencyInfo } from '../types';

export const CURRENCIES: Record<CurrencyCode, CurrencyInfo> = {
  INR: { code: 'INR', symbol: '₹', name: 'Indian Rupee', flag: '🇮🇳', rateToINR: 1 },
  USD: { code: 'USD', symbol: '$', name: 'US Dollar', flag: '🇺🇸', rateToINR: 0.012 },
  EUR: { code: 'EUR', symbol: '€', name: 'Euro', flag: '🇪🇺', rateToINR: 0.011 },
  GBP: { code: 'GBP', symbol: '£', name: 'British Pound', flag: '🇬🇧', rateToINR: 0.0094 },
  JPY: { code: 'JPY', symbol: '¥', name: 'Japanese Yen', flag: '🇯🇵', rateToINR: 1.82 },
  AUD: { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', flag: '🇦🇺', rateToINR: 0.018 },
  CAD: { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', flag: '🇨🇦', rateToINR: 0.016 },
  AED: { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham', flag: '🇦🇪', rateToINR: 0.044 },
  CHF: { code: 'CHF', symbol: 'CHF', name: 'Swiss Franc', flag: '🇨🇭', rateToINR: 0.0105 },
  SGD: { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', flag: '🇸🇬', rateToINR: 0.016 }
};

let liveRatesCache: Record<string, number> | null = null;
let lastRatesFetchTime = 0;

export async function updateExchangeRates(): Promise<Record<string, number>> {
  const now = Date.now();
  if (liveRatesCache && now - lastRatesFetchTime < 3600000) {
    return liveRatesCache;
  }
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/INR');
    if (res.ok) {
      const data = await res.json();
      if (data && data.rates) {
        liveRatesCache = data.rates;
        lastRatesFetchTime = now;
        Object.keys(CURRENCIES).forEach((code) => {
          const key = code as CurrencyCode;
          if (data.rates[code]) {
            CURRENCIES[key].rateToINR = data.rates[code];
          }
        });
        return data.rates;
      }
    }
  } catch (err) {
    console.warn('Live currency API fallback to default rates:', err);
  }
  return {};
}

export function convertFromINR(amountINR: number, targetCurrency: CurrencyCode): number {
  const info = CURRENCIES[targetCurrency];
  if (!info) return amountINR;
  return Math.round(amountINR * info.rateToINR * 100) / 100;
}

export function formatCurrency(amountINR: number, targetCurrency: CurrencyCode): string {
  const converted = convertFromINR(amountINR, targetCurrency);
  const info = CURRENCIES[targetCurrency];
  if (targetCurrency === 'INR' || targetCurrency === 'JPY') {
    return `${info.symbol}${Math.round(converted).toLocaleString()}`;
  }
  return `${info.symbol}${converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
