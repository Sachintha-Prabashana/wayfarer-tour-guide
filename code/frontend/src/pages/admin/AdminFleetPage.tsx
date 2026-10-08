import React, { useState } from 'react';
import { Car, Building2, UserSquare2, Compass, Layers } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { VehiclesTab } from '@/components/admin/fleet/VehiclesTab';
import { PartnersTab } from '@/components/admin/fleet/PartnersTab';
import { DriversTab } from '@/components/admin/fleet/DriversTab';
import { GuidesTab } from '@/components/admin/fleet/GuidesTab';
import { VehicleTypesTab } from '@/components/admin/fleet/VehicleTypesTab';

export const AdminFleetPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'vehicles' | 'partners' | 'drivers' | 'guides' | 'types'>('vehicles');

  return (
    <div className="space-y-6">
      {/* Top Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/70 backdrop-blur-md p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#8069BF]/15 text-[#8069BF]">
              <Car className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-extrabold text-[#1F1B26] font-outfit">
              Fleet & Guiding Operations Desk
            </h2>
          </div>
          <p className="text-xs text-[#79767D]">
            Command center for managing company-owned transport, supplier fleet partners, licensed chauffeurs, and SLTDA certified tour guides.
          </p>
        </div>
      </div>

      {/* Tabs Navigation */}
      <Tabs
        value={activeTab}
        onValueChange={(val) =>
          setActiveTab(val as 'vehicles' | 'partners' | 'drivers' | 'guides' | 'types')
        }
        className="space-y-6"
      >
        <div className="overflow-x-auto no-scrollbar -mx-1 px-1 pb-1">
          <TabsList className="bg-white p-1 sm:p-1.5 rounded-xl sm:rounded-2xl border border-slate-200/80 shadow-xs flex flex-nowrap items-center gap-1 sm:gap-1.5 w-max">
            <TabsTrigger
              value="vehicles"
              className="rounded-lg sm:rounded-xl px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-bold gap-2 data-[state=active]:bg-[#1F1B26] data-[state=active]:text-white text-slate-600 hover:text-slate-900 transition shrink-0 whitespace-nowrap cursor-pointer"
            >
              <Car className="w-4 h-4 shrink-0" />
              <span>Vehicles Inventory</span>
            </TabsTrigger>
            <TabsTrigger
              value="drivers"
              className="rounded-lg sm:rounded-xl px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-bold gap-2 data-[state=active]:bg-[#1F1B26] data-[state=active]:text-white text-slate-600 hover:text-slate-900 transition shrink-0 whitespace-nowrap cursor-pointer"
            >
              <UserSquare2 className="w-4 h-4 shrink-0" />
              <span>Drivers / Chauffeurs</span>
            </TabsTrigger>
            <TabsTrigger
              value="guides"
              className="rounded-lg sm:rounded-xl px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-bold gap-2 data-[state=active]:bg-[#1F1B26] data-[state=active]:text-white text-slate-600 hover:text-slate-900 transition shrink-0 whitespace-nowrap cursor-pointer"
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span>SLTDA Tour Guides</span>
            </TabsTrigger>
            <TabsTrigger
              value="partners"
              className="rounded-lg sm:rounded-xl px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-bold gap-2 data-[state=active]:bg-[#1F1B26] data-[state=active]:text-white text-slate-600 hover:text-slate-900 transition shrink-0 whitespace-nowrap cursor-pointer"
            >
              <Building2 className="w-4 h-4 shrink-0" />
              <span>Fleet Partners</span>
            </TabsTrigger>
            <TabsTrigger
              value="types"
              className="rounded-lg sm:rounded-xl px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-bold gap-2 data-[state=active]:bg-[#1F1B26] data-[state=active]:text-white text-slate-600 hover:text-slate-900 transition shrink-0 whitespace-nowrap cursor-pointer"
            >
              <Layers className="w-4 h-4 shrink-0" />
              <span>Vehicle Types & Capacities</span>
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="vehicles" className="mt-0 focus-visible:outline-none">
          <VehiclesTab />
        </TabsContent>
        <TabsContent value="drivers" className="mt-0 focus-visible:outline-none">
          <DriversTab />
        </TabsContent>
        <TabsContent value="guides" className="mt-0 focus-visible:outline-none">
          <GuidesTab />
        </TabsContent>
        <TabsContent value="partners" className="mt-0 focus-visible:outline-none">
          <PartnersTab />
        </TabsContent>
        <TabsContent value="types" className="mt-0 focus-visible:outline-none">
          <VehicleTypesTab />
        </TabsContent>
      </Tabs>
    </div>
  );
};
