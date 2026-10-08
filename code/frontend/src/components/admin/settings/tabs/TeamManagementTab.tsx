import React, { useState } from 'react';
import { Users, Shield, Mail, Phone, Loader2, Search } from 'lucide-react';
import { useStaffUsersQuery, useUpdateUserStatusMutation } from '@/hooks/queries/useSettingsQuery';
import { AdminTableEmptyState } from '@/components/admin/common';

export const TeamManagementTab: React.FC = () => {
  const { data: rawStaffList, isLoading } = useStaffUsersQuery();
  const staffList = Array.isArray(rawStaffList) ? rawStaffList : [];
  const updateStatusMutation = useUpdateUserStatusMutation();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'ALL' | 'ADMIN' | 'GUIDE' | 'TOURIST'>('ALL');

  const filteredStaff = staffList.filter((u) => {
    const matchesSearch =
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase());

    const userRole = (u.role || '').toUpperCase();
    let matchesRole = true;
    if (roleFilter === 'GUIDE') {
      matchesRole = userRole === 'GUIDE' || userRole === 'TOUR_GUIDE';
    } else if (roleFilter !== 'ALL') {
      matchesRole = userRole === roleFilter;
    }

    return matchesSearch && matchesRole;
  });

  const handleToggleStatus = (userId: number, currentStatus: boolean) => {
    updateStatusMutation.mutate({ userId, isActive: !currentStatus });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-[#1F1B26]">Staff & Team Access Control (RBAC)</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage back-office administrator permissions, active chauffeur guide roles, and account statuses.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by staff name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 pl-9 pr-4 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#8069BF] bg-slate-50/50"
          />
        </div>

        <div className="flex items-center gap-1.5 w-full sm:w-auto">
          {(['ALL', 'ADMIN', 'GUIDE', 'TOURIST'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRoleFilter(r)}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                roleFilter === r
                  ? 'bg-[#1F1B26] text-[#C9A74D]'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Staff Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              <th className="py-3 px-4">User</th>
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4">Contact</th>
              <th className="py-3 px-4">Joined Date</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isLoading ? (
              <tr>
                <td colSpan={6} className="py-12 text-center">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Loader2 className="w-6 h-6 animate-spin text-[#8069BF]" />
                    <p className="text-xs text-slate-500">Loading user accounts...</p>
                  </div>
                </td>
              </tr>
            ) : filteredStaff.length === 0 ? (
              <AdminTableEmptyState
                colSpan={6}
                icon={Users}
                title={search || roleFilter !== 'ALL' ? 'No user accounts found' : 'No user accounts'}
                description={
                  search || roleFilter !== 'ALL'
                    ? `No user accounts match your active search or role filter (${roleFilter}).`
                    : 'User accounts and staff members registered in the system will appear here.'
                }
                onClearFilters={
                  search || roleFilter !== 'ALL'
                    ? () => {
                        setSearch('');
                        setRoleFilter('ALL');
                      }
                    : undefined
                }
              />
            ) : (
              filteredStaff.map((u) => {
                const isRoleAdmin = u.role === 'ADMIN';
                const isRoleGuide = u.role === 'GUIDE';
                return (
                  <tr key={u.id} className="hover:bg-slate-50/60 transition">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-[#1F1B26] text-[#C9A74D] flex items-center justify-center font-bold text-xs">
                          {u.name?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <div>
                          <div className="font-bold text-[#1F1B26]">{u.name}</div>
                          <div className="text-[11px] text-slate-400">{u.email}</div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                          isRoleAdmin
                            ? 'bg-[#8069BF]/15 text-[#8069BF]'
                            : isRoleGuide
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {isRoleAdmin && <Shield className="w-3 h-3" />}
                        <span>{u.role}</span>
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-slate-600">
                      <div className="flex flex-col gap-0.5">
                        <span className="flex items-center gap-1 text-[11px]">
                          <Mail className="w-3 h-3 text-slate-400" />
                          {u.email}
                        </span>
                        {u.phone && (
                          <span className="flex items-center gap-1 text-[11px] text-slate-400">
                            <Phone className="w-3 h-3" />
                            {u.phone}
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-slate-500 text-[11px]">
                      {new Date(u.createdAt).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          u.isActive
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${u.isActive ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                        {u.isActive ? 'Active' : 'Suspended'}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(u.id, u.isActive)}
                        disabled={updateStatusMutation.isPending}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                          u.isActive
                            ? 'text-rose-600 hover:bg-rose-50 border-rose-200'
                            : 'text-emerald-700 hover:bg-emerald-50 border-emerald-200'
                        }`}
                      >
                        {u.isActive ? 'Suspend' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
