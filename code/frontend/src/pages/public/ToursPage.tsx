import React, { useState, useMemo } from 'react';
import { usePublicToursQuery } from '@/hooks/queries/useToursQuery';
import { SeoHead } from '@/components/common/SeoHead';
import { TourHeaderStats } from '@/components/tours/TourHeaderStats';
import { TourFilterConsole, type FilterState } from '@/components/tours/TourFilterConsole';
import { TourCard } from '@/components/tours/TourCard';
import { TourPagination } from '@/components/tours/TourPagination';
import { TourEmptyState } from '@/components/tours/TourEmptyState';
import { TourCustomBanner } from '@/components/tours/TourCustomBanner';
import type { TourPackage, TourCategory } from '@/types/tour';
import sigiriyaImg from '@/assets/images/sigiriya_hero_bg.jpg';
import { Loader2 } from 'lucide-react';

const ITEMS_PER_PAGE = 6;

export const ToursPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const { data, isLoading } = usePublicToursQuery({ limit: 100 });

  const tours: TourPackage[] = useMemo(() => {
    if (!data?.data) return [];
    return data.data.map((item) => {
      const price = item.basePrice ? Number(item.basePrice) : 450;
      const destinationNames =
        item.destinations && item.destinations.length > 0
          ? item.destinations.map((d) => d.name)
          : item.destination?.name
          ? [item.destination.name]
          : [];

      return {
        id: item.id,
        title: item.title,
        slug: item.slug,
        tourType: item.tourType,
        category: (item.tourType?.toLowerCase() as TourCategory) || 'cultural',
        categoryLabel: item.tourType || 'Curated Tour',
        badge: item.isFeatured ? 'Featured' : undefined,
        destinations: destinationNames,
        supportedVehicles: ['Sedan', 'SUV', 'Van'],
        durationDays: item.durationDays,
        durationNights: item.durationNights || Math.max(0, item.durationDays - 1),
        priceUSD: price,
        basePrice: price,
        rating: 5.0,
        reviewsCount: 0,
        featured: item.isFeatured,
        isFeatured: item.isFeatured,
        isPublished: item.status === 'PUBLISHED',
        status: item.status,
        image: item.imageUrl || sigiriyaImg,
        imageUrl: item.imageUrl || '',
        galleryImages: [],
        overview: item.description || '',
        description: item.description || '',
        highlights: [],
        included: [],
        inclusions: [],
        excluded: [],
        exclusions: [],
        itinerary: [],
      };
    });
  }, [data]);

  // Filter State
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    selectedDestination: 'all',
    selectedDuration: 'all',
    selectedVehicles: [],
    selectedCategory: 'all',
    maxPriceUSD: 2000,
    sortBy: 'recommended',
  });

  // Extract all unique destinations across published tours for the filter dropdown
  const availableDestinations = useMemo(() => {
    const set = new Set<string>();
    tours.forEach((tour) => {
      tour.destinations?.forEach((d) => set.add(d));
    });
    return Array.from(set).sort();
  }, [tours]);

  // Handler for changing individual filters
  const handleFilterChange = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1); // Reset to page 1 on any filter change
  };

  // Handler to reset all filters
  const handleResetFilters = () => {
    setFilters({
      searchQuery: '',
      selectedDestination: 'all',
      selectedDuration: 'all',
      selectedVehicles: [],
      selectedCategory: 'all',
      maxPriceUSD: 2000,
      sortBy: 'recommended',
    });
    setCurrentPage(1);
  };

  // Filtered & Sorted Tours
  const filteredTours = useMemo(() => {
    return tours
      .filter((tour) => {
        // 1. Search Query Filter (Title, Subtitle, Highlights, Destinations, Route Waypoints)
        if (filters.searchQuery.trim()) {
          const q = filters.searchQuery.toLowerCase();
          const matchesTitle = tour.title.toLowerCase().includes(q);
          const matchesSubtitle = (tour.subtitle || tour.description || '').toLowerCase().includes(q);
          const matchesHighlights = (tour.highlights || []).some((h) => h.toLowerCase().includes(q));
          const matchesDestinations = tour.destinations?.some((d) => d.toLowerCase().includes(q));
          const matchesWaypoints = tour.routeWaypoints?.some((w) => w.toLowerCase().includes(q)) ?? false;
          if (!matchesTitle && !matchesSubtitle && !matchesHighlights && !matchesDestinations && !matchesWaypoints) {
            return false;
          }
        }

        // 2. Destination Filter
        if (filters.selectedDestination !== 'all') {
          const destMatch = tour.destinations?.some(
            (d) => d.toLowerCase() === filters.selectedDestination.toLowerCase(),
          );
          if (!destMatch) return false;
        }

        // 3. Category Filter
        if (filters.selectedCategory !== 'all' && tour.category !== filters.selectedCategory) {
          return false;
        }

        // 4. Duration Filter
        const days = tour.durationDays || 1;
        if (filters.selectedDuration === 'single-day' && days !== 1) return false;
        if (filters.selectedDuration === 'short' && (days < 2 || days > 3)) return false;
        if (filters.selectedDuration === 'medium' && (days < 4 || days > 7)) return false;
        if (filters.selectedDuration === 'long' && days < 8) return false;

        // 5. Vehicle Type Compatibility Filter
        if (filters.selectedVehicles.length > 0) {
          const hasCompatibleVehicle = filters.selectedVehicles.some((veh) =>
            tour.supportedVehicles?.includes(veh),
          );
          if (!hasCompatibleVehicle) return false;
        }

        // 6. Max Price Filter
        const price = Number(tour.basePrice ?? tour.priceUSD ?? 0);
        if (price > filters.maxPriceUSD) return false;

        return true;
      })
      .sort((a, b) => {
        const priceA = Number(a.basePrice ?? a.priceUSD ?? 0);
        const priceB = Number(b.basePrice ?? b.priceUSD ?? 0);
        const daysA = a.durationDays || 1;
        const daysB = b.durationDays || 1;

        if (filters.sortBy === 'price-asc') return priceA - priceB;
        if (filters.sortBy === 'price-desc') return priceB - priceA;
        if (filters.sortBy === 'duration-asc') return daysA - daysB;
        if (filters.sortBy === 'duration-desc') return daysB - daysA;
        return (b.rating || 5) - (a.rating || 5); // 'recommended' defaults to highest rating
      });
  }, [filters, tours]);

  // Check if any non-default filter is active
  const hasActiveFilters = useMemo(() => {
    return (
      filters.searchQuery !== '' ||
      filters.selectedDestination !== 'all' ||
      filters.selectedDuration !== 'all' ||
      filters.selectedVehicles.length > 0 ||
      filters.selectedCategory !== 'all' ||
      filters.maxPriceUSD < 2000
    );
  }, [filters]);

  // Pagination slicing
  const totalPages = Math.ceil(filteredTours.length / ITEMS_PER_PAGE);
  const paginatedTours = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredTours.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredTours, currentPage]);

  return (
    <div className="min-h-screen bg-[#faf8f5] text-slate-800 pb-24">
      <SeoHead
        title="Curated Sri Lanka Tour Packages & Private Itineraries"
        description="Browse all handcrafted Sri Lanka multi-day tour packages, cultural heritage trails, wildlife safaris, and luxury private chauffeur experiences."
        canonicalUrl="/tours"
      />
      {/* 1. Header & Quick Stats Bar */}
      <TourHeaderStats
        totalPublishedCount={tours.length}
        filteredCount={filteredTours.length}
      />

      {/* 2. Filters & Sorting Controls */}
      <TourFilterConsole
        filters={filters}
        onFilterChange={handleFilterChange}
        onResetFilters={handleResetFilters}
        hasActiveFilters={hasActiveFilters}
        availableDestinations={availableDestinations}
      />

      {/* 3. Tour & Package Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {/* Results Counter Header */}
        <div className="flex items-center justify-between mb-6 text-sm font-semibold text-slate-600">
          <div>
            Showing <span className="text-[#1b3829] font-bold">{filteredTours.length}</span> curated tour package{filteredTours.length === 1 ? '' : 's'}
          </div>

          {totalPages > 1 && (
            <div className="text-xs text-slate-400">
              Page {currentPage} of {totalPages}
            </div>
          )}
        </div>

        {/* Loading / Empty State vs Tour Cards Grid */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center p-24 text-slate-500 gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-[#8069bf]" />
            <span className="text-sm font-semibold">Loading curated tour packages...</span>
          </div>
        ) : filteredTours.length === 0 ? (
          <TourEmptyState onResetFilters={handleResetFilters} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedTours.map((tour) => {
              const imageSrc = tour.image || tour.imageUrl || sigiriyaImg;
              return (
                <TourCard
                  key={tour.id}
                  tour={tour}
                  imageSrc={imageSrc}
                />
              );
            })}
          </div>
        )}

        {/* 5. Pagination Controls */}
        {!isLoading && filteredTours.length > 0 && (
          <TourPagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredTours.length}
            itemsPerPage={ITEMS_PER_PAGE}
            onPageChange={(page) => setCurrentPage(page)}
          />
        )}
      </section>

      {/* 4. Custom Tour Banner */}
      <TourCustomBanner />
    </div>
  );
};
