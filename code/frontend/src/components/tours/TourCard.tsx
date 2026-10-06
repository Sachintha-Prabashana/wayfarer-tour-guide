import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Clock, Star, MapPin, Check, Eye, ArrowRight, Car, CalendarCheck } from 'lucide-react';
import type { TourPackage, VehicleCompatibilityType } from '@/types/tour';
import { useCurrency } from '@/hooks/useCurrency';
import { PUBLIC_ROUTES, buildTourDetailPath } from '@/routes/routePaths';

interface TourCardProps {
  tour: TourPackage;
  imageSrc: string;
}

export const TourCard: React.FC<TourCardProps> = ({ tour, imageSrc }) => {
  const { formatPrice } = useCurrency();
  const navigate = useNavigate();

  const getBadgeStyle = (badge?: string) => {
    switch (badge?.toLowerCase()) {
      case 'best seller':
        return 'bg-amber-500 text-slate-950 font-bold';
      case 'wildlife tour':
        return 'bg-[#1b3829] text-emerald-300 font-semibold';
      case 'day tour':
        return 'bg-blue-600 text-white font-semibold';
      case 'signature':
      case 'signature grand':
        return 'bg-purple-900 text-purple-200 font-bold';
      case 'honeymoon special':
        return 'bg-rose-500 text-white font-semibold';
      case 'family favorite':
        return 'bg-teal-600 text-white font-semibold';
      default:
        return 'bg-slate-900/80 text-white font-medium';
    }
  };

  const vehicleIconMap: Record<VehicleCompatibilityType, string> = {
    Sedan: '🚗 Sedan',
    SUV: '🚙 SUV',
    Van: '🚐 Van',
    'Mini-coach': '🚌 Coach',
  };

  const handleBookNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Navigate to Custom Tour / Quote Request page with selected tour context
    navigate(PUBLIC_ROUTES.QUOTE_REQUEST, { state: { tourId: tour.id, tourTitle: tour.title } });
  };

  const tourPath = buildTourDetailPath(tour.slug || String(tour.id));
  const displayPrice = Number(tour.basePrice ?? tour.priceUSD ?? 0);

  return (
    <div className="group rounded-3xl bg-white border border-[#e5dfeb]/90 overflow-hidden shadow-xs hover:shadow-xl hover:shadow-slate-950/8 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1">
      {/* Image & Badges Container */}
      <Link
        to={tourPath}
        className="relative aspect-[16/10] overflow-hidden bg-slate-100 block"
      >
        <img
          src={imageSrc}
          alt={tour.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          {/* Badge (e.g. Best Seller, Wildlife Tour, Day Tour) */}
          {tour.badge ? (
            <span
              className={`px-3 py-1 rounded-full text-[11px] uppercase tracking-wider shadow-xs backdrop-blur-md ${getBadgeStyle(tour.badge)}`}
            >
              {tour.badge}
            </span>
          ) : (
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-[#1b3829] shadow-xs backdrop-blur-md capitalize">
              {tour.category}
            </span>
          )}

          {tour.featured && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#ca9e48] text-[#1b3829] shadow-xs uppercase tracking-wider">
              Featured
            </span>
          )}
        </div>

        {/* Bottom Image Overlay: Duration & Star Rating */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white text-xs">
          <div className="flex items-center gap-1.5 font-medium bg-slate-950/70 px-2.5 py-1 rounded-lg backdrop-blur-md">
            <Clock className="w-3.5 h-3.5 text-[#ca9e48]" />
            <span>
              {(tour.durationDays || 1) === 1
                ? '1 Day Tour'
                : `${tour.durationDays || 1} Days / ${(tour.durationDays || 1) - 1} Nights`}
            </span>
          </div>

          <div className="flex items-center gap-1 bg-slate-950/70 px-2.5 py-1 rounded-lg backdrop-blur-md font-bold">
            <Star className="w-3.5 h-3.5 text-[#ca9e48] fill-[#ca9e48]" />
            <span>{(tour.rating || 5.0).toFixed(2)}</span>
            <span className="text-slate-300 font-normal">({tour.reviewsCount || 0})</span>
          </div>
        </div>
      </Link>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        {/* Title & Subtitle */}
        <div className="space-y-1.5">
          <Link to={buildTourDetailPath(String(tour.id))} className="block">
            <h3 className="font-bold text-lg sm:text-xl text-slate-900 group-hover:text-[#1b3829] transition-colors line-clamp-1">
              {tour.title}
            </h3>
          </Link>
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed font-light">
            {tour.subtitle}
          </p>
        </div>

        {/* Key Destinations / Route Highlights */}
        {tour.destinations && tour.destinations.length > 0 && (
          <div className="flex items-center gap-1.5 text-[11px] text-slate-600 bg-[#faf8f5] px-3 py-2 rounded-xl border border-slate-100">
            <MapPin className="w-3.5 h-3.5 text-[#ca9e48] shrink-0" />
            <span className="truncate font-medium">{tour.destinations.join(' • ')}</span>
          </div>
        )}

        {/* Highlights List */}
        {tour.highlights && (
          <div className="space-y-1 pt-1">
            {tour.highlights.slice(0, 2).map((highlight, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
                <Check className="w-3.5 h-3.5 text-[#ca9e48] shrink-0 mt-0.5" />
                <span className="line-clamp-1">{highlight}</span>
              </div>
            ))}
          </div>
        )}

        {/* Vehicle Compatibility Badges */}
        {tour.supportedVehicles && tour.supportedVehicles.length > 0 && (
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span className="flex items-center gap-1 font-semibold text-slate-400">
              <Car className="w-3 h-3 text-[#ca9e48]" />
              Vehicles:
            </span>
            <div className="flex flex-wrap gap-1">
              {tour.supportedVehicles.map((v) => (
                <span
                  key={v}
                  className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-medium"
                >
                  {vehicleIconMap[v] || v}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Card Footer: Pricing Preview & Call-to-Action Buttons */}
        <div className="pt-4 border-t border-slate-100 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">
                From per person
              </span>
              <div className="text-xl sm:text-2xl font-extrabold text-[#1b3829] tracking-tight">
                {formatPrice(displayPrice)}
              </div>
            </div>

            {/* Eye Icon Link Navigating to Tour Details */}
            <Link
              to={tourPath}
              className="p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:text-[#8069bf] hover:bg-slate-50 transition cursor-pointer"
              title="View Tour Details"
              aria-label="View Tour Details"
            >
              <Eye className="w-4 h-4" />
            </Link>
          </div>

          {/* Dual Action Buttons: View Details & Book Now */}
          <div className="grid grid-cols-2 gap-2">
            <Link
              to={tourPath}
              className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl border border-slate-300 text-slate-800 text-xs font-semibold hover:bg-slate-100 transition cursor-pointer"
            >
              <span>View Details</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
            </Link>

            <button
              type="button"
              onClick={handleBookNow}
              className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl bg-[#ca9e48] hover:bg-[#b88f3a] text-[#1b3829] text-xs font-bold shadow-xs hover:shadow transition-all cursor-pointer"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>Book Now</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
