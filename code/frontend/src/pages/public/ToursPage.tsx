import React, { useState, useMemo } from 'react'
import { Search, ArrowUpDown, X, Compass } from 'lucide-react'
import { TOURS_DATA, type TourPackage } from '@/data/toursData'
import { TourCard } from '@/components/tours/TourCard'
import { TourQuickViewModal } from '@/components/tours/TourQuickViewModal'
import { useCurrency } from '@/hooks/useCurrency'

import teaImg from '@/assets/images/ceylon_tea_highlands.jpg'
import sigiriyaImg from '@/assets/images/sigiriya_hero_bg.jpg'
import yalaImg from '@/assets/images/yala_leopards_safari.jpg'
import ellaImg from '@/assets/images/ella_nine_arch_bridge.jpg'
import galleImg from '@/assets/images/galle_fort_ramparts.jpg'
import kandyImg from '@/assets/images/kandy_temple_lake.jpg'

const TOUR_IMAGES: Record<string, string> = {
  'cultural-triangle-sigiriya-kandy': sigiriyaImg,
  'ella-hill-country-scenic': ellaImg,
  'yala-wildlife-coastal-safari': yalaImg,
  'tea-trails-ceylon-heritage': teaImg,
  'southern-coast-whale-watching': galleImg,
  'ultimate-sri-lanka-round-island': kandyImg,
}

export const ToursPage: React.FC = () => {
  const { formatPrice } = useCurrency()
  const [activeQuickViewTour, setActiveQuickViewTour] = useState<TourPackage | null>(null)

  // Filters State
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedDuration, setSelectedDuration] = useState<string>('all')
  const [maxPriceUSD, setMaxPriceUSD] = useState<number>(2000)
  const [sortBy, setSortBy] = useState<'recommended' | 'price-asc' | 'price-desc' | 'duration-asc' | 'duration-desc'>('recommended')

  // Categories list
  const categories = [
    { id: 'all', label: 'All Styles' },
    { id: 'cultural', label: 'Cultural Heritage' },
    { id: 'adventure', label: 'Highland Adventure' },
    { id: 'wildlife', label: 'Wildlife Safari' },
    { id: 'beach', label: 'Coastal Luxury' },
    { id: 'luxury', label: 'Signature Grand' },
  ]

  // Duration buckets
  const durations = [
    { id: 'all', label: 'Any Duration' },
    { id: 'short', label: '1–4 Days' },
    { id: 'medium', label: '5–7 Days' },
    { id: 'long', label: '8–10 Days' },
    { id: 'extended', label: '10+ Days' },
  ]

  // Filtered & Sorted Tours
  const filteredTours = useMemo(() => {
    return TOURS_DATA.filter((tour) => {
      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const matchesTitle = tour.title.toLowerCase().includes(q)
        const matchesSubtitle = tour.subtitle.toLowerCase().includes(q)
        const matchesHighlights = tour.highlights.some((h) => h.toLowerCase().includes(q))
        const matchesItinerary = tour.itinerary.some((it) => it.title.toLowerCase().includes(q) || it.description.toLowerCase().includes(q))
        if (!matchesTitle && !matchesSubtitle && !matchesHighlights && !matchesItinerary) {
          return false
        }
      }

      // Category filter
      if (selectedCategory !== 'all' && tour.category !== selectedCategory) {
        return false
      }

      // Duration filter
      if (selectedDuration === 'short' && tour.durationDays > 4) return false
      if (selectedDuration === 'medium' && (tour.durationDays < 5 || tour.durationDays > 7)) return false
      if (selectedDuration === 'long' && (tour.durationDays < 8 || tour.durationDays > 10)) return false
      if (selectedDuration === 'extended' && tour.durationDays <= 10) return false

      // Max price filter
      if (tour.priceUSD > maxPriceUSD) return false

      return true
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceUSD - b.priceUSD
      if (sortBy === 'price-desc') return b.priceUSD - a.priceUSD
      if (sortBy === 'duration-asc') return a.durationDays - b.durationDays
      if (sortBy === 'duration-desc') return b.durationDays - a.durationDays
      return b.rating - a.rating // 'recommended' defaults to highest rating
    })
  }, [searchQuery, selectedCategory, selectedDuration, maxPriceUSD, sortBy])

  const handleResetFilters = () => {
    setSearchQuery('')
    setSelectedCategory('all')
    setSelectedDuration('all')
    setMaxPriceUSD(2000)
    setSortBy('recommended')
  }

  const hasActiveFilters = searchQuery || selectedCategory !== 'all' || selectedDuration !== 'all' || maxPriceUSD < 2000

  return (
    <div className="min-h-screen bg-[#faf8f5] text-slate-800 pb-24">
      {/* Page Hero Header */}
      <section className="relative pt-12 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#f4eff6] to-[#faf8f5] border-b border-[#e5dfeb]/60">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#ca9e48]/40 text-[#1b3829] text-xs font-semibold tracking-wider uppercase shadow-xs">
            <Compass className="w-3.5 h-3.5 text-[#ca9e48]" />
            <span>CURATED EXPEDITIONS</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1b3829]">
            Handcrafted Sri Lanka Journeys
          </h1>

          <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Private chauffeur-guided itineraries through ancient rock citadels, high-altitude tea plantations, and pristine coastal reserves.
          </p>
        </div>
      </section>

      {/* Main Filter & Discovery Console */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#e5dfeb] shadow-xl shadow-slate-900/5 space-y-5">
          
          {/* Top Row: Search Input + Sort Dropdown */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full flex items-center">
              <input
                type="text"
                placeholder="Search by landmark, temple, national park, or activity..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#ca9e48] focus:bg-white transition"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 inset-y-0 my-auto pointer-events-none" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-700 absolute right-3 inset-y-0 my-auto h-6 w-6 flex items-center justify-center cursor-pointer"
                  aria-label="Clear Search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
              <ArrowUpDown className="w-4 h-4 text-slate-400 shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="w-full sm:w-auto px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#ca9e48] cursor-pointer"
              >
                <option value="recommended">Sort: Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="duration-asc">Duration: Short to Long</option>
                <option value="duration-desc">Duration: Long to Short</option>
              </select>
            </div>
          </div>

          {/* Middle Row: Travel Style Category Chips */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Travel Style
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                      isActive
                        ? 'bg-[#1b3829] text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                    }`}
                  >
                    {cat.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Bottom Row: Duration Chips + Max Price Slider */}
          <div className="pt-3 border-t border-slate-100 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Duration Filters */}
            <div className="lg:col-span-7 space-y-2">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Duration
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {durations.map((dur) => {
                  const isActive = selectedDuration === dur.id
                  return (
                    <button
                      key={dur.id}
                      type="button"
                      onClick={() => setSelectedDuration(dur.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                        isActive
                          ? 'bg-[#ca9e48] text-[#1b3829] font-bold shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                      }`}
                    >
                      {dur.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Live Converted Max Price Slider */}
            <div className="lg:col-span-5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-500 uppercase tracking-wider">Max Budget / Person</span>
                <span className="font-bold text-[#1b3829] text-sm">
                  Up to {formatPrice(maxPriceUSD)}
                </span>
              </div>
              <input
                type="range"
                min={400}
                max={2000}
                step={50}
                value={maxPriceUSD}
                onChange={(e) => setMaxPriceUSD(Number(e.target.value))}
                className="w-full accent-[#ca9e48] cursor-pointer"
              />
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span>{formatPrice(400)}</span>
                <span>{formatPrice(2000)}+</span>
              </div>
            </div>

          </div>

          {/* Active Filter Clear Helper */}
          {hasActiveFilters && (
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500">
                Found <strong>{filteredTours.length}</strong> matching journeys
              </span>
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-[#ca9e48] hover:text-[#b88f3a] font-semibold cursor-pointer underline underline-offset-2"
              >
                Reset all filters
              </button>
            </div>
          )}

        </div>
      </section>

      {/* Tour Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="flex items-center justify-between mb-6">
          <div className="text-sm font-semibold text-slate-600">
            Showing <span className="text-slate-950 font-bold">{filteredTours.length}</span> curated tour{filteredTours.length === 1 ? '' : 's'}
          </div>
        </div>

        {filteredTours.length === 0 ? (
          <div className="py-16 text-center space-y-4 rounded-3xl bg-white border border-[#e5dfeb] p-8">
            <span className="text-4xl">🧭</span>
            <h3 className="text-lg font-bold text-slate-900">No journeys match your criteria</h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto font-light">
              Try adjusting your search keywords, expanding duration, or resetting the budget slider.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-5 py-2.5 rounded-xl bg-[#ca9e48] text-[#1b3829] font-semibold text-xs shadow-xs hover:bg-[#b88f3a] transition cursor-pointer"
            >
              Show All Tours
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTours.map((tour) => {
              const imageSrc = TOUR_IMAGES[tour.id] || sigiriyaImg
              return (
                <TourCard
                  key={tour.id}
                  tour={tour}
                  imageSrc={imageSrc}
                  onQuickView={(t) => setActiveQuickViewTour(t)}
                />
              )
            })}
          </div>
        )}
      </section>

      {/* Interactive Quick View Modal */}
      <TourQuickViewModal
        tour={activeQuickViewTour}
        onClose={() => setActiveQuickViewTour(null)}
      />
    </div>
  )
}
