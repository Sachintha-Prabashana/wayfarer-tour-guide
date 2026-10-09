import { api } from './apiClient';
import type { ApiResponse } from '@/types/types';
import type { CalculateQuotePayload, QuoteCalculationResponse } from '@/types/pricing';

export const pricingService = {
  /**
   * Request authoritative quote calculation from server
   */
  calculateQuote: async (payload: CalculateQuotePayload): Promise<QuoteCalculationResponse> => {
    const response = await api.post<ApiResponse<QuoteCalculationResponse>>(
      '/pricing/calculate-quote',
      payload,
    );
    return response.data.data;
  },
};
