import React from 'react';
import { Building2, CheckCircle2, Car, PhoneCall } from 'lucide-react';
import type { Partner } from '@/types/partner';

interface PartnerMetricsCardsProps {
  partners: Partner[];
  total: number;
}

export const PartnerMetricsCards: React.FC<PartnerMetricsCardsProps> = ({
  partners,
  total,
}) => {
  const activePartners = partners.filter((p) => p.isActive).length;
  const totalFleetSupplied = partners.reduce((acc, p) => acc + (p.vehiclesCount || 0), 0);

  const metrics = [
    {
      label: 'Total Partners',
      value: total,
      subtext: 'Registered Fleet Providers',
      icon: Building2,
      color: 'text-[#8069BF]',
      bg: 'bg-[#8069BF]/10',
      border: 'border-[#8069BF]/20',
    },
    {
      label: 'Active & Verified',
      value: activePartners,
      subtext: 'Ready for Instant Dispatch',
      icon: CheckCircle2,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
    },
    {
      label: 'Supplied Vehicles',
      value: totalFleetSupplied,
      subtext: 'Partner Sourced Inventory',
      icon: Car,
      color: 'text-[#C9A74D]',
      bg: 'bg-[#C9A74D]/10',
      border: 'border-[#C9A74D]/30',
    },
    {
      label: 'Direct Dispatch',
      value: '100%',
      subtext: 'WhatsApp API Connected',
      icon: PhoneCall,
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
