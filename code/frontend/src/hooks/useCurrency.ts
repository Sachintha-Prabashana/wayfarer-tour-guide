import { useContext } from 'react';
import { CurrencyContext } from '@/context/CurrencyContext';
import type { CurrencyState } from '@/types/currency';

export const useCurrency = (): CurrencyState => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a <CurrencyProvider>');
  }
  return context;
};
