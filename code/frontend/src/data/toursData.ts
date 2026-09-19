export interface TourPackage {
  id: string
  title: string
  subtitle: string
  category: 'cultural' | 'adventure' | 'beach' | 'wildlife' | 'luxury'
  durationDays: number
  priceUSD: number
  rating: number
  reviewsCount: number
  featured: boolean
  image: string
  highlights: string[]
  included: string[]
  itinerary: { day: number; title: string; description: string }[]
}

export const TOURS_DATA: TourPackage[] = [
  {
    id: 'cultural-triangle-sigiriya-kandy',
    title: '7-Day Grand Cultural & Hill Country Expedition',
    subtitle: 'Explore Ancient Kingdoms, Royal Temples, Tea Estates & Scenic Trains',
    category: 'cultural',
    durationDays: 7,
    priceUSD: 850,
    rating: 4.95,
    reviewsCount: 128,
    featured: true,
    image: '/images/sigiriya.jpg',
    highlights: [
      'Climb UNESCO World Heritage Sigiriya Rock Fortress',
      'Visit Temple of the Sacred Tooth Relic in Kandy',
      'Scenic Kandy to Ella iconic Blue Train journey',
      'Explore Nuwara Eliya Tea Plantation & Factory',
    ],
    included: [
      'Private Luxury KDH Van / SUV with Chauffeur',
      '4-Star & Boutique Luxury Hotel Stay',
      'Daily Breakfast & Dinner',
      'All Sightseeing & Highway Tolls Included',
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Colombo & Transfer to Dambulla', description: 'Meet your dedicated chauffeur guide at BIA airport. Scenic drive to Dambulla cave temples.' },
      { day: 2, title: 'Sigiriya Rock & Polonnaruwa Ancient City', description: 'Sunrise climb up Sigiriya Lion Rock followed by exploring the royal ruins of Polonnaruwa.' },
      { day: 3, title: 'Spice Gardens & Temple of Tooth in Kandy', description: 'Travel to Kandy via Matale spice gardens. Evening traditional cultural dance performance.' },
      { day: 4, title: 'Tea Country Nuwara Eliya', description: 'Drive through misty tea gardens, visit Ramboda Falls and a historical Ceylon tea factory.' },
      { day: 5, title: 'Iconic Ella Train Ride & Nine Arch Bridge', description: 'Experience the world-famous train ride to Ella, hike Little Adams Peak, and visit Nine Arch Bridge.' },
      { day: 6, title: 'Yala Safari Adventure', description: 'Morning departure to Yala National Park for an immersive afternoon 4x4 leopard safari.' },
      { day: 7, title: 'Galle Fort Coastal Drive & Departure', description: 'Walk through 16th century Galle Fort, enjoy coastal highway return drive to airport.' },
    ],
  },
  {
    id: 'ella-hill-country-scenic',
    title: '5-Day Highland Train & Tea Escapade',
    subtitle: 'Mist-Covered Mountains, Waterfall Treks & World-Famous Rail Passages',
    category: 'adventure',
    durationDays: 5,
    priceUSD: 620,
    rating: 4.88,
    reviewsCount: 94,
    featured: true,
    image: '/images/nine_arch.jpg',
    highlights: [
      'Nine Arch Bridge sunset view & photo session',
      'Little Adams Peak guided trekking',
      'Ravana Falls & Zip-line adventure',
      'Luxury Highland Resort Stay',
    ],
    included: [
      'Private Climate-Controlled Transport',
      'First Class Train Tickets Reserved',
      'Professional English Chauffeur',
      'Hotel Accommodations with Breakfast',
    ],
    itinerary: [
      { day: 1, title: 'Colombo to Kandy', description: 'Scenic drive to Kandy, visit Royal Botanical Gardens Peradeniya.' },
      { day: 2, title: 'Scenic Mountain Drive to Nuwara Eliya', description: 'Waterfall viewpoints and English-style highland town tour.' },
      { day: 3, title: 'Observation Class Train to Ella', description: 'Unforgettable 3.5 hour mountain railway passage.' },
      { day: 4, title: 'Ella Nine Arch & Little Adams Peak', description: 'Sunrise hike and afternoon cafe relaxation in Ella.' },
      { day: 5, title: 'Return Coastal Expressway Transfer', description: 'Return drive to airport or beach hotel extension.' },
    ],
  },
  {
    id: 'southern-beach-whale-watching',
    title: '6-Day Tropical Coastline & Whale Safari',
    subtitle: 'Golden Sand Beaches, Ocean Sunset Cruises & Stilt Fishermen',
    category: 'beach',
    durationDays: 6,
    priceUSD: 740,
    rating: 4.92,
    reviewsCount: 110,
    featured: true,
    image: '/images/mirissa.jpg',
    highlights: [
      'Mirissa Blue Whale Watching Yacht Tour',
      'Coconut Tree Hill sunset vantage point',
      'UNESCO Galle Dutch Fort walking tour',
      'Bentota River Safari & Turtle Hatchery',
    ],
    included: [
      'Beachfront Boutique Resort Stay',
      'Private Luxury Vehicle Transport',
      'Whale Watching Catamaran Tickets',
      'All Fuel & Highway Toll Charges',
    ],
    itinerary: [
      { day: 1, title: 'Airport Pick-Up & Bentota Beach Transfer', description: 'Check into luxury beachfront resort.' },
      { day: 2, title: 'Bentota Water Sports & Turtle Conservation', description: 'Mangrove river safari and water ski activities.' },
      { day: 3, title: 'Mirissa Coastal Arrival', description: 'Drive along southern palm-lined coastline to Mirissa.' },
      { day: 4, title: 'Blue Whale Watching Expedition', description: 'Early morning catamaran cruise to spot Blue Whales and Dolphins.' },
      { day: 5, title: 'Galle Fort & Coconut Tree Hill', description: 'Historic Dutch fortress exploring and sunset drinks.' },
      { day: 6, title: 'Colombo City Shopping & Airport Drop', description: 'Souvenir shopping in Colombo before departure.' },
    ],
  },
  {
    id: 'yala-wildlife-safari-expedition',
    title: '4-Day Wildlife & Leopard Safari Express',
    subtitle: 'Thrill of the Jungle, Elephant Herds & Leopard Spotting in Yala & Udawalawe',
    category: 'wildlife',
    durationDays: 4,
    priceUSD: 540,
    rating: 4.91,
    reviewsCount: 86,
    featured: false,
    image: '/images/yala.jpg',
    highlights: [
      '2 Dedicated 4x4 Private Jeep Safaris in Yala',
      'Elephant Transit Home Udawalawe feeding session',
      'Luxury Jungle Safari Glamping / Resort Stay',
      'Bird Watching in Bundala Wetlands',
    ],
    included: [
      'Custom Modified 4x4 Safari Jeeps with Expert Trackers',
      'Private Air-Conditioned Vehicle for Inter-City Travels',
      'National Park Entrance Tickets Included',
      'All Meals Included at Wildlife Lodge',
    ],
    itinerary: [
      { day: 1, title: 'Transfer to Udawalawe', description: 'Drive south towards Udawalawe Elephant Sanctuary.' },
      { day: 2, title: 'Udawalawe Elephant Safari & Yala Arrival', description: 'Morning safari witnessing wild elephant herds.' },
      { day: 3, title: 'Full Day Yala Leopard Safari', description: 'Dawn and dusk game drives focusing on leopards and sloth bears.' },
      { day: 4, title: 'Southern Expressway Return Transfer', description: 'Smooth transfer back to Colombo BIA Airport.' },
    ],
  },
]
