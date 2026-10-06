import React from 'react';
import { Compass, Award, ShieldCheck, Languages } from 'lucide-react';
import type { Guide } from '@/types/guide';

interface GuideMetricsCardsProps {
  guides: Guide[];
  total: number;
}

export const GuideMetricsCards: React.FC<GuideMetricsCardsProps> = ({ guides, total }) => {
  const activeGuides = guides.filter((g) => g.isActive).length;
  const nationalGuides = guides.filter((g) => g.guideType === 'NATIONAL_GUIDE').length;
  const multilingualGuides = guides.filter((g) => g.languages && g.languages.length > 1).length;

  const metrics = [
    {
      label: 'Total Registered Guides',
      value: total,
      icon: Compass,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50 border-emerald-100',
    },
    {
      label: 'Active & Available',
      value: activeGuides,
      icon: ShieldCheck,
      color: 'text-[#8069BF]',
      bgColor: 'bg-[#8069BF]/10 border-[#8069BF]/20',
    },
    {
      label: 'National Tour Guides',
      value: nationalGuides,
      icon: Award,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50 border-amber-100',
    },
    {
      label: 'Multi-lingual Lecturers',
      value: multilingualGuides,
      icon: Languages,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 border-blue-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((m, idx) => {
        const Icon = m.icon;
        return (
          <div
            key={idx}
            className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-between"
          >
            <div className="space-y-1">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {m.label}
              </span>
              <div className="text-2xl font-black text-[#1F1B26] font-outfit">{m.value}</div>
            </div>
            <div className={`p-3 rounded-2xl border ${m.bgColor} ${m.color}`}>
              <Icon className="w-5 h-5" />
            </div>
          </div>
        );
      })}
    </div>
  );
};
