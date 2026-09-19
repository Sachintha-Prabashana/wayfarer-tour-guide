import React from 'react';
import { ShieldCheck } from 'lucide-react';
import type { FleetVehicle } from '@/data/fleetData';

export interface VehiclePortfolioProps {
  portfolio: FleetVehicle['portfolio'];
  vehicleName: string;
}

export const VehiclePortfolio: React.FC<VehiclePortfolioProps> = ({
  portfolio,
  vehicleName,
}) => {
  return (
    <div className="bg-[#1c3829] text-white py-12 border-y border-[#14291e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#e0bd58]">
              VISUAL FLEET PORTFOLIO
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1">
              Touring in Elegance Across Ceylon
            </h2>
          </div>

          <div className="bg-[#13261b] border border-[#2b523c] px-4 py-2 rounded-xl text-xs text-[#e0bd58] font-semibold flex items-center gap-2 self-start">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>All-Inclusive Vehicle & Fuel Guarantee · Insured up to $1,000,000 USD</span>
          </div>
        </div>

        {/* Asymmetric Gallery Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Main Featured Photo (2 cols wide) */}
          <div className="lg:col-span-2 relative h-80 sm:h-96 rounded-2xl overflow-hidden group border border-white/10 bg-slate-900">
            <img
              src={portfolio.mainImage}
              alt={vehicleName}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-90"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
              <span className="text-[10px] font-bold tracking-widest uppercase text-[#e0bd58]">
                {portfolio.mainLocation}
              </span>
              <p className="text-sm sm:text-base font-medium text-white max-w-xl mt-1 leading-snug">
                {portfolio.mainCaption}
              </p>
            </div>
          </div>

          {/* Gallery Side Stack (1 col wide, 3 items) */}
          <div className="grid grid-cols-1 gap-3.5">
            {portfolio.gallery.map((item, idx) => (
              <div
                key={idx}
                className="relative h-28 sm:h-28 rounded-xl overflow-hidden group border border-white/10 bg-slate-900"
              >
                <img
                  src={item.image}
                  alt={item.tag}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/20 to-transparent flex flex-col justify-end p-3.5">
                  <span className="text-[10px] font-bold text-[#e0bd58] tracking-wider flex items-center gap-1">
                    <span>•</span> {item.tag}
                  </span>
                  <span className="text-xs text-slate-200 font-medium truncate">
                    {item.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehiclePortfolio;
