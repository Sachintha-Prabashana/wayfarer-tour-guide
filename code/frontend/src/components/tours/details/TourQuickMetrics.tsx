import React from 'react';
import { Compass, Car, Hotel, Calendar, Route, Languages } from 'lucide-react';
import type { TourPackage } from '@/data/toursData';

interface TourQuickMetricsProps {
  metrics: TourPackage['quickMetrics'];
}

export const TourQuickMetrics: React.FC<TourQuickMetricsProps> = ({ metrics }) => {
  if (!metrics) return null;

  const metricItems = [
    {
      icon: Compass,
      label: 'Journey Pace',
      value: metrics.pace || 'Moderate',
    },
    {
      icon: Car,
      label: 'Transport Format',
      value: metrics.groupType || 'Private Chauffeured',
    },
    {
      icon: Hotel,
      label: 'Stay Category',
      value: metrics.accommodations || 'Boutique & 5-Star',
    },
    {
      icon: Calendar,
      label: 'Best Season',
      value: metrics.bestSeason || 'Year-Round',
    },
    {
      icon: Route,
      label: 'Total Distance',
      value: metrics.totalDistance || 'Varies',
    },
    {
      icon: Languages,
      label: 'Guide & Driver',
      value: metrics.language || 'English / Custom',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 p-5 rounded-3xl bg-white border border-[#ece6d9] shadow-xs">
      {metricItems.map((item, idx) => {
        const IconComponent = item.icon;
        return (
          <div
            key={idx}
            className="flex flex-col space-y-1.5 p-3 rounded-2xl bg-[#faf8f5] border border-slate-100"
          >
            <div className="flex items-center gap-1.5 text-xs text-[#8069bf] font-medium">
              <IconComponent className="w-4 h-4 text-[#8069bf] shrink-0" />
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                {item.label}
              </span>
            </div>
            <div className="text-xs sm:text-sm font-extrabold text-[#1F1B26] leading-snug">
              {item.value}
            </div>
          </div>
        );
      })}
    </div>
  );
};
