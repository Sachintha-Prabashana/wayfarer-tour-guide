import React, { useState } from 'react';
import { Star, MessageSquareQuote, ShieldCheck, Sparkles, MessageCircle } from 'lucide-react';
import { usePublicTourReviewsQuery } from '@/hooks/queries/useReviewsQuery';

interface TourReviewsSectionProps {
  tourId: number | string;
  tourTitle?: string;
}

export const TourReviewsSection: React.FC<TourReviewsSectionProps> = ({
  tourId,
  tourTitle,
}) => {
  const [selectedRating, setSelectedRating] = useState<number | undefined>(undefined);

  const { data } = usePublicTourReviewsQuery(tourId, {
    rating: selectedRating,
  });

  const stats = data?.stats;
  const reviews = data?.items || [];

  return (
    <div className="space-y-6 p-6 sm:p-8 rounded-3xl bg-white border border-[#ede7f6] shadow-xs">
      {/* Header & Verified Guest Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#ede7f6] pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#7a591e]">
            <MessageSquareQuote className="w-4 h-4 text-[#ca9e48]" />
            <span>VERIFIED GUEST REVIEWS</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#1F1B26]">
            Stories from Travelers Who Took This Journey
          </h2>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#faf6eb] border border-[#f0e6cf] text-xs font-semibold text-[#7a591e] self-start sm:self-auto shadow-xs">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Verified Post-Tour Feedback</span>
        </div>
      </div>

      {/* Aggregate Statistics Card */}
      {stats && stats.totalReviews > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 rounded-2xl bg-[#faf7fc] border border-[#ede7f6] items-center">
          {/* Overall Rating */}
          <div className="flex flex-col items-center justify-center text-center space-y-1.5 md:border-r border-[#ede7f6]">
            <span className="text-4xl sm:text-5xl font-extrabold text-[#1F1B26]">
              {stats.averageRating.toFixed(2)}
            </span>
            <div className="flex items-center gap-1 text-[#ca9e48]">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={`w-4 h-4 ${
                    stats.averageRating >= s ? 'fill-[#ca9e48] text-[#ca9e48]' : 'text-slate-200'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-slate-500 font-medium">
              Based on <strong>{stats.totalReviews}</strong> verified guest reviews
            </span>
            {stats.recommendationPercentage > 0 && (
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                {stats.recommendationPercentage}% Travelers Recommended
              </span>
            )}
          </div>

          {/* Star Distribution Histogram */}
          <div className="md:col-span-2 space-y-1.5">
            {[5, 4, 3, 2, 1].map((starKey) => {
              const count = stats.distribution[String(starKey) as keyof typeof stats.distribution] || 0;
              const percent = stats.totalReviews > 0 ? (count / stats.totalReviews) * 100 : 0;
              const isSelected = selectedRating === starKey;

              return (
                <button
                  key={starKey}
                  type="button"
                  onClick={() => setSelectedRating(isSelected ? undefined : starKey)}
                  className={`w-full flex items-center gap-3 text-xs p-1 rounded-lg transition text-left cursor-pointer ${
                    isSelected ? 'bg-[#faf6eb] text-[#7a591e] font-bold' : 'hover:bg-slate-100'
                  }`}
                >
                  <span className="w-14 text-slate-600 font-semibold">{starKey} Stars</span>
                  <div className="flex-1 h-2.5 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full bg-[#ca9e48] rounded-full transition-all duration-500"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <span className="w-10 text-right text-slate-500 font-medium">
                    {count} ({Math.round(percent)}%)
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="p-8 text-center rounded-2xl bg-[#faf7fc] border border-[#ede7f6] space-y-3">
          <div className="inline-flex p-3 rounded-full bg-[#faf6eb] text-[#7a591e] border border-[#f0e6cf]">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[#1F1B26]">
            {tourTitle ? `No Reviews Yet for "${tourTitle}"` : 'No Reviews Yet for this Curated Tour'}
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
            Reviews on Ceylon Wayfarer are 100% authentic and submitted exclusively by verified travelers who completed their journey via a dedicated post-tour review invitation link.
          </p>
        </div>
      )}

      {/* Reviews List */}
      {reviews.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-5 rounded-2xl bg-[#faf7fc] border border-[#ede7f6] space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < rev.rating ? 'text-[#ca9e48] fill-[#ca9e48]' : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-slate-400 font-medium">
                    {new Date(rev.createdAt).toLocaleDateString()}
                  </span>
                </div>

                {rev.title && (
                  <h4 className="font-bold text-sm text-[#1F1B26] leading-snug">{rev.title}</h4>
                )}
                <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
                  "{rev.comment}"
                </p>

                {/* Photos if attached */}
                {rev.images && rev.images.length > 0 && (
                  <div className="flex items-center gap-2 overflow-x-auto pt-1">
                    {rev.images.map((img, idx) => (
                      <img
                        key={idx}
                        src={img}
                        alt=""
                        className="w-14 h-14 rounded-xl object-cover border border-[#ede7f6] shrink-0"
                      />
                    ))}
                  </div>
                )}

                {/* Official Admin Reply if present */}
                {rev.adminReply && (
                  <div className="p-3 rounded-xl bg-white border border-[#ede7f6] space-y-1 mt-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#7a591e]">
                      <MessageCircle className="w-3.5 h-3.5 text-[#ca9e48]" />
                      <span>Wayfarer Tour Operator Response</span>
                    </div>
                    <p className="text-xs text-slate-600 italic">"{rev.adminReply}"</p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#ede7f6] text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#faf6eb] text-[#7a591e] border border-[#f0e6cf] font-extrabold text-xs flex items-center justify-center">
                    {rev.authorName.charAt(0)}
                  </div>
                  <div>
                    <span className="font-bold text-[#1F1B26] block">{rev.authorName}</span>
                    <span className="text-[10px] text-slate-400">
                      {rev.authorCountry || 'Global'} · Verified Traveler
                    </span>
                  </div>
                </div>

                {rev.isVerified && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-semibold bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Verified Booking</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
