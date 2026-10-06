import { api } from './apiClient';
import type { ApiResponse } from '@/types/types';
import type { CurrentMonthDashboardResponse } from '@/types/analytics';

export const analyticsService = {
  async getCurrentMonthDashboard(): Promise<CurrentMonthDashboardResponse> {
    const response = await api.get<ApiResponse<CurrentMonthDashboardResponse>>(
      '/admin/analytics/dashboard',
    );
    return response.data.data;
  },
};
