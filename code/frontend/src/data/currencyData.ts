import type { CountryConfig } from '@/types/currency';

export const SUPPORTED_COUNTRIES: CountryConfig[] = [
  { code: 'US', name: 'United States', currency: 'USD', symbol: '$', flag: '🇺🇸', locale: 'en-US' },
  { code: 'GB', name: 'United Kingdom', currency: 'GBP', symbol: '£', flag: '🇬🇧', locale: 'en-GB' },
  {
    code: 'DE',
    name: 'Germany (Eurozone)',
    currency: 'EUR',
    symbol: '€',
    flag: '🇩🇪',
    locale: 'de-DE',
  },
  {
    code: 'FR',
    name: 'France (Eurozone)',
    currency: 'EUR',
    symbol: '€',
    flag: '🇫🇷',
    locale: 'fr-FR',
  },
  { code: 'AU', name: 'Australia', currency: 'AUD', symbol: 'A$', flag: '🇦🇺', locale: 'en-AU' },
  { code: 'IN', name: 'India', currency: 'INR', symbol: '₹', flag: '🇮🇳', locale: 'en-IN' },
  { code: 'CA', name: 'Canada', currency: 'CAD', symbol: 'C$', flag: '🇨🇦', locale: 'en-CA' },
  {
    code: 'AE',
    name: 'United Arab Emirates',
    currency: 'AED',
    symbol: 'AED',
    flag: '🇦🇪',
    locale: 'ar-AE',
  },
  { code: 'SG', name: 'Singapore', currency: 'SGD', symbol: 'S$', flag: '🇸🇬', locale: 'en-SG' },
  { code: 'CH', name: 'Switzerland', currency: 'CHF', symbol: 'CHF', flag: '🇨🇭', locale: 'de-CH' },
  { code: 'LK', name: 'Sri Lanka', currency: 'LKR', symbol: 'Rs', flag: '🇱🇰', locale: 'si-LK' },
];

export const STORAGE_COUNTRY_KEY = 'wayfarer_selected_country_code';
export const STORAGE_CURRENCY_KEY = 'wayfarer_selected_currency_code';
