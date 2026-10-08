import React, { useState } from 'react';
import { ADMIN_ROUTES } from '@/routes/routePaths';
import {
  useAdminToursQuery,
  useUpdateTourStatusMutation,
  useDeleteTourMutation,
} from '@/hooks/queries/useToursQuery';
import type { TourSummary, TourStatus, TourType } from '@/types/tour';
import { TourMetricsCards } from '@/components/admin/tours/TourMetricsCards';
import {
  TourAdminFilterConsole,
  type TourAdminFilterState,
} from '@/components/admin/tours/TourAdminFilterConsole';
import { TourAdminTable } from '@/components/admin/tours/TourAdminTable';
import { TourDeleteConfirmModal } from '@/components/admin/tours/TourDeleteConfirmModal';
import { AdminButton } from '@/components/admin/common/AdminButton';
import { Plus, Compass } from 'lucide-react';

const INITIAL_FILTERS: TourAdminFilterState = {
  searchQuery: '',
  category: 'all',
  status: 'all',
  duration: 'all',
  vehicle: 'all',
  sortBy: 'newest',
};

export const AdminToursPage: React.FC = () => {

  // Filters & Pagination State
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<TourAdminFilterState>(INITIAL_FILTERS);

  // Query Backend
  const { data, isLoading } = useAdminToursQuery({
    page,
    limit: 10,
    search: filters.searchQuery.trim() || undefined,
    status: filters.status !== 'all' ? (filters.status.toUpperCase() as TourStatus) : undefined,
    tourType: filters.category !== 'all' ? (filters.category.toUpperCase() as TourType) : undefined,
  });

  // Modal State
  const [tourToDelete, setTourToDelete] = useState<TourSummary | null>(null);

  // Mutations
  const updateStatusMutation = useUpdateTourStatusMutation();
  const deleteMutation = useDeleteTourMutation(() => setTourToDelete(null));

  const tours = data?.data || [];
  const total = data?.total || 0;
  const totalPages = data?.totalPages || 1;

  const handleTogglePublish = (tour: TourSummary) => {
    const isCurrentlyPublished = tour.status === 'PUBLISHED';
    const nextStatus: TourStatus = isCurrentlyPublished ? 'DRAFT' : 'PUBLISHED';
    updateStatusMutation.mutate({ id: tour.id, status: nextStatus });
  };

  const handleConfirmDelete = () => {
    if (!tourToDelete) return;
    deleteMutation.mutate(tourToDelete.id);
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setPage(1);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/70 backdrop-blur-md p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#8069BF]/15 text-[#8069BF]">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-extrabold text-[#1F1B26] font-outfit">
              Tour & Itinerary Packages
            </h2>
          </div>
          <p className="text-xs text-[#79767D]">
            Manage your catalog of signature tours, all-inclusive packages, and custom itineraries.
          </p>
        </div>

        <AdminButton
          to={ADMIN_ROUTES.TOUR_CREATE}
          icon={<Plus className="w-4 h-4" />}
        >
          Create Tour Package
        </AdminButton>
      </div>

      {/* Metrics Cards */}
      <TourMetricsCards tours={tours} totalCount={total} />

      {/* Filters Console */}
      <TourAdminFilterConsole
        filters={filters}
        onChange={(newFilters) => {
          setFilters(newFilters);
          setPage(1);
        }}
        onReset={handleResetFilters}
        totalFiltered={tours.length}
        totalAvailable={total}
      />

      {/* Table */}
      <TourAdminTable
        tours={tours}
        isLoading={isLoading}
        page={page}
        totalPages={totalPages}
        total={total}
        onPageChange={setPage}
        onTogglePublish={handleTogglePublish}
        onDeleteRequest={(tour) => setTourToDelete(tour)}
      />

      {/* Delete Confirmation Modal */}
      <TourDeleteConfirmModal
        isOpen={!!tourToDelete}
        tour={tourToDelete}
        isDeleting={deleteMutation.isPending}
        onClose={() => setTourToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};
