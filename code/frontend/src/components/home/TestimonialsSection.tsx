import React from 'react'
import { Star } from 'lucide-react'

interface Review {
  id: number
  name: string
  locationAndDate: string
  rating: number
  comment: string
  avatar: string
}

export const TestimonialsSection: React.FC = () => {
  const reviews: Review[] = [
    {
      id: 1,
      name: 'Sarah & Julian M.',
      locationAndDate: 'United Kingdom • March 2026',
      rating: 5,
      comment:
        '“Our chauffeur Dinesh was exceptional. From spotting leopards in Yala before any other jeep to booking a secret spot for tea tasting in Nuwara Eliya, the personal touch made our honeymoon unforgettably effortless.”',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    },
    {
      id: 2,
      name: 'Marcus Vance & Family',
      locationAndDate: 'Australia • January 2026',
      rating: 5,
      comment:
        '“Traveling with three generations is stressful, but Wayfarer made it seamless. The high-roof van was spotless, and the custom pacing gave the kids adventure while giving grandparents relaxing afternoons.”',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    },
    {
      id: 3,
      name: 'Elena Rostova',
      locationAndDate: 'Switzerland • February 2026',
      rating: 5,
      comment:
        '“The level of cultural depth was breathtaking. We participated in a quiet blessing at Dambulla at dawn with no other tourists around. Wayfarer truly understands luxury travel as access, not just five-star linen.”',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
    },
  ]

  return (
    <section id="reviews" className="bg-[#faf7fc] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-widest text-[#58448c]">
              Unfiltered Impressions
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#17151e] tracking-tight">
              Real Stories from Wayfarers
            </h2>
          </div>

          {/* Top-Right Overall Rating */}
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#17151e] shrink-0">
            <div className="flex items-center gap-0.5 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
              ))}
            </div>
            <span>5.0 Star Guest Rating</span>
          </div>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-2xl p-7 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm hover:shadow-md transition-shadow border border-purple-50/50"
            >
              <div className="space-y-5">
                {/* 5 Star Rating */}
                <div className="flex items-center gap-0.5 text-amber-500">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>

                {/* Review Comment Quote */}
                <p className="text-xs sm:text-sm text-[#4a4556] leading-relaxed font-normal">
                  {rev.comment}
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-5 border-t border-slate-100 flex items-center gap-3.5">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
                />
                <div className="space-y-0.5">
                  <h4 className="text-xs sm:text-sm font-bold text-[#17151e] leading-snug">
                    {rev.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 font-medium">
                    {rev.locationAndDate}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

