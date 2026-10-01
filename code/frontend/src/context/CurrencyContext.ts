import { createContext } from 'react';
import type { CurrencyState } from '@/types/currency';

export const CurrencyContext = createContext<CurrencyState | undefined>(undefined);
