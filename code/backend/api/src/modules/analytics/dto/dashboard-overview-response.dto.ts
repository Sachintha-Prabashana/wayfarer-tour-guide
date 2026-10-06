export interface KpiMetric {
  value: number;
  growthPercent: number; // Growth % compared to the previous calendar month
  subLabel?: string;
}

export interface CurrentMonthDashboardKpis {
  monthName: string;            // e.g. "October 2026"
  totalRevenue: KpiMetric;       // Revenue generated this month
  confirmedBookings: KpiMetric;  // Bookings confirmed this month
  fleetUtilizationRate: KpiMetric; // Current in-tour vehicles / total active vehicles
  averageReviewScore: KpiMetric; // Average score of reviews submitted this month
  pendingQuotesCount: number;   // Actionable quote requests
  pendingReviewsCount: number;  // Actionable unmoderated reviews
}

export interface DailyRevenuePoint {
  day: number;        // 1 to 31
  date: string;       // e.g. "2026-10-01"
  label: string;      // e.g. "Day 1"
  revenue: number;    // Revenue on that specific day
  bookings: number;   // Bookings placed on that specific day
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

export interface CurrentMonthDashboardResponseDto {
  month: string;
  kpis: CurrentMonthDashboardKpis;
  dailyRevenueChart: DailyRevenuePoint[];
  bookingStatusDistribution: BookingStatusDistribution;
  topTours: TopPerformingTour[];
  recentActivity: RecentActivityItem[];
}
