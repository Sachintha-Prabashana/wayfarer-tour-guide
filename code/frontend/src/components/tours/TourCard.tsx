import React from 'react'
import { Link } from 'react-router-dom'
import { Clock, Star, MapPin, Check, Eye, ArrowRight } from 'lucide-react'
import type { TourPackage } from '@/data/toursData'
import { useCurrency } from '@/hooks/useCurrency'
import { buildTourDetailPath } from '@/routes/routePaths'

interface TourCardProps {
  tour: TourPackage
  imageSrc: string
  onQuickView: (tour: TourPackage) => void
}

export const TourCard: React.FC<TourCardProps> = ({ tour, imageSrc, onQuickView }) => {
  const { formatPrice } = useCurrency()

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'cultural':
        return 'Cultural Heritage'
      case 'adventure':
        return 'Highland Adventure'
      case 'wildlife':
        return 'Wildlife & Safari'
      case 'beach':
        return 'Coastal Retreat'
      case 'luxury':
        return 'Signature Luxury'
      default:
        return 'Curated Journey'
    }
  }

  return (
    <div className="group rounded-3xl bg-white border border-[#e5dfeb]/80 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-slate-950/8 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1">
      {/* Top Image Section */}
      <Link to={buildTourDetailPath(tour.id)} className="relative aspect-[16/10] overflow-hidden bg-slate-100 block">
        <img
          src={imageSrc}
          alt={tour.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-[#1b3829] shadow-xs backdrop-blur-md">
            {getCategoryLabel(tour.category)}
          </span>
          {tour.featured && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#ca9e48] text-[#1b3829] shadow-xs uppercase tracking-wider">
              Featured
            </span>
          )}
        </div>

        {/* Bottom Image Overlay Details */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white text-xs">
          <div className="flex items-center gap-1.5 font-medium bg-slate-950/60 px-2.5 py-1 rounded-lg backdrop-blur-md">
            <Clock className="w-3.5 h-3.5 text-[#ca9e48]" />
            <span>{tour.durationDays} Days / {tour.durationDays - 1} Nights</span>
          </div>

          <div className="flex items-center gap-1 bg-slate-950/60 px-2.5 py-1 rounded-lg backdrop-blur-md font-bold">
            <Star className="w-3.5 h-3.5 text-[#ca9e48] fill-[#ca9e48]" />
            <span>{tour.rating.toFixed(2)}</span>
            <span className="text-slate-300 font-normal">({tour.reviewsCount})</span>
          </div>
        </div>
      </Link>

      {/* Content Section */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <Link to={buildTourDetailPath(tour.id)} className="block">
            <h3 className="font-bold text-lg sm:text-xl text-slate-900 group-hover:text-[#1b3829] transition-colors line-clamp-1">
              {tour.title}
            </h3>
          </Link>
          <p className="text-xs sm:text-sm text-slate-500 line-clamp-2 leading-relaxed font-light">
            {tour.subtitle}
          </p>
        </div>

        {/* Key Highlights Bullet Pills */}
        <div className="space-y-1.5 pt-1">
          {tour.highlights.slice(0, 2).map((highlight, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
              <Check className="w-3.5 h-3.5 text-[#ca9e48] shrink-0 mt-0.5" />
              <span className="line-clamp-1">{highlight}</span>
            </div>
          ))}
        </div>

        {/* Route Waypoints Mini Tag */}
        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 bg-[#faf8f5] px-3 py-2 rounded-xl border border-slate-100">
          <MapPin className="w-3.5 h-3.5 text-[#ca9e48] shrink-0" />
          <span className="truncate">
            {tour.itinerary.slice(0, 3).map((item) => item.title.split('&')[0].trim()).join(' → ')}
          </span>
        </div>

        {/* Card Footer: Live Converted Pricing & Action Buttons */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
              From per person
            </div>
            <div className="text-xl sm:text-2xl font-bold text-[#1b3829] tracking-tight">
              {formatPrice(tour.priceUSD)}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onQuickView(tour)}
              className="p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:text-slate-950 hover:bg-slate-50 transition cursor-pointer"
              title="Quick Itinerary View"
              aria-label="Quick View"
            >
              <Eye className="w-4 h-4" />
            </button>

            <Link
              to={buildTourDetailPath(tour.id)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#ca9e48] hover:bg-[#b88f3a] text-[#1b3829] text-xs font-semibold shadow-xs hover:shadow transition-all"
            >
              <span>Explore</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
