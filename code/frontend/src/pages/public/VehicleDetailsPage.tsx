import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getFleetVehicleById, FLEET_DATA, type FleetVehicle } from '@/data/fleetData';
import { PUBLIC_ROUTES } from '@/routes/routePaths';
import { useCurrency } from '@/hooks/useCurrency';
import { SeoHead } from '@/components/common/SeoHead';

// Modular Fleet Components
import { VehicleQuickMetrics } from '@/components/fleet/VehicleQuickMetrics';
import { VehiclePortfolio } from '@/components/fleet/VehiclePortfolio';
import { VehicleSpecCard } from '@/components/fleet/VehicleSpecCard';
import { VehicleRouteCard } from '@/components/fleet/VehicleRouteCard';
import { VehicleComparisonCard } from '@/components/fleet/VehicleComparisonCard';

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';

export const VehicleDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();

  // Find vehicle by ID or fallback to first vehicle
  const vehicle: FleetVehicle = getFleetVehicleById(id || '') || FLEET_DATA[0];

  // Booking Widget State
  const [charterType, setCharterType] = useState<'multi-day' | 'airport'>('multi-day');
  const [startDate, setStartDate] = useState<string>('2026-03-15');
  const [endDate, setEndDate] = useState<string>('2026-03-22');
  const [pickupLocation, setPickupLocation] = useState<string>('Bandaranaike Int\'l Airport (CMB)');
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
  const totalPriceUSD = vehicle.pricePerDayUSD * daysCount;

  const handleReserveClick = () => {
    navigate(PUBLIC_ROUTES.QUOTE_REQUEST, {
      state: {
        selectedVehicleId: vehicle.id,
        vehicleName: vehicle.name,
        charterType,
        startDate,
        endDate,
        daysCount,
        pickupLocation,
        estimatedTotal: totalPriceUSD,
      },
    });
  };

  return (
    <div className="bg-[#faf8f5] text-[#1c1924] min-h-screen">
      <SeoHead
        title={`${vehicle.name} Private Chauffeur Charter`}
        description={`Charter our luxury ${vehicle.name} (${vehicle.categoryCode}) in Sri Lanka with dedicated English-speaking chauffeur, unlimited fuel & insurance.`}
        canonicalUrl={`/fleet/${vehicle.id}`}
        ogImage={vehicle.image}
        ogType="product"
      />
      {/* ─── 1. BREADCRUMBS & HERO SECTION ───────────────────────────────────── */}
      <div className="bg-[#faf8f5] pt-6 pb-10 border-b border-[#ece6d9]">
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
              className="flex items-center gap-1.5 text-xs font-bold text-[#1c3829] hover:text-[#ca9e48] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Fleet Overview</span>
            </a>
          </div>

          {/* Hero Main Header */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4ebd0] border border-[#e6d7a8] text-[11px] font-extrabold uppercase tracking-widest text-[#7a591e]">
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
              <div className="bg-white px-4 py-3 rounded-2xl border border-[#e8e2d5] shadow-xs flex items-center gap-2.5 text-xs text-[#1c3829] font-bold">
                <CheckCircle2 className="w-4 h-4 text-[#ca9e48] shrink-0" />
                <span>Official SLTDA Licensed Chauffeur & Carrier</span>
              </div>
            </div>
          </div>

          {/* Quick Metrics Component */}
          <VehicleQuickMetrics metrics={vehicle.quickMetrics} />
        </div>
      </div>

      {/* ─── 2. VISUAL FLEET PORTFOLIO COMPONENT ─── */}
      <VehiclePortfolio portfolio={vehicle.portfolio} vehicleName={vehicle.name} />

      {/* ─── 3. TWO-COLUMN MAIN CONTENT (Overview + Specs & Sticky Booking Widget) ─── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          {/* Left Column (2/3 width) - Overview & Specifications */}
          <div className="lg:col-span-2 space-y-10">
            {/* Overview Copy Section */}
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#7a591e]">
                THE WAYFARER STANDARD
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#17151e]">
                Curated for the Mountain Switchbacks of Ceylon
              </h3>
              <div className="space-y-3 text-sm text-[#4a453e] leading-relaxed">
                {vehicle.overviewParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            {/* Technical & Comfort Specifications Grid */}
            <div className="space-y-6 pt-4 border-t border-[#ece6d9]">
              <div className="flex items-center justify-between">
                <h4 className="text-xl font-serif font-bold text-[#17151e]">
                  Technical & Comfort Specifications
                </h4>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#1c3829] bg-[#e4ede6] border border-[#cbe0d0] px-3 py-1 rounded-md">
                  {vehicle.modelBadge}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {vehicle.specCards.map((spec, idx) => (
                  <VehicleSpecCard key={idx} spec={spec} />
                ))}
              </div>
            </div>

            {/* ─── 4. THE HUMAN ELEMENT (Chauffeur Showcase Card) ─── */}
            <div className="bg-white rounded-2xl border border-[#e8e2d5] p-6 sm:p-8 space-y-6 shadow-xs">
              <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                <div className="relative w-full sm:w-44 h-48 rounded-xl overflow-hidden shrink-0 border border-slate-200">
                  <img
                    src={vehicle.chauffeur.image}
                    alt={vehicle.chauffeur.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-[#1c3829] text-white text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded">
                    CHAUFFEUR GUIDE CERTIFIED
                  </div>
                </div>

                <div className="space-y-3">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#7a591e]">
                    THE HUMAN ELEMENT
                  </span>
                  <h4 className="text-xl font-serif font-bold text-[#17151e]">
                    Not Just a Driver — Your Island Navigator
                  </h4>
                  <p className="text-xs text-[#5d586c] leading-relaxed">
                    {vehicle.chauffeur.description}
                  </p>

                  <div className="flex flex-wrap gap-4 pt-1">
                    {vehicle.chauffeur.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-xs font-bold text-[#1c3829]">
                        <CheckCircle2 className="w-4 h-4 text-[#ca9e48]" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ─── 5. COMPREHENSIVE INCLUSIONS ─── */}
            <div className="bg-white rounded-2xl border border-[#e8e2d5] p-6 sm:p-8 space-y-6 shadow-xs">
              <div>
                <h4 className="text-xl font-serif font-bold text-[#17151e]">
                  Comprehensive Inclusions & Operational Guarantees
                </h4>
                <p className="text-xs text-[#5d586c] mt-1">
                  Wayfarer operates with zero hidden charges. Our daily charter price covers all operational and personnel aspects of your transit.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {vehicle.inclusions.map((inclusion, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-[#2c2823]">
                    <CheckCircle2 className="w-4 h-4 text-[#ca9e48] shrink-0 mt-0.5" />
                    <span>{inclusion}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ─── 6. OPTIMAL TOPOGRAPHY ─── */}
            <div className="space-y-4 pt-4 border-t border-[#ece6d9]">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#7a591e]">
                  OPTIMAL TOPOGRAPHY
                </span>
                <h4 className="text-2xl font-serif font-bold text-[#17151e] mt-0.5">
                  Curated Routes Tailored for {vehicle.category === 'suv' ? '4WD' : vehicle.name}
                </h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {vehicle.optimalRoutes.map((route, idx) => (
                  <VehicleRouteCard key={idx} route={route} />
                ))}
              </div>
            </div>

          </div>

          {/* ─── Right Column (1/3 width) - Sticky Interactive Booking Card ─── */}
          <div className="lg:col-span-1 sticky top-6 space-y-6">
            <div className="bg-white rounded-3xl border border-[#e8e2d5] p-6 sm:p-7 shadow-xl space-y-6">
              
              {/* Daily Rate & Title */}
              <div className="border-b border-[#f0ece1] pb-5">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-[#17151e]">
                    {formatPrice(vehicle.pricePerDayUSD)}
                  </span>
                  <span className="text-xs text-[#5d586c] font-medium">/ day (all-inclusive)</span>
                </div>
                <p className="text-xs text-[#7e768a] mt-1">
                  Vehicle, private chauffeur guide, fuel & expressway tolls included
                </p>
              </div>

              {/* Charter Type Tabs */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#1c1924] block">Charter Type</label>
                <div className="bg-[#f5f0e6] p-1 rounded-xl border border-[#e8e2d5] flex items-center">
                  <button
                    type="button"
                    onClick={() => setCharterType('multi-day')}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                      charterType === 'multi-day'
                        ? 'bg-[#1c3829] text-white shadow-xs'
                        : 'text-[#5d586c] hover:text-[#1c1924]'
                    }`}
                  >
                    Multi-Day Tour
                  </button>
                  <button
                    type="button"
                    onClick={() => setCharterType('airport')}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                      charterType === 'airport'
                        ? 'bg-[#1c3829] text-white shadow-xs'
                        : 'text-[#5d586c] hover:text-[#1c1924]'
                    }`}
                  >
                    Airport Transfer
                  </button>
                </div>
              </div>

              {/* Start & End Date Inputs */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#1c1924] mb-1 block">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-[#faf8f5] border border-[#e8e2d5] rounded-xl px-3 py-2 text-xs font-medium text-[#1c1924] outline-none focus:border-[#ca9e48]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#1c1924] mb-1 block">End Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full bg-[#faf8f5] border border-[#e8e2d5] rounded-xl px-3 py-2 text-xs font-medium text-[#1c1924] outline-none focus:border-[#ca9e48]"
                  />
                </div>
              </div>

              {/* Pickup Location Select */}
              <div>
                <label className="text-xs font-bold text-[#1c1924] mb-1 block">Pickup Location</label>
                <select
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className="w-full bg-[#faf8f5] border border-[#e8e2d5] rounded-xl px-3 py-2.5 text-xs font-medium text-[#1c1924] outline-none focus:border-[#ca9e48]"
                >
                  <option>Bandaranaike Int'l Airport (CMB)</option>
                  <option>Colombo City / Mount Lavinia Hotel</option>
                  <option>Kandy Cultural Center Hotel</option>
                  <option>Galle Fort / Mirissa Resort</option>
                  <option>Custom Villa / Private Residence</option>
                </select>
              </div>

              {/* Add-on Checkbox */}
              <div className="bg-[#faf8f5] p-3 rounded-xl border border-[#e8e2d5] flex items-center justify-between">
                <label className="flex items-center gap-2 text-xs font-medium text-[#1c1924] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={childSeatAddon}
                    onChange={(e) => setChildSeatAddon(e.target.checked)}
                    className="accent-[#ca9e48] rounded"
                  />
                  <span>Britax Child Safety Seat</span>
                </label>
                <span className="text-[10px] font-bold text-[#1c3829] bg-[#e4ede6] px-2 py-0.5 rounded">
                  Complimentary
                </span>
              </div>

              {/* Dynamic Price Breakdown */}
              <div className="space-y-2.5 pt-2 border-t border-[#f0ece1] text-xs">
                <div className="flex justify-between text-[#5d586c]">
                  <span>Charter ({daysCount} {daysCount === 1 ? 'Day' : 'Days'} @ {formatPrice(vehicle.pricePerDayUSD)}/day)</span>
                  <span className="font-semibold text-[#1c1924]">{formatPrice(totalPriceUSD)}</span>
                </div>
                <div className="flex justify-between text-[#5d586c]">
                  <span>Chauffeur Meals & Lodging</span>
                  <span className="font-bold text-[#1c3829]">Included</span>
                </div>
                <div className="flex justify-between text-[#5d586c]">
                  <span>Expressway Tolls & Fuel</span>
                  <span className="font-bold text-[#1c3829]">Included</span>
                </div>
                <div className="flex justify-between text-[#5d586c]">
                  <span>Unlimited 5G Wi-Fi & Coconuts</span>
                  <span className="font-bold text-[#1c3829]">Included</span>
                </div>
              </div>

              {/* Total Estimated Price */}
              <div className="pt-3 border-t border-[#1c1924]/10 flex items-baseline justify-between">
                <span className="text-sm font-bold text-[#1c1924]">Total Estimated</span>
                <span className="text-2xl font-extrabold text-[#17151e]">
                  {formatPrice(totalPriceUSD)}
                </span>
              </div>

              {/* Primary Action Button */}
              <button
                type="button"
                onClick={handleReserveClick}
                className="w-full bg-[#ca9e48] hover:bg-[#b88f3a] active:scale-[0.99] text-[#1c3829] font-bold text-xs py-4 rounded-xl shadow-md shadow-amber-900/10 flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <span>Reserve This Vehicle</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Secondary Action */}
              <Link
                to={PUBLIC_ROUTES.CUSTOM_TOUR}
                className="w-full border border-[#e8e2d5] hover:bg-[#faf8f5] text-[#1c1924] font-bold text-xs py-3 rounded-xl flex items-center justify-center transition"
              >
                Add to Custom Tour Planner
              </Link>

              {/* WhatsApp Dispatch Help Box */}
              <div className="p-4 rounded-2xl bg-[#faf6eb] border border-[#f0e6cf] text-xs space-y-2">
                <p className="font-bold text-[#7a591e] flex items-center gap-1.5">
                  <MessageCircle className="w-4 h-4 text-[#ca9e48]" />
                  <span>Need Baggage or Route Clarification?</span>
                </p>
                <p className="text-[#5d586c] text-[11px] leading-relaxed">
                  Connect with Senior Island Dispatch directly on WhatsApp for real-time luggage dimension checks or tailored transit advice.
                </p>
                <a
                  href="https://wa.me/94112345678"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#1c3829] hover:underline flex items-center gap-1 mt-1 text-[11px]"
                >
                  <span>Chat with Dispatch: +94 11 234 5678</span>
                  <ArrowRight className="w-3 h-3 text-[#ca9e48]" />
                </a>
              </div>

              {/* Free Cancellation Guarantee */}
              <div className="text-center space-y-1 pt-1">
                <p className="text-[11px] text-[#7e768a]">
                  🛡️ Free cancellation up to 72 hours prior to arrival
                </p>
                <p className="text-[10px] text-[#9b94a8]">
                  SLTDA Registered Luxury Fleet Operator · Lic. TA/2022/419
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* ─── 7. ALTERNATIVE TRANSPORTS SECTION ───────────────────────────────── */}
      <div className="bg-[#faf7fc] py-16 border-t border-[#ece6d9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center justify-between">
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
              className="text-xs font-bold text-[#1c3829] hover:text-[#ca9e48] transition flex items-center gap-1"
            >
              <span>View Full Fleet Comparison</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FLEET_DATA.filter((v) => v.id !== vehicle.id).map((other) => (
              <VehicleComparisonCard key={other.id} vehicle={other} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetailsPage;
