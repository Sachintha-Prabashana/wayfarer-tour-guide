import { useQuery } from '@tanstack/react-query';
import { analyticsService } from '@/services/analyticsService';

export const ANALYTICS_KEYS = {
  all: ['analytics'] as const,
  dashboard: () => [...ANALYTICS_KEYS.all, 'current-month-dashboard'] as const,
};

export const useCurrentMonthDashboardQuery = () => {
  return useQuery({
    queryKey: ANALYTICS_KEYS.dashboard(),
    queryFn: () => analyticsService.getCurrentMonthDashboard(),
    staleTime: 1000 * 60, // Cache for 60 seconds
    refetchInterval: 1000 * 60 * 2, // Auto-refetch every 2 mins for live telemetry
  });
};
