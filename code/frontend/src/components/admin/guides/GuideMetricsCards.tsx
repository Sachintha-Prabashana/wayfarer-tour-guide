import React from 'react';
import { Compass, Award, ShieldCheck, Languages } from 'lucide-react';
import { AdminSummaryCard, AdminSummaryGrid } from '@/components/admin/common';
import type { Guide } from '@/types/guide';

interface GuideMetricsCardsProps {
  guides: Guide[];
  total: number;
  isLoading?: boolean;
}

export const GuideMetricsCards: React.FC<GuideMetricsCardsProps> = ({
  guides,
  total,
  isLoading = false,
}) => {
  const activeGuides = guides.filter((g) => g.isActive).length;
  const nationalGuides = guides.filter((g) => g.guideType === 'NATIONAL_GUIDE').length;
  const multilingualGuides = guides.filter((g) => g.languages && g.languages.length > 1).length;

  return (
    <AdminSummaryGrid columns={4}>
      <AdminSummaryCard
        label="Total Registered Guides"
        value={total}
        icon={Compass}
        variant="emerald"
        isLoading={isLoading}
      />
      <AdminSummaryCard
        label="Active & Available"
        value={activeGuides}
        icon={ShieldCheck}
        variant="purple"
        isLoading={isLoading}
      />
      <AdminSummaryCard
        label="National Tour Guides"
        value={nationalGuides}
        icon={Award}
        variant="amber"
        isLoading={isLoading}
      />
      <AdminSummaryCard
        label="Multi-lingual Lecturers"
        value={multilingualGuides}
        icon={Languages}
        variant="blue"
        isLoading={isLoading}
      />
    </AdminSummaryGrid>
  );
};

