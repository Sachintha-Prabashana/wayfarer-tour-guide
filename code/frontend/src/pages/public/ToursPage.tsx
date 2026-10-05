import React, { useState, useMemo, useEffect } from 'react'
import { tourService } from '@/services/tourService'
import { TourHeaderStats } from '@/components/tours/TourHeaderStats'
import { TourFilterConsole, type FilterState } from '@/components/tours/TourFilterConsole'
import { TourCard } from '@/components/tours/TourCard'
import { TourPagination } from '@/components/tours/TourPagination'
import { TourEmptyState } from '@/components/tours/TourEmptyState'
import { TourCustomBanner } from '@/components/tours/TourCustomBanner'
import type { TourPackage } from '@/types/tour'

import teaImg from '@/assets/images/ceylon_tea_highlands.jpg'
import sigiriyaImg from '@/assets/images/sigiriya_hero_bg.jpg'
import sigiriyaSquareImg from '@/assets/images/sigiriya.jpg'
import yalaImg from '@/assets/images/yala_leopards_safari.jpg'
import yalaAltImg from '@/assets/images/yala.jpg'
import nineArchImg from '@/assets/images/nine_arch.jpg'
import nineArchBridgeImg from '@/assets/images/ella_nine_arch_bridge.jpg'
import kandyImg from '@/assets/images/kandy_temple_lake.jpg'
import galleImg from '@/assets/images/galle_fort_ramparts.jpg'
import mirissaImg from '@/assets/images/mirissa.jpg'
import vanImg from '@/assets/images/van.jpg'

const TOUR_IMAGES: Record<string, string> = {
  'cultural-triangle-sigiriya-kandy': teaImg,
  'ella-hill-country-scenic': sigiriyaImg,
  'southern-beach-whale-watching': yalaImg,
  'yala-wildlife-safari-expedition': yalaAltImg,
  'colombo-kandy-galle-day-tour': kandyImg,
  'honeymoon-coastal-luxury-escape': mirissaImg,
  'sigiriya-rock-dambulla-day-tour': sigiriyaSquareImg,
  'ceylon-tea-country-railway-journey': nineArchBridgeImg,
  'family-island-explorer-tour': vanImg,
  'knuckles-range-trekking-adventure': nineArchImg,
  'sinharaja-rainforest-eco-expedition': yalaAltImg,
  'galle-fort-mirissa-coast-day-tour': galleImg,
  'royal-kingdoms-heritage-grand-tour': sigiriyaImg,
  'bentota-water-sports-beach-break': mirissaImg,
}

const ITEMS_PER_PAGE = 6

export const ToursPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [tours, setTours] = useState<TourPackage[]>(() => tourService.getAllTours(false))

  useEffect(() => {
    const unsub = tourService.subscribe(() => {
      setTours(tourService.getAllTours(false))
    })
    return () => unsub()
  }, [])

  // Filter State
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    selectedDestination: 'all',
    selectedDuration: 'all',
    selectedVehicles: [],
    selectedCategory: 'all',
    maxPriceUSD: 2000,
    sortBy: 'recommended',
  })

  // Extract all unique destinations across published tours for the filter dropdown
  const availableDestinations = useMemo(() => {
    const set = new Set<string>()
    tours.forEach((tour) => {
      tour.destinations?.forEach((d) => set.add(d))
    })
    return Array.from(set).sort()
  }, [tours])

  // Handler for changing individual filters
  const handleFilterChange = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
    setCurrentPage(1) // Reset to page 1 on any filter change
  }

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
    })
    setCurrentPage(1)
  }

  // Filtered & Sorted Tours
  const filteredTours = useMemo(() => {
    return tours.filter((tour) => {
      // 1. Search Query Filter (Title, Subtitle, Highlights, Destinations, Route Waypoints)
      if (filters.searchQuery.trim()) {
        const q = filters.searchQuery.toLowerCase()
        const matchesTitle = tour.title.toLowerCase().includes(q)
        const matchesSubtitle = tour.subtitle.toLowerCase().includes(q)
        const matchesHighlights = tour.highlights.some((h) => h.toLowerCase().includes(q))
        const matchesDestinations = tour.destinations?.some((d) => d.toLowerCase().includes(q))
        const matchesWaypoints = tour.routeWaypoints?.some((w) => w.toLowerCase().includes(q)) ?? false
        if (!matchesTitle && !matchesSubtitle && !matchesHighlights && !matchesDestinations && !matchesWaypoints) {
          return false
        }
      }

      // 2. Destination Filter
      if (filters.selectedDestination !== 'all') {
        const destMatch = tour.destinations?.some(
          (d) => d.toLowerCase() === filters.selectedDestination.toLowerCase()
        )
        if (!destMatch) return false
      }

      // 3. Category Filter
      if (filters.selectedCategory !== 'all' && tour.category !== filters.selectedCategory) {
        return false
      }

      // 4. Duration Filter
      if (filters.selectedDuration === 'single-day' && tour.durationDays !== 1) return false
      if (filters.selectedDuration === 'short' && (tour.durationDays < 2 || tour.durationDays > 3)) return false
      if (filters.selectedDuration === 'medium' && (tour.durationDays < 4 || tour.durationDays > 7)) return false
      if (filters.selectedDuration === 'long' && tour.durationDays < 8) return false

      // 5. Vehicle Type Compatibility Filter
      if (filters.selectedVehicles.length > 0) {
        const hasCompatibleVehicle = filters.selectedVehicles.some((veh) =>
          tour.supportedVehicles?.includes(veh)
        )
        if (!hasCompatibleVehicle) return false
      }

      // 6. Max Price Filter
      if (tour.priceUSD > filters.maxPriceUSD) return false

      return true
    }).sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.priceUSD - b.priceUSD
      if (filters.sortBy === 'price-desc') return b.priceUSD - a.priceUSD
      if (filters.sortBy === 'duration-asc') return a.durationDays - b.durationDays
      if (filters.sortBy === 'duration-desc') return b.durationDays - a.durationDays
      return b.rating - a.rating // 'recommended' defaults to highest rating
    })
  }, [filters])

  // Check if any non-default filter is active
  const hasActiveFilters = useMemo(() => {
    return (
      filters.searchQuery !== '' ||
      filters.selectedDestination !== 'all' ||
      filters.selectedDuration !== 'all' ||
      filters.selectedVehicles.length > 0 ||
      filters.selectedCategory !== 'all' ||
      filters.maxPriceUSD < 2000
    )
  }, [filters])

  // Pagination slicing
  const totalPages = Math.ceil(filteredTours.length / ITEMS_PER_PAGE)
  const paginatedTours = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredTours.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }, [filteredTours, currentPage])

  return (
    <div className="min-h-screen bg-[#faf8f5] text-slate-800 pb-24">
      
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

      {/* 3. Tour & Package Cards Grid / 5. Empty State & Pagination */}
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

        {/* Empty State vs Tour Cards Grid */}
        {filteredTours.length === 0 ? (
          <TourEmptyState onResetFilters={handleResetFilters} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedTours.map((tour) => {
              const imageSrc = tour.image || TOUR_IMAGES[tour.id] || sigiriyaImg
              return (
                <TourCard
                  key={tour.id}
                  tour={tour}
                  imageSrc={imageSrc}
                />
              )
            })}
          </div>
        )}

        {/* 5. Pagination Controls */}
        <TourPagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredTours.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={(page) => setCurrentPage(page)}
        />
      </section>

      {/* 4. Custom Tour Banner */}
      <TourCustomBanner />

    </div>
  )
}
