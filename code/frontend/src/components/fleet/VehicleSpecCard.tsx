import React from 'react';
import { Car, Shield, Wifi, Sparkles, Briefcase, HeartHandshake } from 'lucide-react';
import type { FleetVehicleSpecCard } from '@/data/fleetData';

export interface VehicleSpecCardProps {
  spec: FleetVehicleSpecCard;
}

export const VehicleSpecCard: React.FC<VehicleSpecCardProps> = ({ spec }) => {
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Car':
        return <Car className="w-5 h-5 text-[#ca9e48]" />;
      case 'Shield':
        return <Shield className="w-5 h-5 text-[#ca9e48]" />;
      case 'Wifi':
        return <Wifi className="w-5 h-5 text-[#ca9e48]" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#ca9e48]" />;
      case 'Briefcase':
        return <Briefcase className="w-5 h-5 text-[#ca9e48]" />;
      default:
        return <HeartHandshake className="w-5 h-5 text-[#ca9e48]" />;
    }
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-[#e8e2d5] shadow-xs space-y-2 hover:shadow-md transition">
      <div className="flex items-center gap-2.5">
        <div className="p-2 rounded-lg bg-[#faf6eb] border border-[#f0e6cf]">
          {renderIcon(spec.icon)}
        </div>
        <h5 className="text-xs font-bold text-[#1c1924] uppercase tracking-wider">
          {spec.title}
        </h5>
      </div>
      <p className="text-xs text-[#5d586c] leading-relaxed pl-1">
        {spec.subtitle}
      </p>
    </div>
  );
};

export default VehicleSpecCard;
