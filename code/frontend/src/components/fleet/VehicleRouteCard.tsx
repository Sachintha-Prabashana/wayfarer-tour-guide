import React from 'react';
import type { FleetVehicleRoute } from '@/data/fleetData';

export interface VehicleRouteCardProps {
  route: FleetVehicleRoute;
}

export const VehicleRouteCard: React.FC<VehicleRouteCardProps> = ({ route }) => {
  return (
    <div className="bg-white p-5 rounded-2xl border border-[#e8e2d5] space-y-3 shadow-xs">
      <div className="flex items-center justify-between text-xs font-bold">
        <span className="text-[#7a591e] tracking-wider">{route.routeNumber}</span>
        <span className="text-[#5d586c] font-normal">{route.elevation}</span>
      </div>

      <h5 className="text-base font-serif font-bold text-[#1c1924]">{route.title}</h5>
      <p className="text-xs text-[#7e768a] italic">{route.waypoints}</p>
      <p className="text-xs text-[#5d586c] leading-relaxed">{route.description}</p>

      <div className="flex flex-wrap gap-2 pt-1">
        {route.badges.map((badge, idx) => (
          <span
            key={idx}
            className="text-[10px] font-semibold bg-[#faf6eb] text-[#7a591e] px-2.5 py-1 rounded-md border border-[#f0e6cf]"
          >
            {badge}
          </span>
        ))}
      </div>
    </div>
  );
};

export default VehicleRouteCard;
