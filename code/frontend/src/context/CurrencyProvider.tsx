import React, { useState, useEffect, useMemo, useCallback } from 'react';
import type { CurrencyCode, CountryConfig, CurrencyState } from '@/types/currency';
import {
  fetchExchangeRates,
  detectVisitorCountry,
  FALLBACK_RATES,
} from '@/services/currencyService';
import {
  SUPPORTED_COUNTRIES,
  STORAGE_COUNTRY_KEY,
  STORAGE_CURRENCY_KEY,
} from '@/data/currencyData';
import { CurrencyContext } from './CurrencyContext';

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentCountry, setCurrentCountry] = useState<CountryConfig>(() => {
    const savedCode = localStorage.getItem(STORAGE_COUNTRY_KEY);
    if (savedCode) {
      const match = SUPPORTED_COUNTRIES.find((c) => c.code === savedCode);
      if (match) return match;
    }
    return SUPPORTED_COUNTRIES[0]; // Default: United States (USD)
  });

  const [currentCurrency, setCurrentCurrency] = useState<CurrencyCode>(() => {
    const savedCurrency = localStorage.getItem(STORAGE_CURRENCY_KEY) as CurrencyCode | null;
    if (savedCurrency && FALLBACK_RATES[savedCurrency]) {
      return savedCurrency;
    }
    return currentCountry.currency;
  });

  const [rates, setRates] = useState<Record<CurrencyCode, number>>(FALLBACK_RATES);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);

  // Fetch exchange rates and auto-detect visitor country if not manually set
  useEffect(() => {
    let isMounted = true;

    fetchExchangeRates().then((result) => {
      if (isMounted) {
        setRates(result.rates);
        setLastUpdated(result.timestamp);
        setIsLoading(false);
      }
    });

    // If traveler has not set a preference, detect their country
    if (!localStorage.getItem(STORAGE_COUNTRY_KEY)) {
      detectVisitorCountry().then((detectedCode) => {
        if (isMounted && detectedCode) {
          const match = SUPPORTED_COUNTRIES.find((c) => c.code === detectedCode);
          if (match) {
            setCurrentCountry(match);
            setCurrentCurrency(match.currency);
          }
        }
      });
    }

    return () => {
      isMounted = false;
    };
  }, []);

  const setCountry = (countryCode: string) => {
    const found = SUPPORTED_COUNTRIES.find((c) => c.code === countryCode);
    if (found) {
      setCurrentCountry(found);
      setCurrentCurrency(found.currency);
      localStorage.setItem(STORAGE_COUNTRY_KEY, found.code);
      localStorage.setItem(STORAGE_CURRENCY_KEY, found.currency);
    }
  };

  const setCurrency = (currency: CurrencyCode) => {
    setCurrentCurrency(currency);
    localStorage.setItem(STORAGE_CURRENCY_KEY, currency);
  };

  const convertPrice = useCallback(
    (usdAmount: number): number => {
      const rate = rates[currentCurrency] ?? 1.0;
      return usdAmount * rate;
    },
    [rates, currentCurrency],
  );

  const formatPrice = useCallback(
    (usdAmount: number, options?: { showCode?: boolean; round?: boolean }): string => {
      const converted = convertPrice(usdAmount);
      const shouldRound = options?.round ?? true;
      const roundedAmount = shouldRound ? Math.round(converted) : converted;

      try {
        const formatted = new Intl.NumberFormat(currentCountry.locale, {
          style: 'currency',
          currency: currentCurrency,
          maximumFractionDigits: shouldRound ? 0 : 2,
        }).format(roundedAmount);

        return options?.showCode ? `${formatted} ${currentCurrency}` : formatted;
      } catch {
        // Fallback formatting
        return `${currentCountry.symbol}${roundedAmount.toLocaleString()}`;
      }
    },
    [convertPrice, currentCountry.locale, currentCountry.symbol, currentCurrency],
  );

  const contextValue = useMemo<CurrencyState>(
    () => ({
      currentCountry,
      currentCurrency,
      rates,
      isLoading,
      lastUpdated,
      setCountry,
      setCurrency,
      convertPrice,
      formatPrice,
    }),
    [currentCountry, currentCurrency, rates, isLoading, lastUpdated, convertPrice, formatPrice],
  );

  return <CurrencyContext.Provider value={contextValue}>{children}</CurrencyContext.Provider>;
};
