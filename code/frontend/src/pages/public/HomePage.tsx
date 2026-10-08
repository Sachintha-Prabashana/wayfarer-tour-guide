import React from 'react'
import { SeoHead } from '@/components/common/SeoHead'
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
      <SeoHead
        title="Wayfarer Sri Lanka | Curated Luxury Tours & Private Chauffeurs"
        description="Experience authentic Sri Lanka with private luxury chauffeurs, bespoke multi-day itineraries, verified national tour guides, and seamless instant booking."
        canonicalUrl="/"
      />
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


