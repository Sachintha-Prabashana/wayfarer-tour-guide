import React from 'react'
import { HeroSection } from '@/components/common/HeroSection'
import { FeaturedTours } from '@/components/home/FeaturedTours'
import { DestinationsGrid } from '@/components/home/DestinationsGrid'
import { FleetShowcase } from '@/components/home/FleetShowcase'
import { BespokeBanner } from '@/components/home/BespokeBanner'
import { TestimonialsSection } from '@/components/home/TestimonialsSection'
import { LocalFootprint } from '@/components/home/LocalFootprint'

export const HomePage: React.FC = () => {
  return (
    <div className="space-y-0 bg-[#faf7fc]">
      {/* Hero Section */}
      <HeroSection />

      {/* Experience Sri Lanka - Curated Itineraries Section */}
      <FeaturedTours />

      {/* Top Destinations */}
      <DestinationsGrid />

      {/* Fleet Transport Showcase */}
      <FleetShowcase />

      {/* Bespoke Custom Itinerary Banner */}
      <BespokeBanner />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Local Footprint Section */}
      <LocalFootprint />
    </div>
  )
}

