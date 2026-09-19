import React from 'react'
import { Compass } from 'lucide-react'

export const LocalFootprint: React.FC = () => {
  return (
    <section id="about" className="bg-[#faf7fc] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Soft Lilac Container Card */}
        <div className="rounded-3xl bg-[#efe8f7] border border-[#e4d8f0] p-8 sm:p-12 lg:p-14 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content Area */}
            <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
              
              <div className="space-y-4">
                {/* Subheader Badge */}
                <div className="text-xs font-bold uppercase tracking-widest text-[#58448c] flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#58448c]" />
                  <span>Local Footprint</span>
                </div>

                {/* Main Heading */}
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#17151e] tracking-tight leading-[1.2] max-w-xl">
                  Based in Colombo, at home across all nine provinces.
                </h2>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#5d586c] leading-relaxed max-w-lg">
                  Our operations dispatch center coordinates 24/7 with our guides in the Cultural Triangle, Hill Country, and Southern Coast to ensure effortless transitions and instant on-the-ground support.
                </p>
              </div>

              {/* Stats Row */}
              <div className="pt-6 grid grid-cols-3 gap-4 max-w-md">
                <div className="space-y-1 border-r border-[#dcd0ea] pr-4">
                  <div className="text-xl sm:text-2xl font-extrabold text-[#17151e]">
                    24/7
                  </div>
                  <div className="text-[11px] sm:text-xs text-[#746e82] font-medium leading-tight">
                    Guest Concierge
                  </div>
                </div>

                <div className="space-y-1 border-r border-[#dcd0ea] pr-4">
                  <div className="text-xl sm:text-2xl font-extrabold text-[#17151e]">
                    140+
                  </div>
                  <div className="text-[11px] sm:text-xs text-[#746e82] font-medium leading-tight">
                    Partner Villas
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-xl sm:text-2xl font-extrabold text-[#17151e]">
                    9
                  </div>
                  <div className="text-[11px] sm:text-xs text-[#746e82] font-medium leading-tight">
                    Protected Regions
                  </div>
                </div>
              </div>

            </div>

            {/* Right Map Image Container */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-md border border-[#e2d6ef] h-64 sm:h-72 lg:h-[320px] group">
                <img
                  src="/images/colombo_map_graphic.jpg"
                  alt="Map of Colombo Headquarters"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Floating HQ Badge */}
                <div className="absolute bottom-4 left-4 bg-slate-900/90 text-white text-xs font-semibold px-3.5 py-2 rounded-lg backdrop-blur-md shadow-lg border border-slate-700/60 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>HQ: Galle Road, Colombo 03</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}
