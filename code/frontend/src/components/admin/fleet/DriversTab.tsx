import React, { useState } from 'react';
import {
  UserSquare2,
  Plus,
  Search,
  Phone,
  Award,
  MoreVertical,
  Eye,
  Edit2,
  Trash2,
  Loader2,
  Power,
} from 'lucide-react';
import { AdminButton, AdminTableEmptyState } from '@/components/admin/common';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/Table';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@/components/ui/DropdownMenu';
import { DriverMetricsCards } from '../drivers/DriverMetricsCards';
import { DriverFormDrawer } from '../drivers/DriverFormDrawer';
import { DriverDetailsDrawer } from '../drivers/DriverDetailsDrawer';
import { DriverDeleteModal } from '../drivers/DriverDeleteModal';
import {
  useDriversQuery,
  useToggleDriverStatusMutation,
} from '@/hooks/queries/useDriversQuery';
import type { Driver } from '@/types/driver';

export const DriversTab: React.FC = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'active' | 'inactive'>('all');

  // Drawer / Modal States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingDriver, setEditingDriver] = useState<Driver | null>(null);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [viewingDriver, setViewingDriver] = useState<Driver | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [driverToDelete, setDriverToDelete] = useState<Driver | null>(null);

  // Queries & Mutations
  const { data, isLoading } = useDriversQuery({
    page,
    limit: 10,
    search: search.trim() || undefined,
    isActive: selectedStatus === 'all' ? undefined : selectedStatus === 'active',
  });

  const toggleStatusMutation = useToggleDriverStatusMutation();

  const drivers = data?.data || [];
  const total = data?.total || 0;
  const totalPages = data?.totalPages || 1;

  const handleOpenCreate = () => {
    setEditingDriver(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (driver: Driver) => {
    setEditingDriver(driver);
    setIsFormOpen(true);
  };

  const handleOpenView = (driver: Driver) => {
    setViewingDriver(driver);
    setIsDetailsOpen(true);
  };

  const handleOpenDelete = (driver: Driver) => {
    setDriverToDelete(driver);
    setIsDeleteOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Top Metrics Cards */}
      <DriverMetricsCards drivers={drivers} total={total} />

      {/* Action Header & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-1 items-center gap-2 max-w-md">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <Input
              placeholder="Search chauffeur name or license..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 rounded-xl text-xs"
            />
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            {(['all', 'active', 'inactive'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setSelectedStatus(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition ${
                  selectedStatus === status
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <AdminButton
          onClick={handleOpenCreate}
          icon={<Plus className="w-4 h-4" />}
        >
          Add Chauffeur
        </AdminButton>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50 border-b border-slate-200">
            <TableRow>
              <TableHead className="text-xs font-bold text-slate-700">Chauffeur</TableHead>
              <TableHead className="text-xs font-bold text-slate-700">Mobile Contact</TableHead>
              <TableHead className="text-xs font-bold text-slate-700">NTMI / License No.</TableHead>
              <TableHead className="text-xs font-bold text-slate-700">Duty Status</TableHead>
              <TableHead className="text-xs font-bold text-slate-700 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} className="h-48 text-center">
                  <div className="flex flex-col items-center justify-center gap-2 text-slate-400">
                    <Loader2 className="w-6 h-6 animate-spin text-[#8069BF]" />
                    <span className="text-xs font-medium">Loading chauffeur roster...</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : drivers.length === 0 ? (
              <AdminTableEmptyState
                colSpan={5}
                icon={UserSquare2}
                title={search ? 'No chauffeurs found' : 'No chauffeurs registered'}
                description={
                  search
                    ? 'No drivers match your active search criteria.'
                    : 'Register your licensed company drivers and chauffeur guides to assign them to bookings.'
                }
                onClearFilters={search ? () => setSearch('') : undefined}
                action={
                  !search
                    ? {
                        label: 'Add Chauffeur',
                        onClick: () => {
                          setEditingDriver(null);
                          setIsFormOpen(true);
                        },
                        icon: <Plus className="w-4 h-4" />,
                      }
                    : undefined
                }
              />
            ) : (
              drivers.map((driver) => (
                <TableRow key={driver.id} className="hover:bg-slate-50/80 transition">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#8069BF]/10 text-[#8069BF] font-bold text-xs flex items-center justify-center font-outfit">
                        {driver.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-xs">{driver.name}</div>
                        <div className="text-[11px] text-slate-500">In-House Chauffeur</div>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-slate-800">
                      <Phone className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{driver.phone}</span>
                    </div>
                  </TableCell>

                  <TableCell>
                    {driver.licenseNumber ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 font-mono text-xs font-bold">
                        <Award className="w-3 h-3 text-[#C9A74D]" />
                        <span>{driver.licenseNumber}</span>
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400 italic">Not documented</span>
                    )}
                  </TableCell>

                  <TableCell>
                    <button
                      type="button"
                      onClick={() =>
                        toggleStatusMutation.mutate({ id: driver.id, isActive: !driver.isActive })
                      }
                      className="inline-flex items-center gap-1.5 cursor-pointer group"
                    >
                      <Badge
                        variant="outline"
                        className={
                          driver.isActive
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 group-hover:bg-emerald-100'
                            : 'bg-slate-100 text-slate-500 border-slate-200 group-hover:bg-slate-200'
                        }
                      >
                        <Power className="w-3 h-3" />
                        <span>{driver.isActive ? 'Active Duty' : 'Off Duty'}</span>
                      </Badge>
                    </button>
                  </TableCell>

                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button
                          type="button"
                          className="inline-flex items-center justify-center h-8 w-8 p-0 rounded-lg hover:bg-slate-100 text-slate-500 transition cursor-pointer"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-40 rounded-xl">
                        <DropdownMenuItem onClick={() => handleOpenView(driver)} className="gap-2 text-xs">
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Details</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleOpenEdit(driver)} className="gap-2 text-xs">
                          <Edit2 className="w-3.5 h-3.5" />
                          <span>Edit Driver</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => handleOpenDelete(driver)}
                          className="gap-2 text-xs text-rose-600 focus:text-rose-600 focus:bg-rose-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <span>
              Showing page {page} of {totalPages} ({total} total chauffeurs)
            </span>
            <div className="flex gap-2">
              <AdminButton
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="rounded-xl text-xs"
              >
                Previous
              </AdminButton>
              <AdminButton
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="rounded-xl text-xs"
              >
                Next
              </AdminButton>
            </div>
          </div>
        )}
      </div>

      {/* Drawers & Modals */}
      <DriverFormDrawer
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingDriver(null);
        }}
        driver={editingDriver}
      />

      <DriverDetailsDrawer
        isOpen={isDetailsOpen}
        onClose={() => {
          setIsDetailsOpen(false);
          setViewingDriver(null);
        }}
        driver={viewingDriver}
        onEdit={(d) => {
          setEditingDriver(d);
          setIsFormOpen(true);
        }}
      />

      <DriverDeleteModal
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setDriverToDelete(null);
        }}
        driver={driverToDelete}
      />
    </div>
  );
};
