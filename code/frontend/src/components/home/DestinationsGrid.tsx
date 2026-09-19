import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PUBLIC_ROUTES } from '@/routes/routePaths'

import kandyImg from '@/assets/images/kandy_temple_lake.jpg'
import galleImg from '@/assets/images/galle_fort_ramparts.jpg'
import ellaImg from '@/assets/images/ella_nine_arch_bridge.jpg'
import yalaImg from '@/assets/images/yala_leopards_safari.jpg'

export const DestinationsGrid: React.FC = () => {
  return (
    <section id="destinations" className="bg-[#f4eff6]/95 py-20 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-bold tracking-widest text-[#8069bf] uppercase block">
              ISLAND GEOGRAPHY
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
              Iconic Destinations
            </h2>
          </div>

          <p className="text-slate-600 text-xs sm:text-sm max-w-md leading-relaxed md:text-right">
            A subcontinent in miniature: travel from chilly 2,000m misty mountain ranges to arid leopard country within four relaxed driving hours.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Kandy (Left Column - Tall) */}
          <Link
            to={PUBLIC_ROUTES.DESTINATIONS}
            className="group relative lg:col-span-1 lg:row-span-2 h-[480px] lg:h-[530px] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <img
              src={kandyImg}
              alt="Kandy Sacred Valley"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.85]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

            {/* Top Pill */}
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-950/60 backdrop-blur-md text-white border border-white/10">
                SACRED VALLEY
              </span>
            </div>

            {/* Bottom Content */}
            <div className="absolute bottom-6 left-6 right-6 space-y-1">
              <span className="text-xs font-semibold text-[#c9a74d] block">
                Hill Capital
              </span>
              <h3 className="text-3xl font-bold text-white group-hover:text-[#c9a74d] transition-colors">
                Kandy
              </h3>
            </div>
          </Link>

          {/* Right Area Grid Container (3 Cards) */}
          <div className="lg:col-span-3 grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Card 2: Galle Fort (Top Center - Spans 2 cols) */}
            <Link
              to={PUBLIC_ROUTES.DESTINATIONS}
              className="group relative lg:col-span-2 h-[250px] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <img
                src={galleImg}
                alt="Galle Fort Southern Ramparts"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.85]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

              {/* Top Pill */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-950/60 backdrop-blur-md text-white border border-white/10">
                  SOUTHERN RAMPARTS
                </span>
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-5 left-6 right-6 space-y-1">
                <span className="text-xs font-semibold text-[#c9a74d] block">
                  Colonial Fortification
                </span>
                <h3 className="text-2xl font-bold text-white group-hover:text-[#c9a74d] transition-colors">
                  Galle Fort
                </h3>
              </div>
            </Link>

            {/* Card 3: Ella (Top Right - 1 col) */}
            <Link
              to={PUBLIC_ROUTES.DESTINATIONS}
              className="group relative lg:col-span-1 h-[250px] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <img
                src={ellaImg}
                alt="Ella Mountain Pass"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.85]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

              {/* Top Pill */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-950/60 backdrop-blur-md text-white border border-white/10">
                  MOUNTAIN PASS
                </span>
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-5 left-6 right-6 space-y-1">
                <span className="text-xs font-semibold text-[#c9a74d] block">
                  High Peaks
                </span>
                <h3 className="text-2xl font-bold text-white group-hover:text-[#c9a74d] transition-colors">
                  Ella
                </h3>
              </div>
            </Link>

            {/* Card 4: Yala & Wilpattu Reserves (Bottom Wide Span - 3 cols) */}
            <Link
              to={PUBLIC_ROUTES.DESTINATIONS}
              className="group relative lg:col-span-3 h-[250px] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <img
                src={yalaImg}
                alt="Yala & Wilpattu Wildlife Frontier"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.85]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/30 to-transparent" />

              {/* Top Bar */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-950/60 backdrop-blur-md text-white border border-white/10">
                  WILDLIFE FRONTIER
                </span>

                <span className="inline-flex items-center gap-1 text-xs font-semibold text-white/90 group-hover:text-white transition-colors">
                  <span>Explore Habitat</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-5 left-6 right-6 space-y-1">
                <span className="text-xs font-semibold text-[#c9a74d] block">
                  Highest Leopard Density on Earth
                </span>
                <h3 className="text-2xl font-bold text-white group-hover:text-[#c9a74d] transition-colors">
                  Yala & Wilpattu Reserves
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed max-w-xl line-clamp-1 pt-0.5">
                  Track sloth bears, saltwater crocodiles, and elusive leopards through thorny scrub and secret ocean lagoons.
                </p>
              </div>
            </Link>

          </div>

        </div>

      </div>
    </section>
  )
}

