import React, { useState } from 'react';
import {
  Building2,
  Plus,
  Search,
  Phone,
  Mail,
  MapPin,
  Car,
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
import { PartnerMetricsCards } from '../partners/PartnerMetricsCards';
import { PartnerFormDrawer } from '../partners/PartnerFormDrawer';
import { PartnerDetailsDrawer } from '../partners/PartnerDetailsDrawer';
import { PartnerDeleteModal } from '../partners/PartnerDeleteModal';
import {
  usePartnersQuery,
  useTogglePartnerStatusMutation,
} from '@/hooks/queries/usePartnersQuery';
import type { Partner } from '@/types/partner';

export const PartnersTab: React.FC = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'active' | 'inactive'>('all');

  // Drawer / Modal States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState<Partner | null>(null);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [viewingPartner, setViewingPartner] = useState<Partner | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [partnerToDelete, setPartnerToDelete] = useState<Partner | null>(null);

  // Queries & Mutations
  const { data, isLoading } = usePartnersQuery({
    page,
    limit: 10,
    search: search.trim() || undefined,
    isActive: selectedStatus === 'all' ? undefined : selectedStatus === 'active',
  });

  const toggleStatusMutation = useTogglePartnerStatusMutation();

  const partners = data?.data || [];
  const total = data?.total || 0;
  const totalPages = data?.totalPages || 1;

  const handleOpenCreate = () => {
    setEditingPartner(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (partner: Partner) => {
    setEditingPartner(partner);
    setIsFormOpen(true);
  };

  const handleOpenView = (partner: Partner) => {
    setViewingPartner(partner);
    setIsDetailsOpen(true);
  };

  const handleOpenDelete = (partner: Partner) => {
    setPartnerToDelete(partner);
    setIsDeleteOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Top Metrics Cards */}
      <PartnerMetricsCards partners={partners} total={total} />

      {/* Action Header & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-1 items-center gap-2 max-w-md">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <Input
              placeholder="Search partner by name, phone, or company..."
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
          Register Partner
        </AdminButton>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50 border-b border-slate-200">
            <TableRow>
              <TableHead className="text-xs font-bold text-slate-700">Partner Details</TableHead>
              <TableHead className="text-xs font-bold text-slate-700">WhatsApp / Phone</TableHead>
              <TableHead className="text-xs font-bold text-slate-700">Base Location</TableHead>
              <TableHead className="text-xs font-bold text-slate-700 text-center">Fleet Vehicles</TableHead>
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
                    <span className="text-xs font-medium">Loading fleet partners...</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : partners.length === 0 ? (
              <AdminTableEmptyState
                colSpan={6}
                icon={Building2}
                title={search ? 'No partners found' : 'No partners registered'}
                description={
                  search
                    ? 'No fleet partners match your active search criteria.'
                    : 'Connect external vehicle suppliers and transport partner agencies to expand your fleet.'
                }
                onClearFilters={search ? () => setSearch('') : undefined}
                action={
                  !search
                    ? {
                        label: 'Add Partner',
                        onClick: () => {
                          setEditingPartner(null);
                          setIsFormOpen(true);
                        },
                        icon: <Plus className="w-4 h-4" />,
                      }
                    : undefined
                }
              />
            ) : (
              partners.map((partner) => (
                <TableRow key={partner.id} className="hover:bg-slate-50/80 transition">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#8069BF]/10 text-[#8069BF] font-bold text-xs flex items-center justify-center font-outfit">
                        {partner.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-xs">{partner.name}</div>
                        <div className="text-[11px] text-slate-500">
                          {partner.companyName || 'Independent Supplier'}
                        </div>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-slate-800">
                      <Phone className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{partner.phone}</span>
                    </div>
                    {partner.email && (
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-0.5">
                        <Mail className="w-3 h-3 text-slate-400" />
                        <span>{partner.email}</span>
                      </div>
                    )}
                  </TableCell>

                  <TableCell className="text-xs text-slate-600">
                    {partner.address ? (
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{partner.address}</span>
                      </div>
                    ) : (
                      <span className="text-slate-400 italic">Not specified</span>
                    )}
                  </TableCell>

                  <TableCell className="text-center">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                      <Car className="w-3.5 h-3.5 text-[#8069BF]" />
                      <span>{partner.vehiclesCount ?? partner.vehicles?.length ?? 0}</span>
                    </span>
                  </TableCell>

                  <TableCell>
                    <button
                      type="button"
                      onClick={() =>
                        toggleStatusMutation.mutate({ id: partner.id, isActive: !partner.isActive })
                      }
                      className="inline-flex items-center gap-1.5 cursor-pointer group"
                    >
                      <Badge
                        variant="outline"
                        className={
                          partner.isActive
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 group-hover:bg-emerald-100'
                            : 'bg-slate-100 text-slate-500 border-slate-200 group-hover:bg-slate-200'
                        }
                      >
                        <Power className="w-3 h-3" />
                        <span>{partner.isActive ? 'Active' : 'Inactive'}</span>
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
                        <DropdownMenuItem onClick={() => handleOpenView(partner)} className="gap-2 text-xs">
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Details</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleOpenEdit(partner)} className="gap-2 text-xs">
                          <Edit2 className="w-3.5 h-3.5" />
                          <span>Edit Partner</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => handleOpenDelete(partner)}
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
              Showing page {page} of {totalPages} ({total} total partners)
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
      <PartnerFormDrawer
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingPartner(null);
        }}
        partner={editingPartner}
      />

      <PartnerDetailsDrawer
        isOpen={isDetailsOpen}
        onClose={() => {
          setIsDetailsOpen(false);
          setViewingPartner(null);
        }}
        partner={viewingPartner}
        onEdit={(p) => {
          setEditingPartner(p);
          setIsFormOpen(true);
        }}
      />

      <PartnerDeleteModal
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setPartnerToDelete(null);
        }}
        partner={partnerToDelete}
      />
    </div>
  );
};
