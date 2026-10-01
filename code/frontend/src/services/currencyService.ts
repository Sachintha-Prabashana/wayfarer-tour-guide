import type { CurrencyCode } from '@/types/currency';

const RATES_CACHE_KEY = 'wayfarer_exchange_rates_v1';
const CACHE_TTL_MS = 1000 * 60 * 60 * 12; // 12 Hours TTL

export const FALLBACK_RATES: Record<CurrencyCode, number> = {
  USD: 1.0,
  GBP: 0.79,
  EUR: 0.92,
  AUD: 1.52,
  CAD: 1.36,
  INR: 83.2,
  AED: 3.67,
  SGD: 1.35,
  CHF: 0.9,
  LKR: 302.5,
};

export async function fetchExchangeRates(): Promise<{
  rates: Record<CurrencyCode, number>;
  timestamp: number;
}> {
  try {
    const cached = localStorage.getItem(RATES_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Date.now() - parsed.timestamp < CACHE_TTL_MS && parsed.rates) {
        return parsed;
      }
    }

    // Free, reliable exchange rate API with zero auth keys required
    const response = await fetch('https://open.er-api.com/v6/latest/USD');
    if (!response.ok) {
      throw new Error(`Exchange rate service returned ${response.status}`);
    }

    const data = await response.json();
    const rates: Record<CurrencyCode, number> = {
      USD: 1.0,
      GBP: data.rates?.GBP || FALLBACK_RATES.GBP,
      EUR: data.rates?.EUR || FALLBACK_RATES.EUR,
      AUD: data.rates?.AUD || FALLBACK_RATES.AUD,
      CAD: data.rates?.CAD || FALLBACK_RATES.CAD,
      INR: data.rates?.INR || FALLBACK_RATES.INR,
      AED: data.rates?.AED || FALLBACK_RATES.AED,
      SGD: data.rates?.SGD || FALLBACK_RATES.SGD,
      CHF: data.rates?.CHF || FALLBACK_RATES.CHF,
      LKR: data.rates?.LKR || FALLBACK_RATES.LKR,
    };

    const result = { rates, timestamp: Date.now() };
    localStorage.setItem(RATES_CACHE_KEY, JSON.stringify(result));
    return result;
  } catch (error) {
    console.warn('Currency service using offline fallback rates:', error);
    return { rates: FALLBACK_RATES, timestamp: Date.now() };
  }
}

export async function detectVisitorCountry(): Promise<string | null> {
  try {
    // Quick, lightweight country detector
    const res = await fetch('https://ipapi.co/country/', { signal: AbortSignal.timeout(2500) });
    if (res.ok) {
      const code = (await res.text()).trim().toUpperCase();
      return code;
    }
  } catch {
    // Fall back to navigator language locale
    try {
      const lang = navigator.language || '';
      if (lang.includes('-')) {
        return lang.split('-')[1].toUpperCase();
      }
    } catch {
      // ignore
    }
  }
  return null;
}
