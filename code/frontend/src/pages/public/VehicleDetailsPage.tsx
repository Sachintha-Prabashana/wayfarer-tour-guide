import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PUBLIC_ROUTES } from '@/routes/routePaths';
import { useCurrency } from '@/hooks/useCurrency';
import { SeoHead } from '@/components/common/SeoHead';
import {
  usePublicVehicleTypeByIdQuery,
  usePublicVehicleTypesQuery,
} from '@/hooks/queries/useVehicleTypesQuery';
import { getVehicleTypePresentation } from '@/types/fleet';

// Modular Fleet Components
import { VehicleQuickMetrics } from '@/components/fleet/VehicleQuickMetrics';
import { VehiclePortfolio } from '@/components/fleet/VehiclePortfolio';
import { VehicleSpecCard } from '@/components/fleet/VehicleSpecCard';
import { VehicleRouteCard } from '@/components/fleet/VehicleRouteCard';
import { VehicleComparisonCard } from '@/components/fleet/VehicleComparisonCard';
import { FleetDirectBookingDrawer } from '@/components/fleet/FleetDirectBookingDrawer';

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Car,
  AlertCircle,
} from 'lucide-react';

import { useCalculateQuoteQuery } from '@/hooks/queries/usePricingQuery';
import { usePublicSettingsQuery } from '@/hooks/queries/useSettingsQuery';
import { buildWhatsAppInquiryUrl } from '@/utils/whatsapp';

export const VehicleDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { formatPrice } = useCurrency();
  const { data: publicSettings } = usePublicSettingsQuery();
  const adminPhone = publicSettings?.agencyProfile?.whatsappNumber || '+94 77 123 4567';

  const { data: vehicleType, isLoading, isError } = usePublicVehicleTypeByIdQuery(id);
  const { data: allTypes } = usePublicVehicleTypesQuery();

  // Booking Widget State
  const [isBookingDrawerOpen, setIsBookingDrawerOpen] = useState<boolean>(false);
  const [charterType, setCharterType] = useState<'multi-day' | 'airport'>('multi-day');
  const [startDate, setStartDate] = useState<string>('2026-03-15');
  const [endDate, setEndDate] = useState<string>('2026-03-22');
  const [pickupLocation, setPickupLocation] = useState<string>("Bandaranaike Int'l Airport (CMB)");
  const [childSeatAddon, setChildSeatAddon] = useState<boolean>(true);

  // Calculate rental duration in days
  const calculateDays = (): number => {
    if (!startDate || !endDate) return 1;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const daysCount = calculateDays();

  // Server-Authoritative Quote Query
  const { data: serverQuote } = useCalculateQuoteQuery(
    vehicleType
      ? {
          bookingType: 'VEHICLE_ONLY',
          vehicleTypeId: vehicleType.id,
          startDate,
          endDate,
          adultsCount: 2,
          childrenCount: 0,
          addons: childSeatAddon ? [{ code: 'CHILD_SEAT_ISOFIX', quantity: 1 }] : [],
        }
      : null,
    { enabled: !!vehicleType },
  );

  // Loading State
  if (isLoading) {
    return (
      <div className="bg-[#faf7fc] text-[#1c1924] min-h-screen py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8 animate-pulse">
          <div className="h-6 w-48 bg-slate-200 rounded" />
          <div className="h-12 w-2/3 bg-slate-200 rounded-lg" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 h-96 bg-slate-200 rounded-2xl" />
            <div className="h-96 bg-slate-200 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  // Not Found / Error State
  if (isError || !vehicleType) {
    return (
      <div className="bg-[#faf7fc] text-[#1c1924] min-h-screen flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center space-y-4 shadow-xl border border-slate-200">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-[#1F1B26]">Vehicle Category Not Found</h2>
          <p className="text-xs text-slate-500">
            The requested fleet vehicle tier does not exist or is currently inactive.
          </p>
          <div className="pt-2">
            <Link
              to={PUBLIC_ROUTES.HOME}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ca9e48] hover:bg-[#b88f3a] text-[#1c1924] text-xs font-bold transition shadow-md"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const vehicle = getVehicleTypePresentation(vehicleType);
  const totalPriceUSD = serverQuote?.breakdown?.grandTotalUSD ?? (vehicle.pricePerDayUSD * daysCount);

  const otherVehicles = (allTypes || [])
    .filter((vt) => String(vt.id) !== String(vehicleType.id))
    .map(getVehicleTypePresentation);

  const handleReserveClick = () => {
    setIsBookingDrawerOpen(true);
  };

  return (
    <div className="bg-[#faf7fc] text-[#1c1924] min-h-screen">
      <SeoHead
        title={`${vehicle.name} Private Chauffeur Charter`}
        description={`Charter our luxury ${vehicle.name} (${vehicle.categoryCode}) in Sri Lanka with dedicated English-speaking chauffeur, unlimited fuel & insurance.`}
        canonicalUrl={`/fleet/${vehicle.id}`}
        ogImage={vehicle.image}
        ogType="product"
      />
      {/* ─── 1. BREADCRUMBS & HERO SECTION ───────────────────────────────────── */}
      <div className="bg-[#faf7fc] pt-6 pb-10 border-b border-[#ede7f6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Breadcrumb Navigation */}
          <div className="flex items-center justify-between text-xs text-[#5d586c] font-medium">
            <nav className="flex items-center space-x-2">
              <Link to={PUBLIC_ROUTES.HOME} className="hover:text-[#ca9e48] transition">
                Home
              </Link>
              <span>/</span>
              <a href="/#fleet" className="hover:text-[#ca9e48] transition">
                Chauffeured Fleet
              </a>
              <span>/</span>
              <span className="text-[#1c1924] font-semibold">{vehicle.name}</span>
            </nav>

            <a
              href="/#fleet"
              className="flex items-center gap-1.5 text-xs font-bold text-[#ca9e48] hover:text-[#b88f3a] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Fleet Overview</span>
            </a>
          </div>

          {/* Hero Main Header */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#faf6eb] border border-[#f0e6cf] text-[11px] font-extrabold uppercase tracking-widest text-[#7a591e]">
                <span>•</span>
                <span>CHAUFFEURED PRIVATE FLEET</span>
                <span>·</span>
                <span>{vehicle.categoryCode}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#17151e] tracking-tight leading-tight">
                {vehicle.name}
              </h1>

              <p className="text-sm sm:text-base text-[#5d586c] leading-relaxed">
                {vehicle.subTitle}
              </p>
            </div>

            {/* SLTDA Official Badge */}
            <div className="shrink-0 self-start">
              <div className="bg-white border border-[#ede7f6] px-4 py-2.5 rounded-2xl flex items-center gap-3 shadow-xs">
                <div className="w-8 h-8 rounded-xl bg-[#faf7fc] border border-[#ede7f6] text-[#ca9e48] flex items-center justify-center font-bold text-xs">
                  LK
                </div>
                <div>
                  <span className="text-[10px] font-extrabold text-[#7a591e] uppercase tracking-wider block">
                    TOURIST BOARD VERIFIED
                  </span>
                  <span className="text-xs font-bold text-[#1c1924]">
                    SLTDA Certified Chauffeur Fleet
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 5-Column Key Performance Highlights */}
          <VehicleQuickMetrics metrics={vehicle.quickMetrics} />
        </div>
      </div>

      {/* ─── 2. MAIN CONTENT & STICKY BOOKING SECTION ────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          {/* LEFT 2 COLUMNS: Visual Showcase & Specifications */}
          <div className="lg:col-span-2 space-y-10">
            {/* Primary Hero Photo Showcase */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#ede7f6] bg-slate-900 group">
              <div className="h-80 sm:h-[420px] w-full">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Badges on Hero Image */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-xl border border-white/20 flex items-center gap-1.5">
                  <Car className="w-3.5 h-3.5 text-[#e0bd58]" />
                  <span>{vehicle.modelBadge}</span>
                </span>
                <span className="bg-slate-900/85 backdrop-blur-md text-[#e0bd58] text-xs font-bold px-3 py-1.5 rounded-xl border border-slate-700/80">
                  {vehicle.guestBadge}
                </span>
              </div>

              {/* Bottom Inclusions Bar on Image */}
              <div className="absolute bottom-0 inset-x-0 bg-linear-to-t from-black/85 via-black/40 to-transparent p-6 text-white flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-4 text-xs font-medium">
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" /> 100% Guaranteed Private
                  </span>
                  <span className="flex items-center gap-1.5 text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#e0bd58]" /> Unlimited Fuel Included
                  </span>
                </div>
                <span className="text-xs text-slate-300 italic">{vehicle.model}</span>
              </div>
            </div>

            {/* Vehicle Overview Narrative */}
            <div className="bg-white p-8 rounded-3xl border border-[#ede7f6] space-y-4 shadow-xs">
              <div className="text-xs font-extrabold uppercase tracking-widest text-[#7a591e]">
                VEHICLE OVERVIEW & CAPABILITY
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#1c1924]">
                Engineered for Island Touring in Utmost Comfort
              </h3>
              <div className="space-y-3 text-xs sm:text-sm text-[#5d586c] leading-relaxed">
                {vehicle.overviewParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Recommended Travelers Pill */}
              <div className="pt-4 border-t border-[#ede7f6] flex items-center gap-3">
                <span className="text-xs font-bold text-[#1c1924]">Best Suited For:</span>
                <span className="text-xs font-semibold bg-[#faf6eb] text-[#7a591e] px-3 py-1.5 rounded-lg border border-[#f0e6cf]">
                  {vehicle.recommendedFor}
                </span>
              </div>
            </div>

            {/* Standard Equipment & Safety Specs Grid */}
            <div className="space-y-4">
              <div className="text-xs font-extrabold uppercase tracking-widest text-[#7a591e]">
                STANDARD SPECIFICATIONS
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {vehicle.specCards.map((spec, idx) => (
                  <VehicleSpecCard key={idx} spec={spec} />
                ))}
              </div>
            </div>

            {/* Dedicated Chauffeur Profile */}
            <div className="bg-white text-[#1c1924] p-8 rounded-3xl shadow-xs border border-[#ede7f6] space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#ede7f6] pb-6">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#7a591e]">
                    PROFESSIONAL CREW
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-[#1c1924] mt-1">
                    Your Dedicated Chauffeur-Guide
                  </h3>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-[#faf6eb] border border-[#f0e6cf] text-xs font-semibold text-[#7a591e] self-start">
                  ✓ SLTDA Licensed & Insured
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0 border border-[#ede7f6] bg-[#faf7fc]">
                  <img
                    src={vehicle.chauffeur.image}
                    alt={vehicle.chauffeur.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-3">
                  <div>
                    <h4 className="text-lg font-bold text-[#1c1924]">{vehicle.chauffeur.name}</h4>
                    <p className="text-xs text-[#7a591e] font-semibold">{vehicle.chauffeur.title}</p>
                  </div>

                  <p className="text-xs sm:text-sm text-[#5d586c] leading-relaxed">
                    {vehicle.chauffeur.description}
                  </p>

                  <div className="space-y-1.5 pt-1">
                    {vehicle.chauffeur.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-[#1c1924]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#ca9e48] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Optimal Routes Recommendations */}
            <div className="space-y-4">
              <div className="text-xs font-extrabold uppercase tracking-widest text-[#7a591e]">
                RECOMMENDED ITINERARIES FOR THIS VEHICLE
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {vehicle.optimalRoutes.map((route, idx) => (
                  <VehicleRouteCard key={idx} route={route} />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT 1 COLUMN: Sticky Instant Booking / Quote Widget */}
          <div className="lg:col-span-1 lg:sticky lg:top-8 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#ede7f6] shadow-xl space-y-6">
              {/* Pricing Header */}
              <div className="space-y-1 border-b border-[#ede7f6] pb-5">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#7a591e] block">
                  ALL-INCLUSIVE DAILY RATE
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-black text-[#1c1924]">
                    {formatPrice(vehicle.pricePerDayUSD)}
                  </span>
                  <span className="text-xs text-[#5d586c] font-medium">/ per day</span>
                </div>
                <p className="text-[11px] text-emerald-700 font-semibold pt-1">
                  ✓ Fuel, Chauffeur Allowance, Highway Tolls & Taxes Included
                </p>
              </div>

              {/* Charter Configuration Form */}
              <div className="space-y-4 text-xs">
                {/* Service Type Radio */}
                <div className="space-y-1.5">
                  <label className="font-bold text-[#1c1924] block">Service Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setCharterType('multi-day')}
                      className={`p-2.5 rounded-xl border font-bold text-center transition cursor-pointer ${
                        charterType === 'multi-day'
                          ? 'bg-[#1c1924] text-white border-[#1c1924]'
                          : 'bg-[#faf7fc] text-[#5d586c] border-[#ede7f6] hover:border-[#ca9e48]'
                      }`}
                    >
                      Multi-Day Island Tour
                    </button>
                    <button
                      type="button"
                      onClick={() => setCharterType('airport')}
                      className={`p-2.5 rounded-xl border font-bold text-center transition cursor-pointer ${
                        charterType === 'airport'
                          ? 'bg-[#1c1924] text-white border-[#1c1924]'
                          : 'bg-[#faf7fc] text-[#5d586c] border-[#ede7f6] hover:border-[#ca9e48]'
                      }`}
                    >
                      Airport / Point-to-Point
                    </button>
                  </div>
                </div>

                {/* Date Selectors */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-[#1c1924] block">Start Date</label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#ca9e48]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-[#1c1924] block">End Date</label>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#ca9e48]"
                    />
                  </div>
                </div>

                {/* Pickup Location */}
                <div className="space-y-1">
                  <label className="font-bold text-[#1c1924] block">Pickup Location</label>
                  <input
                    type="text"
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    placeholder="Hotel name or Airport (CMB)"
                    className="w-full p-2.5 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs focus:outline-none focus:ring-2 focus:ring-[#ca9e48]"
                  />
                </div>

                {/* Add-on Toggle */}
                <div className="pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={childSeatAddon}
                      onChange={(e) => setChildSeatAddon(e.target.checked)}
                      className="rounded text-[#ca9e48] focus:ring-[#ca9e48]"
                    />
                    <span className="text-xs text-[#5d586c]">
                      Complimentary Infant/Child Safety Seat (ISOFIX)
                    </span>
                  </label>
                </div>
              </div>

              {/* Price Calculation Box */}
              <div className="bg-[#faf7fc] p-4 rounded-2xl border border-[#ede7f6] space-y-2">
                <div className="flex items-center justify-between text-xs text-[#7a591e]">
                  <span>Duration:</span>
                  <span className="font-bold text-[#1c1924]">{daysCount} Days</span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#7a591e]">
                  <span>Daily Rate:</span>
                  <span className="font-bold text-[#1c1924]">
                    {formatPrice(vehicle.pricePerDayUSD)}
                  </span>
                </div>
                <div className="border-t border-[#ede7f6] pt-2 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1c1924]">Estimated Charter:</span>
                  <span className="text-lg font-black text-[#1c1924]">
                    {formatPrice(totalPriceUSD)}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleReserveClick}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#ca9e48] hover:bg-[#b88f3a] text-[#1c1924] text-xs sm:text-sm font-extrabold shadow-lg shadow-[#ca9e48]/20 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Reserve This Vehicle with Chauffeur</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={buildWhatsAppInquiryUrl(adminPhone, {
                    type: 'vehicle',
                    vehicleId: vehicleType.id,
                    modelName: vehicleType.name,
                    capacity: vehicleType.capacity || 4,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#faf7fc] hover:bg-white text-[#1c1924] border border-[#ede7f6] text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>Inquire on WhatsApp Concierge</span>
                </a>
              </div>

              {/* Guarantees List */}
              <div className="border-t border-[#ede7f6] pt-4 space-y-2 text-[11px] text-[#5d586c]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Free cancellation up to 48h prior to pickup</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>No hidden fuel surcharges or highway toll fees</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Verified English-speaking Sri Lankan chauffeur</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── 3. ASYMMETRIC VISUAL PORTFOLIO SECTION ──────────────────────────── */}
      <VehiclePortfolio portfolio={vehicle.portfolio} vehicleName={vehicle.name} />

      {/* ─── 4. ALTERNATIVE FLEET COMPARISON SECTION ─────────────────────────── */}
      {otherVehicles.length > 0 && (
        <div className="bg-[#faf7fc] py-16 border-t border-[#ede7f6]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#7a591e]">
                  ALTERNATIVE TRANSPORTS
                </span>
                <h3 className="text-2xl font-serif font-bold text-[#17151e] mt-0.5">
                  Explore Other Fleet Categories
                </h3>
              </div>

              <a
                href="/#fleet"
                className="text-xs font-bold text-[#ca9e48] hover:text-[#b88f3a] transition flex items-center gap-1"
              >
                <span>View Full Fleet Comparison</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherVehicles.map((other) => (
                <VehicleComparisonCard key={other.id} vehicle={other} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ─── 5. DEDICATED DIRECT FLEET BOOKING DRAWER ─────────────────────────── */}
      <FleetDirectBookingDrawer
        isOpen={isBookingDrawerOpen}
        onClose={() => setIsBookingDrawerOpen(false)}
        vehicle={vehicle}
        bookingConfig={{
          charterType,
          startDate,
          endDate,
          daysCount,
          pickupLocation,
          childSeatAddon,
          estimatedTotalUSD: totalPriceUSD,
        }}
      />
    </div>
  );
};

export default VehicleDetailsPage;
