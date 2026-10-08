import React from 'react';
import { Car, Building2, CheckCircle2, ShieldCheck } from 'lucide-react';
import { AdminSummaryCard, AdminSummaryGrid } from '@/components/admin/common';
import type { Vehicle } from '@/types/vehicle';

interface VehicleMetricsCardsProps {
  vehicles: Vehicle[];
  total: number;
  isLoading?: boolean;
}

export const VehicleMetricsCards: React.FC<VehicleMetricsCardsProps> = ({
  vehicles,
  total,
  isLoading = false,
}) => {
  const ownVehicles = vehicles.filter((v) => v.source === 'OWN').length;
  const partnerVehicles = vehicles.filter((v) => v.source === 'PARTNER').length;
  const activeVehicles = vehicles.filter((v) => v.isActive).length;

  return (
    <AdminSummaryGrid columns={4}>
      <AdminSummaryCard
        label="Total Fleet Inventory"
        value={total}
        subtext="All Registered Vehicles"
        icon={Car}
        variant="purple"
        isLoading={isLoading}
      />
      <AdminSummaryCard
        label="Company Owned"
        value={ownVehicles}
        subtext="In-House Transport Fleet"
        icon={ShieldCheck}
        variant="indigo"
        isLoading={isLoading}
      />
      <AdminSummaryCard
        label="Partner Sourced"
        value={partnerVehicles}
        subtext="External Supplier Fleet"
        icon={Building2}
        variant="gold"
        isLoading={isLoading}
      />
      <AdminSummaryCard
        label="Operational & Active"
        value={activeVehicles}
        subtext="Available for Bookings"
        icon={CheckCircle2}
        variant="emerald"
        isLoading={isLoading}
      />
    </AdminSummaryGrid>
  );
};

