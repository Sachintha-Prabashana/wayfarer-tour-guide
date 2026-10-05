import React, { useEffect, useState, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { tourService } from '@/services/tourService'
import { getTourById as getStaticTourById, TOURS_DATA } from '@/data/toursData'
import type { TourPackage } from '@/types/tour'
import { PUBLIC_ROUTES } from '@/routes/routePaths'

// Modular Components
import { TourDetailsHeader } from '@/components/tours/details/TourDetailsHeader'
import { TourGallery } from '@/components/tours/details/TourGallery'
import { TourQuickMetrics } from '@/components/tours/details/TourQuickMetrics'
import { TourOverview } from '@/components/tours/details/TourOverview'
import { TourItineraryTimeline } from '@/components/tours/details/TourItineraryTimeline'
import { TourInclusionsExclusions } from '@/components/tours/details/TourInclusionsExclusions'
import { TourStaysShowcase } from '@/components/tours/details/TourStaysShowcase'
import { TourVehicleGuideInfo } from '@/components/tours/details/TourVehicleGuideInfo'
import { TourBookingWidget } from '@/components/tours/details/TourBookingWidget'
import { TourFAQSection } from '@/components/tours/details/TourFAQSection'
import { TourReviewsSection } from '@/components/tours/details/TourReviewsSection'
import { RelatedToursSection } from '@/components/tours/details/RelatedToursSection'

export const TourDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const [activeId, setActiveId] = useState<string>(id || '')

  // Scroll to top on ID change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setActiveId(id || '')
  }, [id])

  // Lookup tour dynamically from tourService (or static fallback)
  const tour: TourPackage | undefined = useMemo(() => {
    return tourService.getTourById(activeId) || getStaticTourById(activeId) || TOURS_DATA[0]
  }, [activeId])

  if (!tour) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 bg-[#faf8f5]">
        <span className="text-6xl mb-4">🧭</span>
        <h1 className="text-2xl font-bold text-[#1F1B26]">Tour Package Not Found</h1>
        <p className="text-slate-500 max-w-md mt-2 text-sm">
          The requested tour package does not exist or may have been updated.
        </p>
        <Link
          to={PUBLIC_ROUTES.TOURS}
          className="mt-6 px-5 py-2.5 rounded-xl bg-[#8069bf] text-white text-xs font-bold hover:bg-[#6752A5] transition shadow-xs"
        >
          Explore All Curated Tours
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-[#faf8f5] text-[#1F1B26] min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* 1. Header Section */}
        <TourDetailsHeader tour={tour} />

        {/* 2. Photo Gallery Collage */}
        <TourGallery images={tour.galleryImages} title={tour.title} />

        {/* 3. Quick Metrics Bar */}
        <TourQuickMetrics metrics={tour.quickMetrics} />

        {/* 4. Two-Column Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Content Area (8 Cols) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Overview & Story */}
            <TourOverview overview={tour.overview} highlights={tour.highlights} />

            {/* Day-by-Day Timeline */}
            <TourItineraryTimeline itinerary={tour.itinerary} />

            {/* Inclusions & Exclusions */}
            <TourInclusionsExclusions included={tour.included} excluded={tour.excluded} />

            {/* Curated Hotel Stays */}
            <TourStaysShowcase hotels={tour.hotels || []} />

            {/* Chauffeured Fleet & Guide */}
            <TourVehicleGuideInfo />

            {/* Essential FAQs */}
            <TourFAQSection faqs={tour.faqs || []} />

            {/* Verified Reviews */}
            <TourReviewsSection reviews={tour.reviews || []} rating={tour.rating} reviewsCount={tour.reviewsCount} />
          </div>

          {/* Sticky Booking Sidebar (4 Cols) */}
          <div className="lg:col-span-4">
            <TourBookingWidget tour={tour} />
          </div>

        </div>

        {/* 5. Related Alternative Curated Tours */}
        <RelatedToursSection currentTourId={tour.id} />

      </div>
    </div>
  )
}
