import { useQuery, useMutation } from '@tanstack/react-query';
import { pricingService } from '@/services/pricingService';
import type { CalculateQuotePayload, QuoteCalculationResponse } from '@/types/pricing';

export const PRICING_QUERY_KEYS = {
  quote: (payload: CalculateQuotePayload) => ['pricing', 'quote', payload] as const,
};

/**
 * Real-time dynamic quote calculation hook with React Query caching
 */
export const useCalculateQuoteQuery = (
  payload: CalculateQuotePayload | null,
  options?: { enabled?: boolean },
) => {
  return useQuery<QuoteCalculationResponse>({
    queryKey: payload ? PRICING_QUERY_KEYS.quote(payload) : ['pricing', 'quote', 'null'],
    queryFn: () => (payload ? pricingService.calculateQuote(payload) : Promise.reject('No payload')),
    enabled: !!payload && (options?.enabled ?? true),
    staleTime: 60 * 1000, // 1 minute fresh cache
  });
};

/**
 * Mutation variant for interactive calculation requests
 */
export const useCalculateQuoteMutation = () => {
  return useMutation({
    mutationFn: (payload: CalculateQuotePayload) => pricingService.calculateQuote(payload),
  });
};
