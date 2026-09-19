export type TourCategory = 'cultural' | 'adventure' | 'beach' | 'wildlife' | 'luxury'

export interface ItineraryDay {
  day: number
  title: string
  description: string
  distanceKm?: number
  driveHours?: string
  highlights?: string[]
  hotelTier?: string
}

export interface TourPackage {
  id: string
  title: string
  subtitle: string
  category: TourCategory
  durationDays: number
  priceUSD: number
  rating: number
  reviewsCount: number
  featured: boolean
  image: string
  highlights: string[]
  included: string[]
  excluded?: string[]
  itinerary: ItineraryDay[]
}
