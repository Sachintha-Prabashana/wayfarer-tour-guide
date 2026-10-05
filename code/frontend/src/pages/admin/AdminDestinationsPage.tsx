import React, { useState } from 'react';
import {
  MapPin,
  Plus,
  Search,
  Sparkles,
  Edit2,
  Trash2,
  Eye,
  RefreshCw,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import {
  useDestinationsQuery,
  useUpdateDestinationMutation,
} from '@/hooks/queries/useDestinationsQuery';
import { DestinationMetricsCards } from '@/components/admin/destinations/DestinationMetricsCards';
import { DestinationFormDrawer } from '@/components/admin/destinations/DestinationFormDrawer';
import { DestinationDetailsDrawer } from '@/components/admin/destinations/DestinationDetailsDrawer';
import { DestinationDeleteDrawer } from '@/components/admin/destinations/DestinationDeleteDrawer';
import { SRI_LANKA_REGIONS, type Destination } from '@/types/destination';

export const AdminDestinationsPage: React.FC = () => {
  // Query Filters State
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [search, setSearch] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [featuredOnly, setFeaturedOnly] = useState<boolean | undefined>(undefined);

  // Drawer States
  const [isFormDrawerOpen, setIsFormDrawerOpen] = useState(false);
  const [editingDestination, setEditingDestination] = useState<Destination | null>(null);

  const [isDetailsDrawerOpen, setIsDetailsDrawerOpen] = useState(false);
  const [viewingDestination, setViewingDestination] = useState<Destination | null>(null);

  const [isDeleteDrawerOpen, setIsDeleteDrawerOpen] = useState(false);
  const [destinationToDelete, setDestinationToDelete] = useState<Destination | null>(null);

  // Fetch backend data
  const { data, isLoading, isFetching, refetch } = useDestinationsQuery({
    page,
    limit,
    search: search.trim() || undefined,
    region: selectedRegion === 'all' ? undefined : selectedRegion,
    isFeatured: featuredOnly,
  });

  const updateMutation = useUpdateDestinationMutation();

  const destinations = data?.data || [];
  const total = data?.total || 0;
  const totalPages = data?.totalPages || 1;

  const handleToggleFeatured = (dest: Destination) => {
    updateMutation.mutate({
      id: dest.id,
      data: { isFeatured: !dest.isFeatured },
    });
  };

  const handleOpenCreate = () => {
    setEditingDestination(null);
    setIsFormDrawerOpen(true);
  };

  const handleOpenEdit = (dest: Destination) => {
    setEditingDestination(dest);
    setIsFormDrawerOpen(true);
  };

  const handleOpenView = (dest: Destination) => {
    setViewingDestination(dest);
    setIsDetailsDrawerOpen(true);
  };

  const handleOpenDelete = (dest: Destination) => {
    setDestinationToDelete(dest);
    setIsDeleteDrawerOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Top Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-[#1F1B26] via-[#2D2638] to-[#1F1B26] text-white border border-[#7C7296]/30 shadow-xl">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8069BF]/30 border border-[#8069BF]/50 text-[#C9A74D] text-xs font-bold">
            <MapPin className="w-3.5 h-3.5" />
            <span>Sri Lanka Destinations Catalog</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-outfit">
            Destination Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 font-light max-w-xl">
            Add exotic Sri Lankan hotspots, manage regional categorizations, upload Cloudinary photography, and spotlight signature locations.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
            className="rounded-xl text-xs font-semibold bg-white/5 border-white/20 text-slate-200 hover:bg-white/10 hover:text-white"
          >
            <RefreshCw className={`w-3.5 h-3.5 mr-1 ${isFetching ? 'animate-spin' : ''}`} />
            Refresh
          </Button>

          <Button
            size="sm"
            onClick={handleOpenCreate}
            className="rounded-xl text-xs font-bold bg-[#8069BF] hover:bg-[#6752A5] text-white shadow-lg shadow-[#8069BF]/30 flex items-center gap-1.5 px-4 py-2"
          >
            <Plus className="w-4 h-4" />
            Add Destination
          </Button>
        </div>
      </div>

      {/* KPI Metrics */}
      <DestinationMetricsCards total={total} destinations={destinations} />

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#7C7296]/15 shadow-sm flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by name or slug..."
            className="w-full bg-[#F4F3F7] rounded-xl pl-9 pr-4 py-2 text-xs font-medium text-[#1F1B26] placeholder-slate-400 outline-none focus:ring-2 focus:ring-[#8069BF]/30 transition"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          {/* Region Filter */}
          <select
            value={selectedRegion}
            onChange={(e) => {
              setSelectedRegion(e.target.value);
              setPage(1);
            }}
            className="bg-[#F4F3F7] border border-[#7C7296]/20 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-[#8069BF]/30"
          >
            <option value="all">All Regions</option>
            {SRI_LANKA_REGIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>

          {/* Featured Toggle */}
          <button
            type="button"
            onClick={() => {
              setFeaturedOnly((prev) => (prev === true ? undefined : true));
              setPage(1);
            }}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              featuredOnly === true
                ? 'bg-[#C9A74D] text-[#1F1B26] shadow-sm'
                : 'bg-[#F4F3F7] text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Featured Spotlight</span>
          </button>
        </div>
      </div>

      {/* Destinations Table */}
      <div className="bg-white rounded-2xl border border-[#7C7296]/15 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-12 text-center text-slate-400 text-xs flex items-center justify-center gap-2">
            <RefreshCw className="w-4 h-4 animate-spin text-[#8069BF]" />
            Loading destinations from backend...
          </div>
        ) : destinations.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <MapPin className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-sm font-bold text-slate-700">No destinations found</p>
            <p className="text-xs text-slate-400">Try adjusting your filters or create a new destination.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F4F3F7] text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-[#7C7296]/15">
                <tr>
                  <th className="py-3.5 px-4">Destination</th>
                  <th className="py-3.5 px-4">Region</th>
                  <th className="py-3.5 px-4">Linked Tours</th>
                  <th className="py-3.5 px-4">Spotlight</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {destinations.map((dest) => (
                  <tr key={dest.id} className="hover:bg-slate-50/70 transition">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-10 rounded-lg overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                          {dest.imageUrl ? (
                            <img
                              src={dest.imageUrl}
                              alt={dest.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-300">
                              <MapPin className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                        <div>
                          <div className="font-bold text-[#1F1B26] text-sm">{dest.name}</div>
                          <div className="text-[11px] text-slate-400 font-mono">/{dest.slug}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#8069BF]/10 text-[#8069BF]">
                        {dest.region || 'Unassigned'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-bold text-[11px]">
                        {dest.toursCount ?? 0} packages
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => handleToggleFeatured(dest)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition flex items-center gap-1 cursor-pointer ${
                          dest.isFeatured
                            ? 'bg-[#C9A74D]/20 text-[#C9A74D] border border-[#C9A74D]/40'
                            : 'bg-slate-100 text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        <Sparkles className="w-3 h-3" />
                        {dest.isFeatured ? 'Featured' : 'Standard'}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleOpenView(dest)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-[#8069BF] hover:bg-[#8069BF]/10 transition cursor-pointer"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(dest)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-[#8069BF] hover:bg-[#8069BF]/10 transition cursor-pointer"
                          title="Edit Destination"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenDelete(dest)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                          title="Delete Destination"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">
              Showing page {page} of {totalPages} ({total} total)
            </span>
            <div className="flex gap-1.5">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-lg text-xs"
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded-lg text-xs"
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Slide Drawers */}
      <DestinationFormDrawer
        isOpen={isFormDrawerOpen}
        onClose={() => {
          setIsFormDrawerOpen(false);
          setEditingDestination(null);
        }}
        destination={editingDestination}
      />

      <DestinationDetailsDrawer
        isOpen={isDetailsDrawerOpen}
        onClose={() => {
          setIsDetailsDrawerOpen(false);
          setViewingDestination(null);
        }}
        destination={viewingDestination}
        onEdit={(dest) => {
          setEditingDestination(dest);
          setIsFormDrawerOpen(true);
        }}
      />

      <DestinationDeleteDrawer
        isOpen={isDeleteDrawerOpen}
        onClose={() => {
          setIsDeleteDrawerOpen(false);
          setDestinationToDelete(null);
        }}
        destination={destinationToDelete}
      />
    </div>
  );
};
