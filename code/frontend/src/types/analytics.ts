export interface KpiMetric {
  value: number;
  growthPercent: number;
  subLabel?: string;
}

export interface CurrentMonthDashboardKpis {
  monthName: string;
  totalRevenue: KpiMetric;
  confirmedBookings: KpiMetric;
  fleetUtilizationRate: KpiMetric;
  averageReviewScore: KpiMetric;
  pendingQuotesCount: number;
  pendingReviewsCount: number;
}

export interface DailyRevenuePoint {
  day: number;
  date: string;
  label: string;
  revenue: number;
  bookings: number;
}

export interface BookingStatusDistribution {
  NEW: number;
  QUOTED: number;
  CONFIRMED: number;
  IN_PROGRESS: number;
  COMPLETED: number;
  CANCELLED: number;
}

export interface TopPerformingTour {
  id: number;
  title: string;
  slug: string;
  category?: string;
  bookingsCount: number;
  totalRevenue: number;
  averageRating: number;
}

export interface RecentActivityItem {
  id: string;
  type: 'BOOKING_CREATED' | 'QUOTE_REQUEST' | 'REVIEW_SUBMITTED' | 'VEHICLE_ASSIGNED';
  title: string;
  description: string;
  timestamp: string;
  referenceId?: string | number;
}

export interface CurrentMonthDashboardResponse {
  month: string;
  kpis: CurrentMonthDashboardKpis;
  dailyRevenueChart: DailyRevenuePoint[];
  bookingStatusDistribution: BookingStatusDistribution;
  topTours: TopPerformingTour[];
  recentActivity: RecentActivityItem[];
}
