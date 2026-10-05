import React from 'react';
import { UserSquare2, CheckCircle2, ShieldAlert, Award } from 'lucide-react';
import type { Driver } from '@/types/driver';

interface DriverMetricsCardsProps {
  drivers: Driver[];
  total: number;
}

export const DriverMetricsCards: React.FC<DriverMetricsCardsProps> = ({
  drivers,
  total,
}) => {
  const activeDrivers = drivers.filter((d) => d.isActive).length;
  const licensedDrivers = drivers.filter((d) => !!d.licenseNumber).length;

  const metrics = [
    {
      label: 'Registered Chauffeurs',
      value: total,
      subtext: 'In-House Driving Staff',
      icon: UserSquare2,
      color: 'text-[#8069BF]',
      bg: 'bg-[#8069BF]/10',
      border: 'border-[#8069BF]/20',
    },
    {
      label: 'On Duty & Active',
      value: activeDrivers,
      subtext: 'Available for Roster Assignment',
      icon: CheckCircle2,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
    },
    {
      label: 'Verified Licences',
      value: `${licensedDrivers}/${total}`,
      subtext: 'NTMI Licensed Chauffeurs',
      icon: Award,
      color: 'text-[#C9A74D]',
      bg: 'bg-[#C9A74D]/10',
      border: 'border-[#C9A74D]/30',
    },
    {
      label: 'Safety Record',
      value: '100%',
      subtext: 'Zero Incident Compliance',
      icon: ShieldAlert,
      color: 'text-sky-600',
      bg: 'bg-sky-50',
      border: 'border-sky-200',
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
