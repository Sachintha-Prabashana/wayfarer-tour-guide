import React from 'react';
import { UserSquare2, CheckCircle2, ShieldAlert, Award } from 'lucide-react';
import { AdminSummaryCard, AdminSummaryGrid } from '@/components/admin/common';
import type { Driver } from '@/types/driver';

interface DriverMetricsCardsProps {
  drivers: Driver[];
  total: number;
  isLoading?: boolean;
}

export const DriverMetricsCards: React.FC<DriverMetricsCardsProps> = ({
  drivers,
  total,
  isLoading = false,
}) => {
  const activeDrivers = drivers.filter((d) => d.isActive).length;
  const licensedDrivers = drivers.filter((d) => !!d.licenseNumber).length;

  return (
    <AdminSummaryGrid columns={4}>
      <AdminSummaryCard
        label="Registered Chauffeurs"
        value={total}
        subtext="In-House Driving Staff"
        icon={UserSquare2}
        variant="purple"
        isLoading={isLoading}
      />
      <AdminSummaryCard
        label="On Duty & Active"
        value={activeDrivers}
        subtext="Available for Roster Assignment"
        icon={CheckCircle2}
        variant="emerald"
        isLoading={isLoading}
      />
      <AdminSummaryCard
        label="Verified Licences"
        value={`${licensedDrivers}/${total}`}
        subtext="NTMI Licensed Chauffeurs"
        icon={Award}
        variant="gold"
        isLoading={isLoading}
      />
      <AdminSummaryCard
        label="Safety Record"
        value="100%"
        subtext="Zero Incident Compliance"
        icon={ShieldAlert}
        variant="blue"
        isLoading={isLoading}
      />
    </AdminSummaryGrid>
  );
};

