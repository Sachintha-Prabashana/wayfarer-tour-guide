import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Eye } from 'lucide-react'
import { PUBLIC_ROUTES, buildTourDetailPath } from '@/routes/routePaths'
import { TOURS_DATA, type TourPackage } from '@/data/toursData'
import { TourQuickViewModal } from '../tours/TourQuickViewModal'
import { useCurrency } from '@/hooks/useCurrency'

import teaImg from '@/assets/images/ceylon_tea_highlands.jpg'
import sigiriyaImg from '@/assets/images/sigiriya_hero_bg.jpg'
import yalaImg from '@/assets/images/yala_leopards_safari.jpg'

export const FeaturedTours: React.FC = () => {
  const { formatPrice } = useCurrency()
  const [activeQuickViewTour, setActiveQuickViewTour] = useState<TourPackage | null>(null)

  const curatedTours = [
    {
      id: 'cultural-triangle-sigiriya-kandy',
      aliasId: 'tour-1',
      title: 'The Ceylon Tea Mist & Cultural Highlands',
      duration: '7 Days / 6 Nights',
      badge: 'Signature',
      badgeStyle: 'bg-white/90 text-[#8069bf] font-semibold',
      category: 'Highlands & Colonial Heritage',
      routes: 'Kandy • Nuwara Eliya • Ella Gap • Nine Arch Bridge',
      description: 'Private first-class scenic train journeys, boutique bungalow stays amidst mist-kissed estates, and...',
      priceUSD: 640,
      image: teaImg,
      rawTour: TOURS_DATA[0]
    },
    {
      id: 'ella-hill-country-scenic',
      aliasId: 'tour-2',
      title: 'The Royal Cultural Triangle Odyssey',
      duration: '5 Days / 4 Nights',
      badge: null,
      badgeStyle: '',
      category: 'Ancient Civilizations',
      routes: 'Sigiriya • Dambulla Caves • Polonnaruwa • Kandy',
      description: 'Climb the UNESCO Lion Rock at dusk, receive blessings at the Golden Cave Temple, and cycle...',
      priceUSD: 480,
      image: sigiriyaImg,
      rawTour: TOURS_DATA[1]
    },
    {
      id: 'southern-beach-whale-watching',
      aliasId: 'tour-3',
      title: 'Wild Yala Leopards & South Coast Breezes',
      duration: '8 Days / 7 Nights',
      badge: 'Wildlife & Coast',
      badgeStyle: 'bg-[#c9a74d]/15 text-[#9e7d2e] font-semibold',
      category: 'Wilderness & Ocean Sanctuary',
      routes: 'Yala National Park • Mirissa • Galle Fort • Bentota',
      description: 'Open-top customized 4x4 safaris tracked by veteran naturalists followed by historic rampart...',
      priceUSD: 790,
      image: yalaImg,
      rawTour: TOURS_DATA[2]
    }
  ]

  return (
    <section id="tours" className="bg-[#f4eff6]/95 py-20 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-[#c9a74d] uppercase block">
              CURATED ITINERARIES
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
              Experience Sri Lanka
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              From ancient sacred temples to wild sapphire coasts — every tour is personally guided with luxury private transfers.
            </p>
          </div>

          {/* Right Section Link */}
          <Link
            to={PUBLIC_ROUTES.TOURS}
            className="inline-flex items-center gap-1.5 text-[#8069bf] hover:text-[#6b46c1] font-semibold text-sm transition-colors group self-start md:self-end"
          >
            <span>View all 14 curated packages</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Tour Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {curatedTours.map((tour) => (
            <div
              key={tour.id}
              className="group flex flex-col rounded-2xl bg-white border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image Container */}
              <Link to={buildTourDetailPath(tour.id)} className="relative h-64 w-full overflow-hidden bg-slate-100 block">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Duration Badge (Top Left) */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-md text-xs font-semibold bg-slate-950/80 backdrop-blur-md text-white shadow-xs">
                    {tour.duration}
                  </span>
                </div>

                {/* Optional Right Badge */}
                {tour.badge && (
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-md text-xs backdrop-blur-md shadow-xs ${tour.badgeStyle}`}>
                      {tour.badge}
                    </span>
                  </div>
                )}
              </Link>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-xs font-medium text-[#8069bf] block">
                    {tour.category}
                  </span>
                  <Link to={buildTourDetailPath(tour.id)} className="block">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#8069bf] transition-colors leading-snug">
                      {tour.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-slate-400 font-medium">
                    {tour.routes}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 pt-1">
                    {tour.description}
                  </p>
                </div>

                {/* Bottom Pricing & Action Link */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-slate-400 block font-medium">Starting from</span>
                    <div className="text-slate-900 font-extrabold text-base">
                      From {formatPrice(tour.priceUSD)} <span className="text-slate-500 font-normal text-xs">/ person</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveQuickViewTour(tour.rawTour || null)}
                      className="p-2 rounded-lg text-slate-400 hover:text-[#8069bf] hover:bg-slate-100 transition cursor-pointer"
                      title="Quick Preview"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    <Link
                      to={buildTourDetailPath(tour.id)}
                      className="inline-flex items-center gap-1 text-[#8069bf] hover:text-[#6b46c1] text-xs font-bold transition-colors cursor-pointer"
                    >
                      <span>View Tour</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Quick View Modal */}
      {activeQuickViewTour && (
        <TourQuickViewModal
          tour={activeQuickViewTour}
          onClose={() => setActiveQuickViewTour(null)}
        />
      )}
    </section>
  )
}

