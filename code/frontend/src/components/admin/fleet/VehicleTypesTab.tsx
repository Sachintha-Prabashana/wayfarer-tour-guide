import React, { useState } from 'react';
import {
  Plus,
  Users,
  Briefcase,
  MoreVertical,
  Edit2,
  Trash2,
  Loader2,
  Power,
  Image as ImageIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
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
import { VehicleTypeFormDrawer } from '../vehicle-types/VehicleTypeFormDrawer';
import { VehicleTypeDeleteModal } from '../vehicle-types/VehicleTypeDeleteModal';
import {
  useAdminVehicleTypesQuery,
  useToggleVehicleTypeStatusMutation,
} from '@/hooks/queries/useVehicleTypesQuery';
import type { VehicleType } from '@/types/vehicleType';

export const VehicleTypesTab: React.FC = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingType, setEditingType] = useState<VehicleType | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [typeToDelete, setTypeToDelete] = useState<VehicleType | null>(null);

  const { data: vehicleTypes, isLoading } = useAdminVehicleTypesQuery();
  const toggleStatusMutation = useToggleVehicleTypeStatusMutation();

  const handleOpenCreate = () => {
    setEditingType(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (vt: VehicleType) => {
    setEditingType(vt);
    setIsFormOpen(true);
  };

  const handleOpenDelete = (vt: VehicleType) => {
    setTypeToDelete(vt);
    setIsDeleteOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h3 className="text-sm font-bold text-slate-900 font-outfit">Vehicle Classifications & Capacities</h3>
          <p className="text-xs text-slate-500">
            Define seating capacities and luggage allowances across standard fleet categories.
          </p>
        </div>

        <Button
          onClick={handleOpenCreate}
          className="rounded-xl bg-[#8069BF] hover:bg-[#6D57A5] text-white font-bold text-xs gap-1.5 shadow-md shadow-[#8069BF]/20"
        >
          <Plus className="w-4 h-4" />
          <span>Add Category</span>
        </Button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50 border-b border-slate-200">
            <TableRow>
              <TableHead className="text-xs font-bold text-slate-700">Category</TableHead>
              <TableHead className="text-xs font-bold text-slate-700">Passenger Capacity</TableHead>
              <TableHead className="text-xs font-bold text-slate-700">Luggage Allowance</TableHead>
              <TableHead className="text-xs font-bold text-slate-700">Status</TableHead>
              <TableHead className="text-xs font-bold text-slate-700 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} className="h-40 text-center">
                  <div className="flex flex-col items-center justify-center gap-2 text-slate-400">
                    <Loader2 className="w-6 h-6 animate-spin text-[#8069BF]" />
                    <span className="text-xs font-medium">Loading vehicle categories...</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : !vehicleTypes || vehicleTypes.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-40 text-center text-slate-400 text-xs">
                  No vehicle categories configured.
                </TableCell>
              </TableRow>
            ) : (
              vehicleTypes.map((vt) => (
                <TableRow key={vt.id} className="hover:bg-slate-50/80 transition">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      {vt.imageUrl ? (
                        <div className="w-10 h-10 rounded-xl overflow-hidden border border-slate-200 shrink-0">
                          <img src={vt.imageUrl} alt={vt.name} className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center shrink-0">
                          <ImageIcon className="w-4 h-4" />
                        </div>
                      )}
                      <span className="font-bold text-slate-900 text-xs">{vt.name}</span>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-1.5 text-xs text-slate-700 font-semibold">
                      <Users className="w-3.5 h-3.5 text-[#8069BF]" />
                      <span>{vt.capacity} Pax</span>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-1.5 text-xs text-slate-700 font-semibold">
                      <Briefcase className="w-3.5 h-3.5 text-[#C9A74D]" />
                      <span>{vt.luggageCap} Bags</span>
                    </div>
                  </TableCell>

                  <TableCell>
                    <button
                      type="button"
                      onClick={() =>
                        toggleStatusMutation.mutate({ id: vt.id, isActive: !vt.isActive })
                      }
                      className="inline-flex items-center gap-1.5 cursor-pointer group"
                    >
                      <Badge
                        variant="outline"
                        className={
                          vt.isActive
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 group-hover:bg-emerald-100'
                            : 'bg-slate-100 text-slate-500 border-slate-200 group-hover:bg-slate-200'
                        }
                      >
                        <Power className="w-3 h-3" />
                        <span>{vt.isActive ? 'Active' : 'Inactive'}</span>
                      </Badge>
                    </button>
                  </TableCell>

                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-lg">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-40 rounded-xl">
                        <DropdownMenuItem onClick={() => handleOpenEdit(vt)} className="gap-2 text-xs">
                          <Edit2 className="w-3.5 h-3.5" />
                          <span>Edit Category</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => handleOpenDelete(vt)}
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
      </div>

      {/* Drawers & Modals */}
      <VehicleTypeFormDrawer
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingType(null);
        }}
        vehicleType={editingType}
      />

      <VehicleTypeDeleteModal
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setTypeToDelete(null);
        }}
        vehicleType={typeToDelete}
      />
    </div>
  );
};
