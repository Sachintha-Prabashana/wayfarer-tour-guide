import React from 'react';
import { Car, Building2, CheckCircle2, ShieldCheck } from 'lucide-react';
import type { Vehicle } from '@/types/vehicle';

interface VehicleMetricsCardsProps {
  vehicles: Vehicle[];
  total: number;
}

export const VehicleMetricsCards: React.FC<VehicleMetricsCardsProps> = ({
  vehicles,
  total,
}) => {
  const ownVehicles = vehicles.filter((v) => v.source === 'OWN').length;
  const partnerVehicles = vehicles.filter((v) => v.source === 'PARTNER').length;
  const activeVehicles = vehicles.filter((v) => v.isActive).length;

  const metrics = [
    {
      label: 'Total Fleet Inventory',
      value: total,
      subtext: 'All Registered Vehicles',
      icon: Car,
      color: 'text-[#8069BF]',
      bg: 'bg-[#8069BF]/10',
      border: 'border-[#8069BF]/20',
    },
    {
      label: 'Company Owned',
      value: ownVehicles,
      subtext: 'In-House Transport Fleet',
      icon: ShieldCheck,
      color: 'text-indigo-600',
      bg: 'bg-indigo-50',
      border: 'border-indigo-200',
    },
    {
      label: 'Partner Sourced',
      value: partnerVehicles,
      subtext: 'External Supplier Fleet',
      icon: Building2,
      color: 'text-[#C9A74D]',
      bg: 'bg-[#C9A74D]/10',
      border: 'border-[#C9A74D]/30',
    },
    {
      label: 'Operational & Active',
      value: activeVehicles,
      subtext: 'Available for Bookings',
      icon: CheckCircle2,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((item, index) => {
        const Icon = item.icon;
        return (
          <div
            key={index}
            className={`p-5 rounded-2xl bg-white border ${item.border} shadow-sm flex items-center justify-between hover:shadow-md transition-shadow`}
          >
            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {item.label}
              </span>
              <div className="text-2xl font-black text-slate-900 font-outfit">
                {item.value}
              </div>
              <p className="text-[11px] text-slate-400">{item.subtext}</p>
            </div>
            <div className={`w-12 h-12 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center shrink-0`}>
              <Icon className="w-6 h-6" />
            </div>
          </div>
        );
      })}
    </div>
  );
};
