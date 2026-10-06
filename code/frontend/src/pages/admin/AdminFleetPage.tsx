import React, { useState } from 'react';
import { Car, Building2, UserSquare2, SlidersHorizontal, Compass } from 'lucide-react';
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-[#1F1B26] via-[#2D2638] to-[#1F1B26] text-white border border-[#7C7296]/30 shadow-xl">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8069BF]/30 border border-[#8069BF]/50 text-[#C9A74D] text-xs font-bold">
            <Compass className="w-3.5 h-3.5" />
            <span>Chauffeured Fleet, Drivers & Tour Guides</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black font-outfit tracking-tight text-white">
            Fleet & Guiding Operations Desk
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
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
        <TabsList className="bg-white p-1 rounded-2xl border border-slate-200 shadow-sm inline-flex flex-wrap gap-1">
          <TabsTrigger
            value="vehicles"
            className="rounded-xl px-4 py-2 text-xs font-bold gap-2 data-[state=active]:bg-[#8069BF] data-[state=active]:text-white"
          >
            <Car className="w-4 h-4" />
            <span>Vehicles Inventory</span>
          </TabsTrigger>
          <TabsTrigger
            value="drivers"
            className="rounded-xl px-4 py-2 text-xs font-bold gap-2 data-[state=active]:bg-[#8069BF] data-[state=active]:text-white"
          >
            <UserSquare2 className="w-4 h-4" />
            <span>Drivers / Chauffeurs</span>
          </TabsTrigger>
          <TabsTrigger
            value="guides"
            className="rounded-xl px-4 py-2 text-xs font-bold gap-2 data-[state=active]:bg-emerald-600 data-[state=active]:text-white"
          >
            <Compass className="w-4 h-4" />
            <span>SLTDA Tour Guides</span>
          </TabsTrigger>
          <TabsTrigger
            value="partners"
            className="rounded-xl px-4 py-2 text-xs font-bold gap-2 data-[state=active]:bg-[#8069BF] data-[state=active]:text-white"
          >
            <Building2 className="w-4 h-4" />
            <span>Fleet Partners</span>
          </TabsTrigger>
          <TabsTrigger
            value="types"
            className="rounded-xl px-4 py-2 text-xs font-bold gap-2 data-[state=active]:bg-[#8069BF] data-[state=active]:text-white"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Categories</span>
          </TabsTrigger>
        </TabsList>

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
