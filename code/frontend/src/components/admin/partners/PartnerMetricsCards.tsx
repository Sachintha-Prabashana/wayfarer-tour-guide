import React from 'react';
import { Building2, CheckCircle2, Car, PhoneCall } from 'lucide-react';
import { AdminSummaryCard, AdminSummaryGrid } from '@/components/admin/common';
import type { Partner } from '@/types/partner';

interface PartnerMetricsCardsProps {
  partners: Partner[];
  total: number;
  isLoading?: boolean;
}

export const PartnerMetricsCards: React.FC<PartnerMetricsCardsProps> = ({
  partners,
  total,
  isLoading = false,
}) => {
  const activePartners = partners.filter((p) => p.isActive).length;
  const totalFleetSupplied = partners.reduce((acc, p) => acc + (p.vehiclesCount || 0), 0);

  return (
    <AdminSummaryGrid columns={4}>
      <AdminSummaryCard
        label="Total Partners"
        value={total}
        subtext="Registered Fleet Providers"
        icon={Building2}
        variant="purple"
        isLoading={isLoading}
      />
      <AdminSummaryCard
        label="Active & Verified"
        value={activePartners}
        subtext="Ready for Instant Dispatch"
        icon={CheckCircle2}
        variant="emerald"
        isLoading={isLoading}
      />
      <AdminSummaryCard
        label="Supplied Vehicles"
        value={totalFleetSupplied}
        subtext="Partner Sourced Inventory"
        icon={Car}
        variant="gold"
        isLoading={isLoading}
      />
      <AdminSummaryCard
        label="Direct Dispatch"
        value="100%"
        subtext="WhatsApp API Connected"
        icon={PhoneCall}
        variant="blue"
        isLoading={isLoading}
      />
    </AdminSummaryGrid>
  );
};

