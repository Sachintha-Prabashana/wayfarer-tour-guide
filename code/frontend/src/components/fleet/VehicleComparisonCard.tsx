import React from 'react';
import { Link } from 'react-router-dom';
import { buildFleetDetailPath } from '@/routes/routePaths';
import { useCurrency } from '@/hooks/useCurrency';
import type { FleetVehiclePresentation } from '@/types/fleet';

export interface VehicleComparisonCardProps {
  vehicle: FleetVehiclePresentation;
}

export const VehicleComparisonCard: React.FC<VehicleComparisonCardProps> = ({ vehicle }) => {
  const { formatPrice } = useCurrency();

  return (
    <div className="bg-white p-5 rounded-2xl border border-[#e8e2d5] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs hover:shadow-md transition">
      <div className="space-y-1.5 max-w-lg">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#7a591e] bg-[#faf6eb] px-2.5 py-0.5 rounded border border-[#f0e6cf] inline-block">
          {vehicle.categoryCode}
        </span>
        <h4 className="text-base font-bold text-[#1c1924]">{vehicle.name}</h4>
        <p className="text-xs text-[#5d586c] line-clamp-2 leading-relaxed">{vehicle.description}</p>
        <div className="flex items-center gap-3 text-xs text-[#7e768a] pt-1">
          <span className="font-semibold text-[#1c1924]">👥 {vehicle.guestBadge}</span>
          <span>•</span>
          <span className="font-bold text-[#1c1924]">
            From {formatPrice(vehicle.pricePerDayUSD)}/day
          </span>
        </div>
      </div>

      <Link
        to={buildFleetDetailPath(vehicle.id)}
        className="px-5 py-2.5 rounded-xl bg-[#faf6eb] hover:bg-[#1c3829] hover:text-white text-[#1c3829] text-xs font-bold shrink-0 transition border border-[#e0d6c1] text-center"
      >
        View Details
      </Link>
    </div>
  );
};

export default VehicleComparisonCard;
