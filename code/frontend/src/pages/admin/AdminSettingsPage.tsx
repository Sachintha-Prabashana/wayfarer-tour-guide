import React, { useState } from 'react';
import {
  Building2,
  Percent,
  Cpu,
  Users,
  ShieldCheck,
  Loader2,
  Settings,
} from 'lucide-react';
import { useAllSettingsQuery } from '@/hooks/queries/useSettingsQuery';
import { AgencyProfileTab } from '@/components/admin/settings/tabs/AgencyProfileTab';
import { BookingPoliciesTab } from '@/components/admin/settings/tabs/BookingPoliciesTab';
import { DispatchSettingsTab } from '@/components/admin/settings/tabs/DispatchSettingsTab';
import { TeamManagementTab } from '@/components/admin/settings/tabs/TeamManagementTab';
import { AccountSecurityTab } from '@/components/admin/settings/tabs/AccountSecurityTab';

type SettingsTabKey = 'agency' | 'booking' | 'dispatch' | 'team' | 'security';

export const AdminSettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SettingsTabKey>('agency');
  const { data: settings, isLoading, isError } = useAllSettingsQuery();

  const tabList = [
    { key: 'agency', label: 'Agency Profile', icon: Building2 },
    { key: 'booking', label: 'Booking & Policies', icon: Percent },
    { key: 'dispatch', label: 'Dispatch Automation', icon: Cpu },
    { key: 'team', label: 'Staff & Team (RBAC)', icon: Users },
    { key: 'security', label: 'My Account & Sessions', icon: ShieldCheck },
  ] as const;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="bg-white/70 backdrop-blur-md p-6 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#8069BF]/15 text-[#8069BF]">
              <Settings className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-extrabold text-[#1F1B26] font-outfit">
              Operations & System Settings
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Configure luxury tour operations, financial & tax parameters, team permissions, and agency branding.
          </p>
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {tabList.map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setActiveTab(t.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-[#1F1B26] text-[#C9A74D] shadow-sm'
                  : 'bg-white/80 hover:bg-white text-slate-600 border border-slate-200/80'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tab Panel */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs">
        {isLoading ? (
          <div className="py-12 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-7 h-7 animate-spin text-[#8069BF]" />
            <p className="text-xs font-semibold text-slate-500">Loading system operations settings...</p>
          </div>
        ) : isError ? (
          <div className="py-12 text-center text-rose-600 font-semibold text-xs">
            Failed to fetch system settings. Please verify backend connection.
          </div>
        ) : (
          <>
            {activeTab === 'agency' && (
              <AgencyProfileTab initialData={settings?.agency_profile} />
            )}
            {activeTab === 'booking' && (
              <BookingPoliciesTab initialData={settings?.booking_policies} />
            )}
            {activeTab === 'dispatch' && (
              <DispatchSettingsTab initialData={settings?.dispatch_rules} />
            )}
            {activeTab === 'team' && <TeamManagementTab />}
            {activeTab === 'security' && <AccountSecurityTab />}
          </>
        )}
      </div>
    </div>
  );
};
