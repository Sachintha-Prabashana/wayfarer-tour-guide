import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ADMIN_ROUTES } from '@/routes/routePaths';
import { tourService } from '@/services/tourService';
import type { TourPackage, VehicleCompatibilityType } from '@/types/tour';
import { TourMetricsCards } from '@/components/admin/tours/TourMetricsCards';
import {
  TourAdminFilterConsole,
  type TourAdminFilterState,
} from '@/components/admin/tours/TourAdminFilterConsole';
import { TourAdminTable } from '@/components/admin/tours/TourAdminTable';
import { TourDeleteConfirmModal } from '@/components/admin/tours/TourDeleteConfirmModal';
import { Button } from '@/components/ui/Button';
import { Compass, Plus, RotateCcw, Sparkles, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export const AdminToursPage: React.FC = () => {
  const navigate = useNavigate();

  // Reactive state from tourService (lazy initializer to prevent cascading renders)
  const [tours, setTours] = useState<TourPackage[]>(() => tourService.getAllTours(true));

  // Delete modal state
  const [tourToDelete, setTourToDelete] = useState<TourPackage | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Filter state
  const [filters, setFilters] = useState<TourAdminFilterState>({
    searchQuery: '',
    category: 'all',
    status: 'all',
    duration: 'all',
    vehicle: 'all',
    sortBy: 'newest',
  });

  // Subscribe to reactive updates from tourService
  const refreshTours = useCallback(() => {
    setTours(tourService.getAllTours(true));
  }, []);

  useEffect(() => {
    const unsub = tourService.subscribe(refreshTours);
    return () => unsub();
  }, [refreshTours]);

  // Handlers for quick toggles and actions
  const handleTogglePublish = (tour: TourPackage) => {
    const updated = tourService.togglePublishStatus(tour.id);
    if (updated) {
      if (updated.isPublished !== false) {
        toast.success(`Published "${updated.title}" live for guests!`, {
          icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" />,
        });
      } else {
        toast.info(`Moved "${updated.title}" to Drafts (Hidden from website).`);
      }
    }
  };

  const handleToggleFeatured = (tour: TourPackage) => {
    const updated = tourService.toggleFeaturedStatus(tour.id);
    if (updated) {
      if (updated.featured) {
        toast.success(`Set "${updated.title}" as Signature Featured Tour!`, {
          icon: <Sparkles className="w-4 h-4 text-[#C9A74D]" />,
        });
      } else {
        toast.info(`Removed "${updated.title}" from Featured Spotlight.`);
      }
    }
  };

  const handleDuplicate = (tour: TourPackage) => {
    const duplicated = tourService.duplicateTour(tour.id);
    if (duplicated) {
      toast.success(`Created clone "${duplicated.title}" in Drafts!`);
    } else {
      toast.error('Failed to duplicate tour package.');
    }
  };

  const handleConfirmDelete = () => {
    if (!tourToDelete) return;
    setIsDeleting(true);
    try {
      const success = tourService.deleteTour(tourToDelete.id);
      if (success) {
        toast.success(`Tour "${tourToDelete.title}" deleted permanently.`);
      } else {
        toast.error('Could not delete tour.');
      }
    } finally {
      setIsDeleting(false);
      setTourToDelete(null);
    }
  };

  const handleResetCatalog = () => {
    if (
      window.confirm(
        'Reset all tour packages back to factory seed dataset? Any custom created tours will be reset.',
      )
    ) {
      tourService.resetToDefault();
      toast.success('Tour catalog restored to default Sri Lanka packages.');
    }
  };

  const handleResetFilters = () => {
    setFilters({
      searchQuery: '',
      category: 'all',
      status: 'all',
      duration: 'all',
      vehicle: 'all',
      sortBy: 'newest',
    });
  };

  // Filter and sort logic
  const filteredTours = useMemo(() => {
    let result = [...tours];

    // 1. Search query
    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase().trim();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.subtitle?.toLowerCase().includes(q) ||
          t.id.toLowerCase().includes(q) ||
          t.destinations?.some((d) => d.toLowerCase().includes(q)) ||
          t.highlights?.some((h) => h.toLowerCase().includes(q)),
      );
    }

    // 2. Category
    if (filters.category !== 'all') {
      result = result.filter((t) => t.category === filters.category);
    }

    // 3. Status
    if (filters.status === 'published') {
      result = result.filter((t) => t.isPublished !== false);
    } else if (filters.status === 'draft') {
      result = result.filter((t) => t.isPublished === false);
    } else if (filters.status === 'featured') {
      result = result.filter((t) => t.featured);
    }

    // 4. Duration
    if (filters.duration !== 'all') {
      if (filters.duration === '1-3') {
        result = result.filter((t) => t.durationDays <= 3);
      } else if (filters.duration === '4-7') {
        result = result.filter((t) => t.durationDays >= 4 && t.durationDays <= 7);
      } else if (filters.duration === '8-14') {
        result = result.filter((t) => t.durationDays >= 8 && t.durationDays <= 14);
      } else if (filters.duration === '15+') {
        result = result.filter((t) => t.durationDays >= 15);
      }
    }

    // 5. Vehicle
    if (filters.vehicle !== 'all') {
      result = result.filter(
        (t) =>
          t.supportedVehicles &&
          t.supportedVehicles.includes(filters.vehicle as VehicleCompatibilityType),
      );
    }

    // 6. Sort
    result.sort((a, b) => {
      if (filters.sortBy === 'price-low') return (a.priceUSD || 0) - (b.priceUSD || 0);
      if (filters.sortBy === 'price-high') return (b.priceUSD || 0) - (a.priceUSD || 0);
      if (filters.sortBy === 'duration-low') return a.durationDays - b.durationDays;
      if (filters.sortBy === 'duration-high') return b.durationDays - a.durationDays;
      if (filters.sortBy === 'title') return a.title.localeCompare(b.title);
      // default: newest
      return (b.createdAt || '').localeCompare(a.createdAt || '');
    });

    return result;
  }, [tours, filters]);

  return (
    <div className="space-y-6">
      {/* Top Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-[#1F1B26] via-[#2D2638] to-[#1F1B26] text-white border border-[#7C7296]/30 shadow-xl">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8069BF]/30 border border-[#8069BF]/50 text-[#C9A74D] text-xs font-bold">
            <Compass className="w-3.5 h-3.5" />
            <span>Tour & Package Management</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-outfit">
            Curated Tour Packages
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 font-light max-w-xl">
            Create, customize itineraries, manage day-by-day schedules, toggle live visibility, and
            link private chauffeured fleet options.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={handleResetCatalog}
            className="rounded-xl text-xs font-semibold bg-white/5 border-white/20 text-slate-200 hover:bg-white/10 hover:text-white"
            title="Reset to factory catalog"
          >
            <RotateCcw className="w-3.5 h-3.5 mr-1" />
            Reset Data
          </Button>

          <Button
            size="sm"
            onClick={() => navigate(ADMIN_ROUTES.TOUR_CREATE)}
            className="rounded-xl text-xs font-bold bg-[#8069BF] hover:bg-[#6752A5] text-white shadow-lg shadow-[#8069BF]/30 flex items-center gap-1.5 px-4 py-2"
          >
            <Plus className="w-4 h-4" />
            Create New Tour
          </Button>
        </div>
      </div>

      {/* KPI Metrics Cards */}
      <TourMetricsCards tours={tours} />

      {/* Filter and Search Bar */}
      <TourAdminFilterConsole
        filters={filters}
        onChange={setFilters}
        onReset={handleResetFilters}
        totalFiltered={filteredTours.length}
        totalAvailable={tours.length}
      />

      {/* Main Tour Catalog Table & Cards */}
      <TourAdminTable
        tours={filteredTours}
        onTogglePublish={handleTogglePublish}
        onToggleFeatured={handleToggleFeatured}
        onDuplicate={handleDuplicate}
        onDeleteRequest={(t) => setTourToDelete(t)}
      />

      {/* Delete Confirmation Dialog */}
      <TourDeleteConfirmModal
        isOpen={!!tourToDelete}
        tour={tourToDelete}
        onClose={() => setTourToDelete(null)}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
      />
    </div>
  );
};
