import React from 'react';
import { Hotel, Star, MapPin } from 'lucide-react';
import type { TourHotel } from '@/data/toursData';

interface TourStaysShowcaseProps {
  hotels: TourHotel[];
}

export const TourStaysShowcase: React.FC<TourStaysShowcaseProps> = ({ hotels }) => {
  if (!hotels || hotels.length === 0) return null;

  return (
    <div className="space-y-6 p-6 sm:p-8 rounded-3xl bg-white border border-[#ece6d9] shadow-xs">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8069bf]">
          <Hotel className="w-4 h-4 text-[#8069bf]" />
          <span>CURATED ACCOMMODATIONS</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#1F1B26]">
          Handpicked Luxury Hotels & Boutique Estates
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 font-light">
          Enjoy restful nights in Sri Lanka's finest luxury resorts, colonial tea bungalows, and
          wilderness lodges.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {hotels.map((hotel, idx) => (
          <div
            key={idx}
            className="group rounded-2xl bg-[#faf8f5] border border-slate-200/80 overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col justify-between"
          >
            {hotel.image && (
              <div className="relative h-36 w-full overflow-hidden bg-slate-100">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2.5 right-2.5 bg-slate-950/80 backdrop-blur-md px-2 py-0.5 rounded-md flex items-center gap-0.5 text-xs text-[#C9A74D] font-bold">
                  <Star className="w-3 h-3 fill-[#C9A74D]" />
                  <span>{hotel.stars}★</span>
                </div>
              </div>
            )}

            <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8069bf] block">
                  {hotel.category}
                </span>
                <h3 className="font-bold text-sm text-[#1F1B26] group-hover:text-[#8069bf] transition-colors leading-snug">
                  {hotel.name}
                </h3>
              </div>

              <div className="flex items-center gap-1 text-xs text-slate-500 pt-1">
                <MapPin className="w-3.5 h-3.5 text-[#C9A74D]" />
                <span>{hotel.location}, Sri Lanka</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
