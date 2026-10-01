import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookingsMetricsCards } from '@/components/admin/bookings/BookingsMetricsCards';
import { BookingStatusBadge } from '@/components/admin/bookings/BookingStatusBadge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { ADMIN_ROUTES } from '@/routes/routePaths';
import { bookingService } from '@/services/bookingService';
import { useCurrency } from '@/hooks/useCurrency';
import type { BookingItem } from '@/types/booking';
import { Car, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const { formatPrice } = useCurrency();
  const [bookings, setBookings] = useState<BookingItem[]>(() => bookingService.getAllBookings());

  useEffect(() => {
    const unsub = bookingService.subscribe(() => {
      setBookings(bookingService.getAllBookings());
    });
    return () => unsub();
  }, []);

  const recentBookings = bookings.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#1F1B26] via-[#2A2336] to-[#1F1B26] text-white border border-[#7C7296]/30 shadow-xl">
        <div className="relative z-10 space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8069BF]/30 border border-[#8069BF]/50 text-[#C9A74D] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Wayfarer Tour Operations HQ</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-outfit">
            Welcome to Wayfarer Operations Desk
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 font-light">
            Monitor real-time guest inquiries, dispatch private fleet vehicles, assign certified
            tourist chauffeurs, and track high-tier Sri Lanka itineraries.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link to={ADMIN_ROUTES.BOOKINGS}>
              <Button className="bg-[#8069BF] hover:bg-[#6752A5] text-white rounded-xl text-xs font-bold shadow-md shadow-[#8069BF]/30">
                <span>Manage Bookings & Inquiries</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            </Link>
            <Link to={ADMIN_ROUTES.FLEET}>
              <Button
                variant="outline"
                className="text-white border-white/20 hover:bg-white/10 rounded-xl text-xs font-semibold"
              >
                <Car className="w-3.5 h-3.5 mr-1.5 text-[#C9A74D]" />
                <span>View Fleet Status</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* Ambient background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#8069BF]/15 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* KPI Metrics */}
      <BookingsMetricsCards bookings={bookings} />

      {/* Two Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Inquiries and Bookings */}
        <Card className="lg:col-span-2 border border-slate-200/80 bg-white shadow-xs rounded-3xl">
          <CardHeader className="p-6 border-b border-slate-100 flex flex-row items-center justify-between">
            <div className="space-y-0.5">
              <CardTitle className="text-base font-extrabold text-[#1F1B26]">
                Recent Inquiries & Bookings
              </CardTitle>
              <p className="text-xs text-[#79767D]">
                Latest itinerary submissions and concierge requests
              </p>
            </div>
            <Link to={ADMIN_ROUTES.BOOKINGS}>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-[#8069BF] hover:bg-[#8069BF]/10 font-bold"
              >
                View All ({bookings.length})
                <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </Link>
          </CardHeader>

          <CardContent className="p-0 divide-y divide-slate-100">
            {recentBookings.map((b) => (
              <div
                key={b.id}
                className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#8069BF] bg-[#8069BF]/10 px-2 py-0.5 rounded">
                      {b.referenceId}
                    </span>
                    <span className="font-bold text-xs text-[#1F1B26] truncate">
                      {b.customerName}
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 truncate max-w-md">{b.tourTitle}</div>
                  <div className="text-[10px] text-slate-400 flex items-center gap-2">
                    <span>
                      📅 {b.startDate} ({b.durationDays}d)
                    </span>
                    <span>•</span>
                    <span>👥 {b.adultsCount} Guests</span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <span className="font-extrabold text-xs text-[#1F1B26]">
                    {formatPrice(b.quotedPriceUSD)}
                  </span>
                  <BookingStatusBadge status={b.status} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Operations Actions & SLTDA Compliance */}
        <div className="space-y-6">
          <Card className="border border-slate-200/80 bg-white shadow-xs rounded-3xl p-6 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#1F1B26] flex items-center gap-2 border-b border-slate-100 pb-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Operations Compliance</span>
            </h3>

            <div className="space-y-2.5 text-xs text-slate-600">
              <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/60 text-emerald-900 flex items-center justify-between">
                <span>SLTDA Tour Guide Permits</span>
                <span className="font-extrabold text-emerald-700">100% Active</span>
              </div>
              <div className="p-3 rounded-xl bg-[#8069BF]/10 border border-[#8069BF]/20 text-[#6752A5] flex items-center justify-between">
                <span>Chauffeured Fleet Insurance</span>
                <span className="font-extrabold text-[#8069BF]">Verified VIP</span>
              </div>
            </div>

            <div className="pt-2">
              <Link to={ADMIN_ROUTES.BOOKINGS}>
                <Button className="w-full bg-[#1F1B26] hover:bg-slate-800 text-white rounded-xl text-xs font-bold py-3">
                  Open Booking Pipeline
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
