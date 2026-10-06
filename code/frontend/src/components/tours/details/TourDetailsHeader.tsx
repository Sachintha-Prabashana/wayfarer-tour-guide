import React from 'react';
import { Link } from 'react-router-dom';
import { PUBLIC_ROUTES } from '@/routes/routePaths';
import { Clock, ShieldCheck, ArrowLeft, Star, MapPin, Share2, Heart, Sparkles } from 'lucide-react';
import type { TourPackage } from '@/types/tour';

interface TourDetailsHeaderProps {
  tour: TourPackage;
}

export const TourDetailsHeader: React.FC<TourDetailsHeaderProps> = ({ tour }) => {
  const categoryLabel =
    tour.categoryLabel ||
    (tour.tourType ? `${tour.tourType} Tour` : 'Signature Journey');
  const durationNights =
    tour.durationNights ?? Math.max(0, (tour.durationDays || 1) - 1);

  const hasReviews = typeof tour.reviewsCount === 'number' && tour.reviewsCount > 0;

  return (
    <div className="space-y-4 pb-6 border-b border-[#ece6d9]">
      {/* Top Navigation & Breadcrumbs */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#5d586c]">
        <nav className="flex items-center space-x-2 font-medium">
          <Link to={PUBLIC_ROUTES.HOME} className="hover:text-[#8069bf] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to={PUBLIC_ROUTES.TOURS} className="hover:text-[#8069bf] transition-colors">
            Curated Itineraries
          </Link>
          <span>/</span>
          <span className="text-[#1F1B26] font-semibold truncate max-w-[200px] sm:max-w-xs">
            {tour.title}
          </span>
        </nav>

        <div className="flex items-center space-x-3">
          <Link
            to={PUBLIC_ROUTES.TOURS}
            className="inline-flex items-center gap-1.5 font-bold text-[#1b3829] hover:text-[#8069bf] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Packages</span>
          </Link>
        </div>
      </div>

      {/* Badges & Meta Row */}
      <div className="flex flex-wrap items-center gap-2.5 pt-2">
        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#8069bf]/15 text-[#6752A5] border border-[#8069bf]/25">
          {categoryLabel}
        </span>
        {tour.durationDays !== undefined && tour.durationDays > 0 && (
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#1F1B26] text-white flex items-center gap-1.5 shadow-xs">
            <Clock className="w-3.5 h-3.5 text-[#C9A74D]" />
            <span>
              {tour.durationDays} Days / {durationNights} Nights
            </span>
          </span>
        )}
        {tour.badge && (
          <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#C9A74D]/20 text-[#9e7d2e] border border-[#C9A74D]/40 uppercase tracking-widest">
            ★ {tour.badge}
          </span>
        )}
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#1b3829]/10 text-[#1b3829] border border-[#1b3829]/20 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-[#1b3829]" />
          <span>100% Private Chauffeured</span>
        </span>
      </div>

      {/* Main Heading & Subtitle */}
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#1F1B26] tracking-tight leading-tight font-serif">
          {tour.title}
        </h1>
        {tour.subtitle && (
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
            {tour.subtitle}
          </p>
        )}
      </div>

      {/* Rating & Route Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <div className="flex items-center gap-4 text-xs sm:text-sm">
          <div className="flex items-center gap-1.5 font-bold text-[#1F1B26] bg-white px-3 py-1.5 rounded-xl border border-slate-200/80 shadow-2xs">
            {hasReviews ? (
              <>
                <Star className="w-4 h-4 text-[#C9A74D] fill-[#C9A74D]" />
                <span>{(tour.rating || 5.0).toFixed(2)}</span>
                <span className="text-slate-400 font-normal">
                  ({tour.reviewsCount} verified guest reviews)
                </span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-[#8069bf]" />
                <span className="text-slate-700 font-semibold">Curated New Journey</span>
              </>
            )}
          </div>

          {tour.routeWaypoints && tour.routeWaypoints.length > 0 && (
            <div className="hidden sm:flex items-center gap-1 text-slate-500 text-xs">
              <MapPin className="w-3.5 h-3.5 text-[#C9A74D]" />
              <span>Route: {tour.routeWaypoints.join(' → ')}</span>
            </div>
          )}
        </div>

        {/* Wishlist & Share buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-[#8069bf] hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
            onClick={() => {
              if (navigator.clipboard) {
                navigator.clipboard.writeText(window.location.href);
                alert('Tour link copied to clipboard!');
              }
            }}
          >
            <Share2 className="w-4 h-4 text-slate-500" />
            <span className="hidden sm:inline">Share</span>
          </button>
          <button
            type="button"
            className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-rose-600 hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
            onClick={() => alert('Saved to your saved itineraries!')}
          >
            <Heart className="w-4 h-4 text-slate-500" />
            <span className="hidden sm:inline">Save</span>
          </button>
        </div>
      </div>
    </div>
  );
};
