import React, { useState } from 'react';
import {
  Car,
  Plus,
  Search,
  Users,
  ShieldCheck,
  Building2,
  MoreVertical,
  Eye,
  Edit2,
  Trash2,
  Loader2,
  Power,
  Image as ImageIcon,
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
import { VehicleMetricsCards } from '../vehicles/VehicleMetricsCards';
import { VehicleFormDrawer } from '../vehicles/VehicleFormDrawer';
import { VehicleDetailsDrawer } from '../vehicles/VehicleDetailsDrawer';
import { VehicleDeleteModal } from '../vehicles/VehicleDeleteModal';
import {
  useVehiclesQuery,
  useToggleVehicleStatusMutation,
} from '@/hooks/queries/useVehiclesQuery';
import { useAdminVehicleTypesQuery } from '@/hooks/queries/useVehicleTypesQuery';
import type { Vehicle, VehicleSource } from '@/types/vehicle';

export const VehiclesTab: React.FC = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [sourceFilter, setSourceFilter] = useState<'all' | VehicleSource>('all');
  const [selectedTypeId, setSelectedTypeId] = useState<string>('all');

  // Drawer / Modal States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [viewingVehicle, setViewingVehicle] = useState<Vehicle | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [vehicleToDelete, setVehicleToDelete] = useState<Vehicle | null>(null);

  // Fetch Categories for Filter Dropdown
  const { data: vehicleTypes } = useAdminVehicleTypesQuery();

  // Query Vehicles
  const { data, isLoading } = useVehiclesQuery({
    page,
    limit: 10,
    search: search.trim() || undefined,
    source: sourceFilter === 'all' ? undefined : sourceFilter,
    vehicleTypeId: selectedTypeId === 'all' ? undefined : Number(selectedTypeId),
  });

  const toggleStatusMutation = useToggleVehicleStatusMutation();

  const vehicles = data?.data || [];
  const total = data?.total || 0;
  const totalPages = data?.totalPages || 1;

  const handleOpenCreate = () => {
    setEditingVehicle(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (vehicle: Vehicle) => {
    setEditingVehicle(vehicle);
    setIsFormOpen(true);
  };

  const handleOpenView = (vehicle: Vehicle) => {
    setViewingVehicle(vehicle);
    setIsDetailsOpen(true);
  };

  const handleOpenDelete = (vehicle: Vehicle) => {
    setVehicleToDelete(vehicle);
    setIsDeleteOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Top Metrics Cards */}
      <VehicleMetricsCards vehicles={vehicles} total={total} />

      {/* Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-1 flex-wrap items-center gap-2">
          {/* Search */}
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <Input
              placeholder="Search model name or license plate..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 rounded-xl text-xs"
            />
          </div>

          {/* Sourcing Pills */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            {(['all', 'OWN', 'PARTNER'] as const).map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => setSourceFilter(src)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  sourceFilter === src
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {src === 'all' ? 'All Sources' : src === 'OWN' ? 'Owned' : 'Partner'}
              </button>
            ))}
          </div>

          {/* Category Dropdown */}
          <select
            value={selectedTypeId}
            onChange={(e) => setSelectedTypeId(e.target.value)}
            className="text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#8069BF]"
          >
            <option value="all">All Categories</option>
            {vehicleTypes?.map((vt) => (
              <option key={vt.id} value={vt.id}>
                {vt.name}
              </option>
            ))}
          </select>
        </div>

        <AdminButton
          onClick={handleOpenCreate}
          icon={<Plus className="w-4 h-4" />}
          className="shrink-0"
        >
          Add Vehicle
        </AdminButton>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50 border-b border-slate-200">
            <TableRow>
              <TableHead className="text-xs font-bold text-slate-700">Vehicle Info</TableHead>
              <TableHead className="text-xs font-bold text-slate-700">License Plate</TableHead>
              <TableHead className="text-xs font-bold text-slate-700">Category & Capacity</TableHead>
              <TableHead className="text-xs font-bold text-slate-700">Source / Partner</TableHead>
              <TableHead className="text-xs font-bold text-slate-700">Status</TableHead>
              <TableHead className="text-xs font-bold text-slate-700 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} className="h-48 text-center">
                  <div className="flex flex-col items-center justify-center gap-2 text-slate-400">
                    <Loader2 className="w-6 h-6 animate-spin text-[#8069BF]" />
                    <span className="text-xs font-medium">Loading vehicle inventory...</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : vehicles.length === 0 ? (
              <AdminTableEmptyState
                colSpan={6}
                icon={Car}
                title={search || sourceFilter !== 'all' || selectedTypeId !== 'all' ? 'No vehicles found' : 'No vehicles in fleet'}
                description={
                  search || sourceFilter !== 'all' || selectedTypeId !== 'all'
                    ? 'No vehicles match your active search or filter criteria.'
                    : 'Register sedans, vans, luxury SUVs, or buses into your fleet catalog.'
                }
                onClearFilters={
                  search || sourceFilter !== 'all' || selectedTypeId !== 'all'
                    ? () => {
                        setSearch('');
                        setSourceFilter('all');
                        setSelectedTypeId('all');
                      }
                    : undefined
                }
                action={
                  !search && sourceFilter === 'all' && selectedTypeId === 'all'
                    ? {
                        label: 'Add Vehicle',
                        onClick: () => {
                          setEditingVehicle(null);
                          setIsFormOpen(true);
                        },
                        icon: <Plus className="w-4 h-4" />,
                      }
                    : undefined
                }
              />
            ) : (
              vehicles.map((v) => (
                <TableRow key={v.id} className="hover:bg-slate-50/80 transition">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      {v.images && v.images.length > 0 ? (
                        <div className="w-12 h-10 rounded-xl overflow-hidden border border-slate-200 shrink-0">
                          <img src={v.images[0]} alt={v.modelName} className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className="w-12 h-10 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center shrink-0">
                          <ImageIcon className="w-4 h-4" />
                        </div>
                      )}
                      <div>
                        <div className="font-bold text-slate-900 text-xs">{v.modelName}</div>
                        <div className="text-[11px] text-slate-500">
                          {v.vehicleType?.name || 'Chauffeured Vehicle'}
                        </div>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 font-mono text-xs font-bold text-slate-800 tracking-wider">
                      {v.licensePlate}
                    </span>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-1.5 text-xs text-slate-700 font-semibold">
                      <Users className="w-3.5 h-3.5 text-[#8069BF]" />
                      <span>{v.capacity} Passenger Seats</span>
                    </div>
                  </TableCell>

                  <TableCell>
                    {v.source === 'OWN' ? (
                      <Badge variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-200 text-xs font-bold gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        <span>In-House</span>
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="bg-[#C9A74D]/15 text-[#917122] border-[#C9A74D]/40 text-xs font-bold gap-1">
                        <Building2 className="w-3 h-3" />
                        <span>{v.partner?.name || 'Partner'}</span>
                      </Badge>
                    )}
                  </TableCell>

                  <TableCell>
                    <button
                      type="button"
                      onClick={() =>
                        toggleStatusMutation.mutate({ id: v.id, isActive: !v.isActive })
                      }
                      className="inline-flex items-center gap-1.5 cursor-pointer group"
                    >
                      <Badge
                        variant="outline"
                        className={
                          v.isActive
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 group-hover:bg-emerald-100'
                            : 'bg-slate-100 text-slate-500 border-slate-200 group-hover:bg-slate-200'
                        }
                      >
                        <Power className="w-3 h-3" />
                        <span>{v.isActive ? 'Active' : 'Inactive'}</span>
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
                        <DropdownMenuItem onClick={() => handleOpenView(v)} className="gap-2 text-xs">
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Details</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleOpenEdit(v)} className="gap-2 text-xs">
                          <Edit2 className="w-3.5 h-3.5" />
                          <span>Edit Vehicle</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => handleOpenDelete(v)}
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
              Showing page {page} of {totalPages} ({total} total vehicles)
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
      <VehicleFormDrawer
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingVehicle(null);
        }}
        vehicle={editingVehicle}
      />

      <VehicleDetailsDrawer
        isOpen={isDetailsOpen}
        onClose={() => {
          setIsDetailsOpen(false);
          setViewingVehicle(null);
        }}
        vehicle={viewingVehicle}
        onEdit={(v) => {
          setEditingVehicle(v);
          setIsFormOpen(true);
        }}
      />

      <VehicleDeleteModal
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setVehicleToDelete(null);
        }}
        vehicle={vehicleToDelete}
      />
    </div>
  );
};
