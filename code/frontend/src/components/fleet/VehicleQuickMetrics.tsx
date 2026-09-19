import React from 'react';
import { Users, Briefcase, Wind, Compass, UserCheck } from 'lucide-react';

export interface VehicleQuickMetricsProps {
  metrics: {
    capacity: string;
    luggage: string;
    climate: string;
    capability: string;
    service: string;
  };
}

export const VehicleQuickMetrics: React.FC<VehicleQuickMetricsProps> = ({ metrics }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 pt-4">
      {/* Capacity */}
      <div className="bg-[#f5f0e6] border border-[#e9e1d2] p-3.5 rounded-xl flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-white/80 border border-[#e6decb] flex items-center justify-center shrink-0">
          <Users className="w-4 h-4 text-[#ca9e48]" />
        </div>
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#7e768a] block">
            CAPACITY
          </span>
          <span className="text-xs font-bold text-[#1c1924]">
            {metrics.capacity}
          </span>
        </div>
      </div>

      {/* Luggage */}
      <div className="bg-[#f5f0e6] border border-[#e9e1d2] p-3.5 rounded-xl flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-white/80 border border-[#e6decb] flex items-center justify-center shrink-0">
          <Briefcase className="w-4 h-4 text-[#ca9e48]" />
        </div>
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#7e768a] block">
            LUGGAGE
          </span>
          <span className="text-xs font-bold text-[#1c1924]">
            {metrics.luggage}
          </span>
        </div>
      </div>

      {/* Cabin Climate */}
      <div className="bg-[#f5f0e6] border border-[#e9e1d2] p-3.5 rounded-xl flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-white/80 border border-[#e6decb] flex items-center justify-center shrink-0">
          <Wind className="w-4 h-4 text-[#ca9e48]" />
        </div>
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#7e768a] block">
            CABIN CLIMATE
          </span>
          <span className="text-xs font-bold text-[#1c1924]">
            {metrics.climate}
          </span>
        </div>
      </div>

      {/* Capability */}
      <div className="bg-[#f5f0e6] border border-[#e9e1d2] p-3.5 rounded-xl flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-white/80 border border-[#e6decb] flex items-center justify-center shrink-0">
          <Compass className="w-4 h-4 text-[#ca9e48]" />
        </div>
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#7e768a] block">
            CAPABILITY
          </span>
          <span className="text-xs font-bold text-[#1c1924]">
            {metrics.capability}
          </span>
        </div>
      </div>

      {/* Service */}
      <div className="bg-[#f5f0e6] border border-[#e9e1d2] p-3.5 rounded-xl flex items-center gap-3 col-span-2 md:col-span-1">
        <div className="w-9 h-9 rounded-lg bg-white/80 border border-[#e6decb] flex items-center justify-center shrink-0">
          <UserCheck className="w-4 h-4 text-[#ca9e48]" />
        </div>
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#7e768a] block">
            SERVICE
          </span>
          <span className="text-xs font-bold text-[#1c1924]">
            {metrics.service}
          </span>
        </div>
      </div>
    </div>
  );
};

export default VehicleQuickMetrics;
