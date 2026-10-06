import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { ADMIN_ROUTES } from '@/routes/routePaths';
import { useCurrency } from '@/hooks/useCurrency';
import {
  Car,
  ArrowRight,
  Sparkles,
  CalendarCheck,
  MapPin,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const { formatPrice } = useCurrency();

  // Sample placeholder summary data until unified dashboard endpoint is implemented
  const sampleMetrics = [
    {
      title: 'Total Inquiries',
      value: '24',
      change: '+12% this week',
      icon: CalendarCheck,
      color: 'text-[#8069BF]',
      bgColor: 'bg-[#8069BF]/10',
    },
    {
      title: 'Active Chauffeured Fleet',
      value: '8 / 12',
      change: '4 Available in Colombo',
      icon: Car,
      color: 'text-[#C9A74D]',
      bgColor: 'bg-[#C9A74D]/10',
    },
    {
      title: 'Curated Destinations',
      value: '18',
      change: 'Heritage & Coast Active',
      icon: MapPin,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-500/10',
    },
    {
      title: 'Estimated Pipeline',
      value: formatPrice(18500),
      change: 'Bespoke Private Itineraries',
      icon: TrendingUp,
      color: 'text-[#8069BF]',
      bgColor: 'bg-[#8069BF]/10',
    },
  ];

  const sampleRecentInquiries = [
    {
      reference: 'BK-2026-001',
      guest: 'Sarah Jenkins',
      type: 'Custom Tour (10 Days)',
      destinations: 'Sigiriya, Kandy, Ella, Yala, Galle',
      vehicle: 'Luxury 4x4 SUV',
      status: 'Inquiry Received',
      date: 'Oct 12, 2026',
    },
    {
      reference: 'BK-2026-002',
      guest: 'Michael Vance',
      type: 'Custom Tour (7 Days)',
      destinations: 'Colombo, Bentota, Mirissa',
      vehicle: 'High-Roof Van',
      status: 'Quotation Sent',
      date: 'Nov 04, 2026',
    },
    {
      reference: 'BK-2026-003',
      guest: 'Elena Rostova',
      type: 'Airport Transfer',
      destinations: 'CMB Airport → Kandy Hotel',
      vehicle: 'Executive Sedan',
      status: 'Confirmed',
      date: 'Oct 28, 2026',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Operations Banner */}
      <div className="relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#1F1B26] via-[#2A2336] to-[#1F1B26] text-white border border-[#7C7296]/30 shadow-xl">
        <div className="relative z-10 space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8069BF]/30 border border-[#8069BF]/50 text-[#C9A74D] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Wayfarer Operations HQ</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome to Wayfarer Operations Desk
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 font-light">
            Monitor real-time guest inquiries, dispatch private fleet vehicles, assign certified
            tourist chauffeurs, and track Sri Lanka itineraries.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link to={ADMIN_ROUTES.BOOKINGS}>
              <Button className="bg-[#8069BF] hover:bg-[#6752A5] text-white rounded-xl text-xs font-bold shadow-md shadow-[#8069BF]/30">
                <span>Manage Live Bookings</span>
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

      {/* Notice Tag */}
      <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-900 text-xs flex items-center justify-between">
        <span className="font-medium">
          ℹ️ <strong>Dashboard Overview Mode:</strong> Displaying sample operations data. Live metrics will sync with the upcoming unified analytics endpoint.
        </span>
        <Link
          to={ADMIN_ROUTES.BOOKINGS}
          className="font-bold text-[#8069BF] hover:underline shrink-0 ml-3"
        >
          Go to Live Bookings Table →
        </Link>
      </div>

      {/* KPI Metrics Cards (Sample Data) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {sampleMetrics.map((m) => {
          const Icon = m.icon;
          return (
            <Card
              key={m.title}
              className="border border-slate-200/80 bg-white rounded-2xl p-5 shadow-xs flex items-center justify-between"
            >
              <div className="space-y-1">
                <p className="text-xs font-bold text-[#79767D] uppercase tracking-wider">
                  {m.title}
                </p>
                <p className="text-2xl font-extrabold text-[#1F1B26]">{m.value}</p>
                <p className="text-[11px] text-slate-500 font-medium">{m.change}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${m.bgColor}`}>
                <Icon className={`w-6 h-6 ${m.color}`} />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Two Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sample Recent Inquiries */}
        <Card className="lg:col-span-2 border border-slate-200/80 bg-white shadow-xs rounded-3xl">
          <CardHeader className="p-6 border-b border-slate-100 flex flex-row items-center justify-between">
            <div className="space-y-0.5">
              <CardTitle className="text-base font-extrabold text-[#1F1B26]">
                Recent Inquiries Sample
              </CardTitle>
              <p className="text-xs text-[#79767D]">
                Sample view of customer custom itinerary submissions
              </p>
            </div>
            <Link to={ADMIN_ROUTES.BOOKINGS}>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-[#8069BF] hover:bg-[#8069BF]/10 font-bold"
              >
                Open Live Pipeline
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            </Link>
          </CardHeader>

          <CardContent className="p-0 divide-y divide-slate-100">
            {sampleRecentInquiries.map((b) => (
              <div
                key={b.reference}
                className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#8069BF] bg-[#8069BF]/10 px-2 py-0.5 rounded">
                      {b.reference}
                    </span>
                    <span className="font-bold text-xs text-[#1F1B26] truncate">{b.guest}</span>
                  </div>
                  <div className="text-xs text-slate-600 truncate max-w-md">{b.destinations}</div>
                  <div className="text-[10px] text-slate-400 flex items-center gap-2">
                    <span>📅 {b.date}</span>
                    <span>•</span>
                    <span>🚗 {b.vehicle}</span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-[#8069BF]/10 text-[#8069BF] border border-[#8069BF]/20 uppercase">
                    {b.status}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Operations Links */}
        <div className="space-y-4">
          <Card className="border border-slate-200/80 bg-white shadow-xs rounded-3xl p-6 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#1F1B26] flex items-center gap-2 border-b border-slate-100 pb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Operations Modules</span>
            </h3>

            <div className="space-y-2 text-xs">
              <Link
                to={ADMIN_ROUTES.BOOKINGS}
                className="p-3 rounded-xl bg-slate-50 hover:bg-[#8069BF]/10 border border-slate-200/60 hover:border-[#8069BF]/30 transition flex items-center justify-between text-[#1F1B26] font-semibold"
              >
                <span>Bookings & Inquiries Pipeline</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#8069BF]" />
              </Link>
              <Link
                to={ADMIN_ROUTES.FLEET}
                className="p-3 rounded-xl bg-slate-50 hover:bg-[#8069BF]/10 border border-slate-200/60 hover:border-[#8069BF]/30 transition flex items-center justify-between text-[#1F1B26] font-semibold"
              >
                <span>Vehicle Fleet Catalog</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#8069BF]" />
              </Link>
              <Link
                to={ADMIN_ROUTES.DRIVERS}
                className="p-3 rounded-xl bg-slate-50 hover:bg-[#8069BF]/10 border border-slate-200/60 hover:border-[#8069BF]/30 transition flex items-center justify-between text-[#1F1B26] font-semibold"
              >
                <span>Tourist Chauffeur Drivers</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#8069BF]" />
              </Link>
              <Link
                to={ADMIN_ROUTES.DESTINATIONS}
                className="p-3 rounded-xl bg-slate-50 hover:bg-[#8069BF]/10 border border-slate-200/60 hover:border-[#8069BF]/30 transition flex items-center justify-between text-[#1F1B26] font-semibold"
              >
                <span>Destinations Management</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#8069BF]" />
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
