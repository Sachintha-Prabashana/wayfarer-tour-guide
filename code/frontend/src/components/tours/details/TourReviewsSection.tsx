import React from 'react';
import { Star, MessageSquareQuote } from 'lucide-react';
import type { TourReview } from '@/types/tour';

interface TourReviewsSectionProps {
  reviews: TourReview[];
  rating: number;
  reviewsCount: number;
}

export const TourReviewsSection: React.FC<TourReviewsSectionProps> = ({
  reviews,
  rating,
  reviewsCount,
}) => {
  if (!reviews || reviews.length === 0) return null;

  return (
    <div className="space-y-6 p-6 sm:p-8 rounded-3xl bg-white border border-[#ece6d9] shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C9A74D]">
            <MessageSquareQuote className="w-4 h-4 text-[#C9A74D]" />
            <span>VERIFIED GUEST REVIEWS</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#1F1B26]">
            Stories from Travelers Who Took This Journey
          </h2>
        </div>

        <div className="flex items-center gap-3 bg-[#faf8f5] px-4 py-2.5 rounded-2xl border border-slate-200/80">
          <div className="text-2xl font-extrabold text-[#1F1B26] flex items-center gap-1">
            <span>{rating.toFixed(2)}</span>
            <Star className="w-5 h-5 text-[#C9A74D] fill-[#C9A74D]" />
          </div>
          <div className="text-xs text-slate-500 leading-tight">
            <span className="font-bold text-slate-800 block">{reviewsCount} Verified Ratings</span>
            <span>100% Recommended</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="p-5 rounded-2xl bg-[#faf8f5] border border-slate-200/80 space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#C9A74D] fill-[#C9A74D]" />
                  ))}
                </div>
                <span className="text-[11px] text-slate-400 font-medium">{rev.date}</span>
              </div>

              <h4 className="font-bold text-sm text-[#1F1B26]">{rev.title}</h4>
              <p className="text-xs text-slate-600 font-light leading-relaxed">"{rev.comment}"</p>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-slate-200/60 text-xs">
              <div className="w-7 h-7 rounded-full bg-[#8069bf]/20 text-[#6752A5] font-extrabold text-xs flex items-center justify-center">
                {rev.author.charAt(0)}
              </div>
              <div>
                <span className="font-bold text-[#1F1B26] block">{rev.author}</span>
                <span className="text-[10px] text-slate-400">
                  {rev.country} · Verified Traveler
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
