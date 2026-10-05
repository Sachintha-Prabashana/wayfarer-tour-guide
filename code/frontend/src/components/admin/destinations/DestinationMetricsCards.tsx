import React from 'react';
import { MapPin, Sparkles, Compass, Layers } from 'lucide-react';
import type { Destination } from '@/types/destination';

interface DestinationMetricsCardsProps {
  total: number;
  destinations: Destination[];
}

export const DestinationMetricsCards: React.FC<DestinationMetricsCardsProps> = ({
  total,
  destinations,
}) => {
  const featuredCount = destinations.filter((d) => d.isFeatured).length;
  const uniqueRegions = new Set(destinations.map((d) => d.region).filter(Boolean)).size;
  const totalLinkedTours = destinations.reduce((acc, d) => acc + (d.toursCount || 0), 0);

  const metrics = [
    {
      label: 'Total Hotspots',
      value: total,
      subtext: 'Catalog destinations in database',
      icon: MapPin,
      color: 'from-[#8069BF]/20 to-[#6752A5]/10',
      iconColor: 'text-[#8069BF]',
    },
    {
      label: 'Featured Spotlight',
      value: featuredCount,
      subtext: 'Promoted on client home showcase',
      icon: Sparkles,
      color: 'from-[#C9A74D]/20 to-[#C9A74D]/10',
      iconColor: 'text-[#C9A74D]',
    },
    {
      label: 'Covered Regions',
      value: uniqueRegions,
      subtext: 'Provinces & coastal territories',
      icon: Layers,
      color: 'from-blue-500/20 to-blue-500/10',
      iconColor: 'text-blue-500',
    },
    {
      label: 'Linked Packages',
      value: totalLinkedTours,
      subtext: 'Tours mapped across locations',
      icon: Compass,
      color: 'from-emerald-500/20 to-emerald-500/10',
      iconColor: 'text-emerald-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((m) => {
        const Icon = m.icon;
        return (
          <div
            key={m.label}
            className="p-4 rounded-2xl bg-white border border-[#7C7296]/15 shadow-sm flex items-center justify-between"
          >
            <div>
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                {m.label}
              </div>
              <div className="text-2xl font-extrabold text-[#1F1B26] font-outfit mt-0.5">
                {m.value}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">{m.subtext}</div>
            </div>
            <div
              className={`w-10 h-10 rounded-xl bg-gradient-to-br ${m.color} flex items-center justify-center ${m.iconColor}`}
            >
              <Icon className="w-5 h-5" />
            </div>
          </div>
        );
      })}
    </div>
  );
};
