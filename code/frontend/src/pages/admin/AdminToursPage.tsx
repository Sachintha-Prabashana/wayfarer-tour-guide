import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react';

const INITIAL_FILTERS: TourAdminFilterState = {
  searchQuery: '',
  category: 'all',
  status: 'all',
  duration: 'all',
  vehicle: 'all',
  sortBy: 'newest',
};

export const AdminToursPage: React.FC = () => {
  const navigate = useNavigate();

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
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-outfit text-[#1F1B26]">
            Tour & Itinerary Packages
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage your catalog of signature tours, all-inclusive packages, and custom itineraries.
          </p>
        </div>

        <Button
          onClick={() => navigate(ADMIN_ROUTES.TOUR_CREATE)}
          className="rounded-xl bg-[#8069BF] hover:bg-[#6D57A5] text-white font-bold text-xs shadow-md shadow-[#8069BF]/20 gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create Tour Package</span>
        </Button>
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
