import React from 'react';
import { MapPin, Sparkles, Compass, Layers } from 'lucide-react';
import { AdminSummaryCard, AdminSummaryGrid } from '@/components/admin/common';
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

  return (
    <AdminSummaryGrid columns={4}>
      <AdminSummaryCard
        label="Total Hotspots"
        value={total}
        subtext="Catalog destinations in database"
        icon={MapPin}
        variant="purple"
      />
      <AdminSummaryCard
        label="Featured Spotlight"
        value={featuredCount}
        subtext="Promoted on client home showcase"
        icon={Sparkles}
        variant="gold"
      />
      <AdminSummaryCard
        label="Covered Regions"
        value={uniqueRegions}
        subtext="Provinces & coastal territories"
        icon={Layers}
        variant="blue"
      />
      <AdminSummaryCard
        label="Linked Packages"
        value={totalLinkedTours}
        subtext="Tours mapped across locations"
        icon={Compass}
        variant="emerald"
      />
    </AdminSummaryGrid>
  );
};
