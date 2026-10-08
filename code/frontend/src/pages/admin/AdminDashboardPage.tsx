import React from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  CalendarCheck,
  Car,
  Star,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  MessageSquareQuote,
  Sparkles,
  Compass,
  ArrowRight,
  Loader2,
  LayoutDashboard,
} from 'lucide-react';
import { useCurrentMonthDashboardQuery } from '@/hooks/queries/useAnalyticsQuery';
import { DailyRevenueChart } from '@/components/admin/dashboard/DailyRevenueChart';
import { AdminButton } from '@/components/admin/common/AdminButton';
import { ADMIN_ROUTES } from '@/routes/routePaths';
import { useCurrency } from '@/hooks/useCurrency';

export const AdminDashboardPage: React.FC = () => {
  const { formatPrice } = useCurrency();
  const { data, isLoading, isError } = useCurrentMonthDashboardQuery();

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-[#8069bf]" />
        <p className="text-xs font-semibold text-slate-500">
          Aggregating live current-month operations & revenue data...
        </p>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="p-8 text-center rounded-3xl bg-white border border-slate-200">
        <p className="text-sm font-semibold text-rose-600">Failed to load current month analytics.</p>
      </div>
    );
  }

  const { kpis, dailyRevenueChart, bookingStatusDistribution, topTours, recentActivity } = data;

  return (
    <div className="space-y-6">
      {/* 1. Header Banner & Current Month Identifier */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/70 backdrop-blur-md p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="p-2 rounded-xl bg-[#8069BF]/15 text-[#8069BF]">
              <LayoutDashboard className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-extrabold text-[#1F1B26] font-outfit">
              Operations & Revenue Overview
            </h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#8069BF]/10 border border-[#8069BF]/20 text-[#8069BF] text-[11px] font-bold">
              <Compass className="w-3 h-3" />
              {kpis.monthName}
            </span>
          </div>
          <p className="text-xs text-[#79767D]">
            Real-time Month-to-Date (MTD) performance telemetry, chauffeur assignments, and guest feedback.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <AdminButton
            to={ADMIN_ROUTES.BOOKINGS}
            variant="outline"
            icon={<CalendarCheck className="w-3.5 h-3.5 text-[#8069BF]" />}
          >
            All Bookings
          </AdminButton>
          <AdminButton
            to={ADMIN_ROUTES.TOUR_CREATE}
            icon={<Plus className="w-4 h-4 text-white" />}
          >
            Create Tour
          </AdminButton>
        </div>
      </div>

      {/* 2. Action Required Badges (Pending Quotes & Moderation) */}
      {(kpis.pendingQuotesCount > 0 || kpis.pendingReviewsCount > 0) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {kpis.pendingQuotesCount > 0 && (
            <Link
              to={ADMIN_ROUTES.BOOKINGS}
              className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between hover:bg-amber-100/70 transition group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500 text-white font-bold">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-amber-900">
                    {kpis.pendingQuotesCount} Inquiries Awaiting Quotation
                  </h4>
                  <p className="text-[11px] text-amber-700">Review itineraries and assign chauffeurs</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-amber-700 group-hover:translate-x-1 transition-transform" />
            </Link>
          )}

          {kpis.pendingReviewsCount > 0 && (
            <Link
              to={ADMIN_ROUTES.REVIEWS}
              className="p-4 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-between hover:bg-purple-100/70 transition group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#8069bf] text-white font-bold">
                  <MessageSquareQuote className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-purple-900">
                    {kpis.pendingReviewsCount} Guest Reviews Pending Audit
                  </h4>
                  <p className="text-[11px] text-purple-700">Verify bookings and approve live publication</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-purple-700 group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </div>
      )}

      {/* 3. Four Primary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Revenue MTD */}
        <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#ece6d9] shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {kpis.monthName} Revenue
            </span>
            <div className="p-2 rounded-xl bg-[#8069bf]/10 text-[#8069bf]">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#1F1B26]">
            {formatPrice(kpis.totalRevenue.value)}
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <span
              className={`inline-flex items-center gap-0.5 font-bold px-2 py-0.5 rounded-md ${
                kpis.totalRevenue.growthPercent >= 0
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-rose-50 text-rose-700'
              }`}
            >
              {kpis.totalRevenue.growthPercent >= 0 ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {Math.abs(kpis.totalRevenue.growthPercent)}%
            </span>
            <span className="text-slate-400 text-[11px]">{kpis.totalRevenue.subLabel}</span>
          </div>
        </div>

        {/* Card 2: Confirmed Bookings MTD */}
        <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#ece6d9] shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Confirmed Journeys
            </span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <CalendarCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#1F1B26]">
            {kpis.confirmedBookings.value} Trips
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <span
              className={`inline-flex items-center gap-0.5 font-bold px-2 py-0.5 rounded-md ${
                kpis.confirmedBookings.growthPercent >= 0
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-rose-50 text-rose-700'
              }`}
            >
              {kpis.confirmedBookings.growthPercent >= 0 ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {Math.abs(kpis.confirmedBookings.growthPercent)}%
            </span>
            <span className="text-slate-400 text-[11px]">{kpis.confirmedBookings.subLabel}</span>
          </div>
        </div>

        {/* Card 3: Fleet Utilization */}
        <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#ece6d9] shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Fleet Utilization
            </span>
            <div className="p-2 rounded-xl bg-amber-50 text-[#C9A74D]">
              <Car className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#1F1B26]">
            {kpis.fleetUtilizationRate.value}%
          </div>
          <p className="text-[11px] text-slate-400 font-medium truncate">
            {kpis.fleetUtilizationRate.subLabel}
          </p>
        </div>

        {/* Card 4: Guest Rating */}
        <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#ece6d9] shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Quality Index
            </span>
            <div className="p-2 rounded-xl bg-[#C9A74D]/10 text-[#C9A74D]">
              <Star className="w-4 h-4 fill-[#C9A74D]" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#1F1B26] flex items-center gap-1.5">
            <span>{kpis.averageReviewScore.value.toFixed(2)}</span>
            <Star className="w-5 h-5 text-[#C9A74D] fill-[#C9A74D]" />
          </div>
          <p className="text-[11px] text-slate-400 font-medium truncate">
            {kpis.averageReviewScore.subLabel}
          </p>
        </div>
      </div>

      {/* 4. Chart & Status Breakdown Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <DailyRevenueChart data={dailyRevenueChart} monthName={kpis.monthName} />
        </div>

        {/* Status Distribution */}
        <div className="p-6 rounded-3xl bg-white border border-[#ece6d9] shadow-xs space-y-4">
          <h3 className="text-base font-bold text-[#1F1B26]">Monthly Booking Distribution</h3>
          <div className="space-y-3 pt-2">
            {[
              { label: 'Confirmed', count: bookingStatusDistribution.CONFIRMED, color: 'bg-emerald-500' },
              { label: 'In Progress', count: bookingStatusDistribution.IN_PROGRESS, color: 'bg-[#8069bf]' },
              { label: 'Completed', count: bookingStatusDistribution.COMPLETED, color: 'bg-blue-500' },
              { label: 'New / Quoted', count: bookingStatusDistribution.NEW + bookingStatusDistribution.QUOTED, color: 'bg-amber-500' },
              { label: 'Cancelled', count: bookingStatusDistribution.CANCELLED, color: 'bg-rose-400' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-full ${item.color}`} />
                  <span className="font-semibold text-slate-700">{item.label}</span>
                </div>
                <span className="font-bold text-[#1F1B26]">{item.count} Trips</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Bottom Two Columns: Top Tours & Real-Time Event Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Tours */}
        <div className="p-6 rounded-3xl bg-white border border-[#ece6d9] shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-[#1F1B26]">Top Packages this Month</h3>
            <Link to={ADMIN_ROUTES.TOURS} className="text-xs font-semibold text-[#8069bf] hover:underline">
              View All Tours
            </Link>
          </div>

          <div className="space-y-3">
            {topTours.map((t, idx) => (
              <div
                key={t.id}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-[#faf8f5] border border-slate-100 text-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-[#8069bf]/15 text-[#6752A5] font-extrabold flex items-center justify-center text-xs">
                    #{idx + 1}
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-800 line-clamp-1">{t.title}</h4>
                    <span className="text-[11px] text-slate-400">{t.category || 'Curated'}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-extrabold text-slate-900 block">
                    {formatPrice(t.totalRevenue)}
                  </span>
                  <span className="text-[10px] text-slate-400">{t.bookingsCount} bookings</span>
                </div>
              </div>
            ))}

            {topTours.length === 0 && (
              <p className="text-xs text-slate-400 py-4 text-center">No bookings recorded this month.</p>
            )}
          </div>
        </div>

        {/* Real-time Activity Feed */}
        <div className="p-6 rounded-3xl bg-white border border-[#ece6d9] shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-[#1F1B26]">Recent Activity (This Month)</h3>
            <span className="text-xs text-slate-400">Live Stream</span>
          </div>

          <div className="space-y-3">
            {recentActivity.map((act) => (
              <div key={act.id} className="flex items-start gap-3 p-3 rounded-2xl bg-[#faf8f5] text-xs">
                <div className="p-2 rounded-xl bg-white border border-slate-200 mt-0.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#8069bf]" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-slate-800">{act.title}</h4>
                  <p className="text-[11px] text-slate-500">{act.description}</p>
                  <span className="text-[10px] text-slate-400">
                    {new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}

            {recentActivity.length === 0 && (
              <p className="text-xs text-slate-400 py-4 text-center">No recent activity this month.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
