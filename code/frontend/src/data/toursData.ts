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

export interface ItineraryDay {
  day: number
  title: string
  subtitle?: string
  description: string
  driveInfo?: string
  meals?: string[]
  accommodation?: string
  activities?: string[]
  image?: string
}

export interface TourHotel {
  name: string
  location: string
  stars: number
  category: string
  image?: string
}

export interface TourFAQ {
  question: string
  answer: string
}

export interface TourReview {
  id: string
  author: string
  country: string
  date: string
  rating: number
  title: string
  comment: string
  avatar?: string
}

export type VehicleCompatibilityType = 'Sedan' | 'SUV' | 'Van' | 'Mini-coach'

export interface TourPackage {
  id: string
  aliasIds?: string[]
  title: string
  subtitle: string
  category: 'cultural' | 'adventure' | 'beach' | 'wildlife' | 'luxury' | 'honeymoon' | 'family'
  categoryLabel?: string
  badge?: string
  destinations: string[]
  supportedVehicles: VehicleCompatibilityType[]
  durationDays: number
  priceUSD: number
  rating: number
  reviewsCount: number
  featured: boolean
  image: string
  galleryImages: string[]
  overview: string
  highlights: string[]
  included: string[]
  excluded: string[]
  routeWaypoints: string[]
  quickMetrics: {
    pace: string
    groupType: string
    accommodations: string
    bestSeason: string
    totalDistance: string
    language: string
  }
  itinerary: ItineraryDay[]
  hotels: TourHotel[]
  faqs: TourFAQ[]
  reviews: TourReview[]
}

export const TOURS_DATA: TourPackage[] = [
  {
    id: 'cultural-triangle-sigiriya-kandy',
    aliasIds: ['tour-1'],
    title: 'The Ceylon Tea Mist & Cultural Highlands',
    subtitle: 'Explore Ancient UNESCO Kingdoms, Royal Temples, Mist-Kissed Tea Estates & Iconic Railways',
    category: 'cultural',
    categoryLabel: 'Highlands & Colonial Heritage',
    badge: 'Signature',
    destinations: ['Sigiriya', 'Dambulla', 'Kandy', 'Nuwara Eliya', 'Ella', 'Galle'],
    supportedVehicles: ['Sedan', 'SUV', 'Van'],
    durationDays: 7,
    priceUSD: 640,
    rating: 4.95,
    reviewsCount: 128,
    featured: true,
    image: teaImg,
    galleryImages: [teaImg, sigiriyaImg, kandyImg, nineArchBridgeImg, vanImg],
    overview: `Embark on an unforgettable 7-day luxury journey through the heart of Sri Lanka. From climbing the majestic 5th-century Sigiriya Lion Rock Fortress at dawn to soaking in the spiritual ambiance of Kandy's Temple of the Sacred Tooth Relic, this curated itinerary blends heritage, nature, and comfort. Traverse lush tea plantations in Nuwara Eliya, experience the iconic blue train voyage across Nine Arch Bridge in Ella, and unwind in handpicked luxury boutique hotels with a private dedicated chauffeur guide.`,
    highlights: [
      'Private luxury climate-controlled vehicle & dedicated English chauffeur-guide',
      'Sunrise climb up the UNESCO World Heritage Sigiriya Lion Rock Fortress',
      'Sacred evening blessing ceremony at Kandy Temple of the Tooth Relic',
      'Iconic observation-class scenic train journey through Ceylon Tea Country',
      'High tea at historic colonial tea plantation bungalow & factory tour',
      'Guided walk along Ella Nine Arch Bridge & Little Adam\'s Peak summit trek',
    ],
    included: [
      'Private Luxury Executive Van / SUV with dedicated licensed Tourist Driver Guide',
      'All fuel, expressway tolls, driver accommodation, and food allowances',
      '6 Nights stay in curated 4-Star & 5-Star Boutique Hotels',
      'Daily gourmet breakfast & 4 luxury dinners',
      'Reserved First-Class / Observation train tickets from Kandy to Ella',
      'Sigiriya Rock & Kandy Temple entrance tickets & permits',
      'Complimentary chilled bottled water, Wi-Fi on board, and tropical fruit basket',
      '24/7 dedicated concierge assistance & travel insurance backing',
    ],
    excluded: [
      'International flights to/from Colombo BIA Airport',
      'Sri Lanka Tourist Visa (ETA fee)',
      'Personal expenses, tips for chauffeur & room stewards',
      'Optional hot air balloon ride or zip-lining in Ella',
    ],
    routeWaypoints: ['Colombo BIA Airport', 'Sigiriya & Dambulla', 'Royal Kandy', 'Nuwara Eliya', 'Ella Highlands', 'Galle Fort', 'Colombo BIA'],
    quickMetrics: {
      pace: 'Leisurely & Immersive',
      groupType: '100% Private Chauffeured',
      accommodations: '4★ & 5★ Boutique Estates',
      bestSeason: 'Year-Round (Best Nov – May)',
      totalDistance: '~780 km in luxury comfort',
      language: 'English / Multilingual Guide',
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Colombo & Scenic Transfer to Sigiriya',
        subtitle: 'Golden Cave Temples & Tropical Welcome',
        description: 'Warmly greeted by your private chauffeur guide at Colombo Bandaranaike International Airport (CMB). Enjoy a comfortable transfer through lush countryside towards Dambulla.',
        driveInfo: '148 km · ~3.5 hrs drive in private luxury AC vehicle',
        meals: ['Dinner'],
        accommodation: 'Heritance Kandalama / Amaya Lake Dambulla',
        image: sigiriyaImg,
        activities: ['Airport luxury pick-up', 'Dambulla Cave Temple visit', 'Welcome dinner at lakefront resort'],
      },
      {
        day: 2,
        title: 'Sigiriya Lion Rock Fortress & Village Culinary Safari',
        subtitle: '5th-Century Royal Fortress & Traditional Ceylon Feast',
        description: 'Ascend the iconic UNESCO-listed Sigiriya Lion Rock Fortress in the cool morning air to marvel at ancient frescoes and panoramic jungle views.',
        driveInfo: '35 km · Local sightseeing drive',
        meals: ['Breakfast', 'Lunch', 'Dinner'],
        accommodation: 'Heritance Kandalama / Hotel Sigiriya',
        image: sigiriyaSquareImg,
        activities: ['Sigiriya Lion Rock climb', 'Mirror Wall & Frescoes viewing', 'Traditional village lunch'],
      },
    ],
    hotels: [
      { name: 'Heritance Kandalama', location: 'Dambulla', stars: 5, category: 'Eco-Luxury Forest Resort', image: sigiriyaImg },
      { name: 'Heritance Tea Factory', location: 'Nuwara Eliya', stars: 5, category: 'Historic Colonial Heritage Hotel', image: teaImg },
    ],
    faqs: [
      { question: 'Is the vehicle private for just our travel group?', answer: 'Yes! All Wayfarer tours are 100% private with dedicated vehicle and licensed chauffeur.' },
    ],
    reviews: [
      { id: 'rev-1', author: 'Eleanor & Marcus Vance', country: 'United Kingdom', date: 'August 2026', rating: 5, title: 'An absolute masterpiece of a tour!', comment: 'Our chauffeur Nalin was incredible.' },
    ],
  },
  {
    id: 'ella-hill-country-scenic',
    aliasIds: ['tour-2'],
    title: 'The Royal Cultural Triangle Odyssey',
    subtitle: 'Climb Lion Rock at Dusk, Receive Blessings in Cave Temples & Cycle Ancient Ruins',
    category: 'cultural',
    categoryLabel: 'Ancient Civilizations',
    badge: 'Best Seller',
    destinations: ['Sigiriya', 'Polonnaruwa', 'Dambulla', 'Kandy'],
    supportedVehicles: ['Sedan', 'SUV', 'Van', 'Mini-coach'],
    durationDays: 5,
    priceUSD: 480,
    rating: 4.88,
    reviewsCount: 94,
    featured: true,
    image: sigiriyaImg,
    galleryImages: [sigiriyaImg, sigiriyaSquareImg, kandyImg, nineArchImg, vanImg],
    overview: `Delve deep into 2,500 years of royal Sri Lankan heritage. This 5-day cultural odyssey explores the sacred Golden Triangle.`,
    highlights: [
      'Sunset climb of Sigiriya Rock Fortress with panoramic jungle views',
      'Guided bicycle tour through royal ruins of Polonnaruwa ancient kingdom',
      'Explore 1st-century BCE Dambulla Golden Cave Temple',
      'Kandyan cultural dance performance & Tooth Temple ceremony',
    ],
    included: [
      'Private luxury air-conditioned vehicle & dedicated driver-guide',
      '4 Nights in top-rated 4-Star boutique hotels',
      'Daily breakfast & dinner included',
    ],
    excluded: ['International flights & Sri Lanka Visa fees'],
    routeWaypoints: ['Colombo BIA', 'Dambulla', 'Sigiriya', 'Polonnaruwa', 'Kandy', 'Colombo BIA'],
    quickMetrics: {
      pace: 'Active & Cultural',
      groupType: 'Private Chauffeured',
      accommodations: '4★ Heritage Resorts',
      bestSeason: 'Year-Round',
      totalDistance: '~580 km',
      language: 'English Guide',
    },
    itinerary: [],
    hotels: [],
    faqs: [],
    reviews: [],
  },
  {
    id: 'southern-beach-whale-watching',
    aliasIds: ['tour-3'],
    title: 'Wild Yala Leopards & South Coast Breezes',
    subtitle: 'Open-Top 4x4 Leopard Safaris, Blue Whale Watching Yachting & Dutch Fort Ramparts',
    category: 'wildlife',
    categoryLabel: 'Wilderness & Ocean Sanctuary',
    badge: 'Wildlife Tour',
    destinations: ['Udawalawe', 'Yala', 'Mirissa', 'Galle', 'Bentota'],
    supportedVehicles: ['SUV', 'Van'],
    durationDays: 8,
    priceUSD: 790,
    rating: 4.92,
    reviewsCount: 110,
    featured: true,
    image: yalaImg,
    galleryImages: [yalaImg, yalaAltImg, mirissaImg, galleImg, vanImg],
    overview: `Experience the pinnacle of wild Sri Lanka and turquoise ocean luxury. Over 8 exhilarating days, track elusive Sri Lankan leopards.`,
    highlights: [
      'Two dedicated private 4x4 open-top safaris in Yala National Park',
      'VIP Catamaran Blue Whale & Dolphin watching cruise off Mirissa coast',
      'Guided historical walking tour of UNESCO World Heritage Galle Dutch Fort',
    ],
    included: ['Private AC vehicle', '7 Nights luxury stay', 'Yala permits & safari jeeps'],
    excluded: ['International airfare'],
    routeWaypoints: ['Colombo BIA', 'Udawalawe', 'Yala Safari', 'Mirissa Beach', 'Galle Fort', 'Bentota'],
    quickMetrics: {
      pace: 'Leisurely & Thrilling',
      groupType: 'Private Chauffeured',
      accommodations: '5★ Ocean & Safari Lodges',
      bestSeason: 'Nov – April',
      totalDistance: '~920 km',
      language: 'English Guide & Tracker',
    },
    itinerary: [],
    hotels: [],
    faqs: [],
    reviews: [],
  },
  {
    id: 'yala-wildlife-safari-expedition',
    aliasIds: ['tour-4'],
    title: '4-Day Wildlife & Leopard Safari Express',
    subtitle: 'Thrill of the Jungle, Elephant Herds & Leopard Spotting in Yala & Udawalawe',
    category: 'wildlife',
    categoryLabel: 'Wilderness Safari',
    badge: 'Wildlife Tour',
    destinations: ['Udawalawe', 'Yala'],
    supportedVehicles: ['SUV', 'Van'],
    durationDays: 4,
    priceUSD: 540,
    rating: 4.91,
    reviewsCount: 86,
    featured: false,
    image: yalaAltImg,
    galleryImages: [yalaAltImg, yalaImg, vanImg],
    overview: `Fast-track your adventure to Sri Lanka’s premier wildlife sanctuaries with 4x4 safaris in Udawalawe and Yala.`,
    highlights: [
      'Two dedicated 4x4 game drives in Yala National Park',
      'Elephant Transit Home feeding in Udawalawe',
    ],
    included: ['Private vehicle & chauffeur', '3 Nights safari lodge stay'],
    excluded: ['International airfare'],
    routeWaypoints: ['Colombo BIA', 'Udawalawe', 'Yala Safari', 'Colombo BIA'],
    quickMetrics: {
      pace: 'Fast & Thrilling',
      groupType: 'Private Chauffeured',
      accommodations: '4★ Safari Lodges',
      bestSeason: 'Year-Round',
      totalDistance: '~620 km',
      language: 'English Guide & Tracker',
    },
    itinerary: [],
    hotels: [],
    faqs: [],
    reviews: [],
  },
  {
    id: 'colombo-kandy-galle-day-tour',
    aliasIds: ['tour-5'],
    title: 'Kandy Sacred Temple & Spice Gardens Day Escape',
    subtitle: 'A Quick Day Journey to Sacred Tooth Temple, Royal Botanical Gardens & Scenic Tea Hills',
    category: 'cultural',
    categoryLabel: 'Cultural Heritage',
    badge: 'Day Tour',
    destinations: ['Kandy', 'Colombo'],
    supportedVehicles: ['Sedan', 'SUV', 'Van'],
    durationDays: 1,
    priceUSD: 120,
    rating: 4.85,
    reviewsCount: 42,
    featured: false,
    image: kandyImg,
    galleryImages: [kandyImg, teaImg, vanImg],
    overview: `Perfect single-day excursion from Colombo or airport to the royal city of Kandy.`,
    highlights: ['Visit Sacred Tooth Relic Temple', 'Walk in Royal Botanical Gardens', 'Spice Garden Tour'],
    included: ['Private AC Sedan/SUV transfer', 'Driver allowance & fuel', 'Temple permits'],
    excluded: ['Personal meals'],
    routeWaypoints: ['Colombo', 'Matale Spice Garden', 'Kandy Temple', 'Colombo'],
    quickMetrics: {
      pace: 'Single Day Express',
      groupType: 'Private Chauffeured',
      accommodations: 'Day Tour (No Stay)',
      bestSeason: 'Year-Round',
      totalDistance: '~230 km',
      language: 'English Guide',
    },
    itinerary: [],
    hotels: [],
    faqs: [],
    reviews: [],
  },
  {
    id: 'honeymoon-coastal-luxury-escape',
    aliasIds: ['tour-6'],
    title: 'Honeymoon Romantic Coast & Sunset Cruise',
    subtitle: 'Private Ocean Villas, Candlelight Dinners, Spa Treatments & Sunset Catamaran Sail',
    category: 'honeymoon',
    categoryLabel: 'Honeymoon & Romance',
    badge: 'Honeymoon Special',
    destinations: ['Bentota', 'Mirissa', 'Galle'],
    supportedVehicles: ['Sedan', 'SUV'],
    durationDays: 6,
    priceUSD: 950,
    rating: 4.98,
    reviewsCount: 64,
    featured: true,
    image: mirissaImg,
    galleryImages: [mirissaImg, galleImg, vanImg],
    overview: `Crafted for newlyweds seeking privacy and coastal elegance. Includes romantic beach dining and private yachting.`,
    highlights: ['Private beachside candlelit seafood dinner', 'Couples Ayurvedic spa package', 'Private sunset sailboat cruise'],
    included: ['Luxury private vehicle', '5 Nights 5-Star ocean suite stay', 'All meals & spa session'],
    excluded: ['Flights'],
    routeWaypoints: ['Colombo BIA', 'Bentota Beach', 'Mirissa', 'Galle Fort', 'Colombo BIA'],
    quickMetrics: {
      pace: 'Relaxed & Romantic',
      groupType: 'Private Couple',
      accommodations: '5★ Luxury Beach Villas',
      bestSeason: 'Nov – April',
      totalDistance: '~410 km',
      language: 'English Guide',
    },
    itinerary: [],
    hotels: [],
    faqs: [],
    reviews: [],
  },
  {
    id: 'sigiriya-rock-dambulla-day-tour',
    aliasIds: ['tour-7'],
    title: 'Sigiriya Lion Rock & Dambulla Day Excursion',
    subtitle: 'Climb Ancient Lion Citadel & Marvel at Golden Cave Murals in One Action-Packed Day',
    category: 'cultural',
    categoryLabel: 'Ancient Civilizations',
    badge: 'Day Tour',
    destinations: ['Sigiriya', 'Dambulla'],
    supportedVehicles: ['Sedan', 'SUV', 'Van'],
    durationDays: 1,
    priceUSD: 135,
    rating: 4.89,
    reviewsCount: 53,
    featured: false,
    image: sigiriyaSquareImg,
    galleryImages: [sigiriyaSquareImg, sigiriyaImg, vanImg],
    overview: `Experience the crown jewels of Sri Lanka’s ancient Cultural Triangle in a seamless single day.`,
    highlights: ['Guided climb of Sigiriya Lion Rock', 'Dambulla Cave Temple Murals', 'Traditional Ceylon lunch'],
    included: ['Private AC vehicle & driver', 'All entrance tickets', 'Buffet lunch'],
    excluded: ['Tipping'],
    routeWaypoints: ['Colombo/Negombo', 'Dambulla Caves', 'Sigiriya Rock', 'Colombo/Negombo'],
    quickMetrics: {
      pace: 'Single Day Express',
      groupType: 'Private Group',
      accommodations: 'Day Tour',
      bestSeason: 'Year-Round',
      totalDistance: '~310 km',
      language: 'English Guide',
    },
    itinerary: [],
    hotels: [],
    faqs: [],
    reviews: [],
  },
  {
    id: 'ceylon-tea-country-railway-journey',
    aliasIds: ['tour-8'],
    title: 'Ceylon Tea Country & Blue Train Experience',
    subtitle: 'Mist-Covered Tea Estates, Nine Arch Viaduct & Scenic Highland Railway Journey',
    category: 'adventure',
    categoryLabel: 'Highland Adventure',
    badge: 'Best Seller',
    destinations: ['Kandy', 'Nuwara Eliya', 'Ella'],
    supportedVehicles: ['Sedan', 'SUV', 'Van', 'Mini-coach'],
    durationDays: 3,
    priceUSD: 320,
    rating: 4.93,
    reviewsCount: 77,
    featured: false,
    image: nineArchBridgeImg,
    galleryImages: [nineArchBridgeImg, teaImg, nineArchImg],
    overview: `Immense yourself in the cool air and rolling tea gardens of Central Sri Lanka. Includes the world-famous train voyage.`,
    highlights: ['Observation class train from Kandy to Ella', 'Nine Arch Bridge photo stop', 'Tea factory tasting session'],
    included: ['Private transfer + reserved train seats', '2 Nights boutique hotel stay', 'Daily breakfasts'],
    excluded: ['Visas & flights'],
    routeWaypoints: ['Kandy', 'Nuwara Eliya', 'Ella'],
    quickMetrics: {
      pace: 'Scenic & Relaxing',
      groupType: 'Private Chauffeured',
      accommodations: '4★ Mountain Bungalows',
      bestSeason: 'Year-Round',
      totalDistance: '~290 km',
      language: 'English Guide',
    },
    itinerary: [],
    hotels: [],
    faqs: [],
    reviews: [],
  },
  {
    id: 'family-island-explorer-tour',
    aliasIds: ['tour-9'],
    title: 'Ultimate Family Island Grand Explorer',
    subtitle: 'Elephants, Ancient Citadels, Scenic Railway, Wildlife Safaris & Golden Beaches',
    category: 'family',
    categoryLabel: 'Family & Group',
    badge: 'Family Favorite',
    destinations: ['Colombo', 'Sigiriya', 'Kandy', 'Nuwara Eliya', 'Yala', 'Bentota'],
    supportedVehicles: ['Van', 'Mini-coach'],
    durationDays: 10,
    priceUSD: 1250,
    rating: 4.96,
    reviewsCount: 145,
    featured: true,
    image: vanImg,
    galleryImages: [vanImg, sigiriyaImg, kandyImg, yalaImg, mirissaImg],
    overview: `The complete 10-day Sri Lankan itinerary tailored for families with kids and groups desiring space and comfort.`,
    highlights: ['Pinnawala Elephant river bath', 'Sigiriya Rock & Kandy Temple', 'Yala 4x4 safari jeep', 'Bentota beach relaxation'],
    included: ['Spacious Executive Van or Mini-Coach', '9 Nights 4-Star Family Suite stays', 'All entry permits'],
    excluded: ['International flights'],
    routeWaypoints: ['Colombo BIA', 'Sigiriya', 'Kandy', 'Nuwara Eliya', 'Yala', 'Bentota', 'Colombo BIA'],
    quickMetrics: {
      pace: 'Family Friendly Pace',
      groupType: 'Private Family Group',
      accommodations: '4★ & 5★ Family Resorts',
      bestSeason: 'Year-Round',
      totalDistance: '~1,150 km',
      language: 'English Guide',
    },
    itinerary: [],
    hotels: [],
    faqs: [],
    reviews: [],
  },
  {
    id: 'knuckles-range-trekking-adventure',
    aliasIds: ['tour-10'],
    title: 'Knuckles Mountain Range Trekking & Waterfall Trail',
    subtitle: 'Hike UNESCO Cloud Forests, Hidden Waterfall Basins & Remote Mountain Villages',
    category: 'adventure',
    categoryLabel: 'Highland Trek',
    badge: 'Highland Trek',
    destinations: ['Kandy', 'Knuckles', 'Ella'],
    supportedVehicles: ['SUV', 'Van'],
    durationDays: 3,
    priceUSD: 390,
    rating: 4.87,
    reviewsCount: 39,
    featured: false,
    image: nineArchImg,
    galleryImages: [nineArchImg, teaImg],
    overview: `Venture off the beaten track into the untouched Knuckles Wilderness Sanctuary with experienced trekking guides.`,
    highlights: ['Guided cloud forest trek in Knuckles Range', 'Swim in natural mountain waterfall pools', 'Traditional village lunch'],
    included: ['4x4 SUV transfer & trekking guide', '2 Nights eco-lodge stay', 'All meals during trek'],
    excluded: ['Personal hiking gear'],
    routeWaypoints: ['Kandy', 'Knuckles Range', 'Ella'],
    quickMetrics: {
      pace: 'Active & Challenging',
      groupType: 'Private Trekking',
      accommodations: 'Eco Lodge',
      bestSeason: 'Dec – Aug',
      totalDistance: '~210 km',
      language: 'English Guide',
    },
    itinerary: [],
    hotels: [],
    faqs: [],
    reviews: [],
  },
  {
    id: 'sinharaja-rainforest-eco-expedition',
    aliasIds: ['tour-11'],
    title: 'Sinharaja UNESCO Rainforest Eco Expedition',
    subtitle: 'Discover Endemic Bird Species, Giant Trees & Tropical Flora in Sri Lanka\'s Last Virgin Jungle',
    category: 'wildlife',
    categoryLabel: 'Eco Wilderness',
    badge: 'Eco Tour',
    destinations: ['Sinharaja', 'Galle'],
    supportedVehicles: ['SUV', 'Van'],
    durationDays: 2,
    priceUSD: 260,
    rating: 4.89,
    reviewsCount: 29,
    featured: false,
    image: yalaAltImg,
    galleryImages: [yalaAltImg, galleImg],
    overview: `Immerse yourself in Sinharaja Forest Reserve, a biodiversity hotspot brimming with endemic wildlife.`,
    highlights: ['Guided rainforest walking safari with resident naturalist', 'Spotted endemic birds & amphibians'],
    included: ['Private AC vehicle', '1 Night eco-lodge stay', 'Park entry & naturalist guide fees'],
    excluded: ['Tipping'],
    routeWaypoints: ['Colombo/Galle', 'Sinharaja Reserve', 'Colombo/Galle'],
    quickMetrics: {
      pace: 'Moderate Walking',
      groupType: 'Private Group',
      accommodations: 'Eco Lodge',
      bestSeason: 'Nov – April',
      totalDistance: '~190 km',
      language: 'English Naturalist',
    },
    itinerary: [],
    hotels: [],
    faqs: [],
    reviews: [],
  },
  {
    id: 'galle-fort-mirissa-coast-day-tour',
    aliasIds: ['tour-12'],
    title: 'Galle Dutch Fort & Southern Coastal Day Tour',
    subtitle: 'Stilt Fishermen, 17th Century Colonial Fortress Ramparts & Golden Sunset Beach',
    category: 'beach',
    categoryLabel: 'Coastal Retreat',
    badge: 'Day Tour',
    destinations: ['Galle', 'Mirissa', 'Bentota'],
    supportedVehicles: ['Sedan', 'SUV', 'Van'],
    durationDays: 1,
    priceUSD: 110,
    rating: 4.84,
    reviewsCount: 68,
    featured: false,
    image: galleImg,
    galleryImages: [galleImg, mirissaImg, vanImg],
    overview: `Explore Sri Lanka’s iconic southern coastline in a single day, including Dutch colonial heritage and palm beaches.`,
    highlights: ['Guided walking tour of Galle Dutch Fort', 'Photograph traditional Koggala stilt fishermen', 'Kosgoda Sea Turtle Hatchery visit'],
    included: ['Private AC Sedan/SUV with driver', 'All entrance tickets', 'Expressway tolls & water'],
    excluded: ['Lunch'],
    routeWaypoints: ['Colombo/Bentota', 'Galle Fort', 'Mirissa', 'Colombo/Bentota'],
    quickMetrics: {
      pace: 'Single Day Coastal',
      groupType: 'Private Chauffeured',
      accommodations: 'Day Tour',
      bestSeason: 'Year-Round',
      totalDistance: '~240 km',
      language: 'English Guide',
    },
    itinerary: [],
    hotels: [],
    faqs: [],
    reviews: [],
  },
  {
    id: 'royal-kingdoms-heritage-grand-tour',
    aliasIds: ['tour-13'],
    title: 'The Royal Kingdoms & Sacred Heritage Grand Tour',
    subtitle: 'Comprehensive 12-Day Voyage across Anuradhapura, Polonnaruwa, Sigiriya, Kandy & Yala',
    category: 'luxury',
    categoryLabel: 'Signature Grand',
    badge: 'Signature Grand',
    destinations: ['Anuradhapura', 'Polonnaruwa', 'Sigiriya', 'Kandy', 'Ella', 'Galle'],
    supportedVehicles: ['SUV', 'Van', 'Mini-coach'],
    durationDays: 12,
    priceUSD: 1680,
    rating: 4.99,
    reviewsCount: 82,
    featured: true,
    image: sigiriyaImg,
    galleryImages: [sigiriyaImg, kandyImg, teaImg, yalaImg, galleImg],
    overview: `The definitive luxury expedition across all major UNESCO heritage sites, wildlife national parks, and beaches in Sri Lanka.`,
    highlights: ['Ancient kingdoms of Anuradhapura & Polonnaruwa', 'Sigiriya Rock & Tooth Temple', 'Luxury train ride & Yala safari', 'Galle Fort stay'],
    included: ['Private Luxury Chauffeur SUV / Van', '11 Nights stay in 5-Star Luxury Estates', 'All entry fees & train tickets'],
    excluded: ['International flights'],
    routeWaypoints: ['Colombo BIA', 'Anuradhapura', 'Sigiriya', 'Polonnaruwa', 'Kandy', 'Nuwara Eliya', 'Ella', 'Yala', 'Galle', 'Colombo BIA'],
    quickMetrics: {
      pace: 'Luxury Grand Odyssey',
      groupType: 'Private Chauffeured',
      accommodations: '5★ Luxury Boutique Estates',
      bestSeason: 'Nov – May',
      totalDistance: '~1,420 km',
      language: 'English Guide',
    },
    itinerary: [],
    hotels: [],
    faqs: [],
    reviews: [],
  },
  {
    id: 'bentota-water-sports-beach-break',
    aliasIds: ['tour-14'],
    title: 'Bentota Golden Watersports & Lagoon Break',
    subtitle: 'Jet Skiing, River Safaris, Turtle Hatcheries & Relaxing Beachfront Resort Living',
    category: 'beach',
    categoryLabel: 'Coastal Luxury',
    badge: 'Beach & Fun',
    destinations: ['Bentota', 'Galle', 'Colombo'],
    supportedVehicles: ['Sedan', 'SUV', 'Van'],
    durationDays: 4,
    priceUSD: 430,
    rating: 4.88,
    reviewsCount: 51,
    featured: false,
    image: mirissaImg,
    galleryImages: [mirissaImg, galleImg, vanImg],
    overview: `Unwind on Bentota’s golden sands with thrilling water sports, boat safaris, and beachside relaxation.`,
    highlights: ['Madu River mangrove boat safari', 'Jet ski & banana boat session in Bentota Lagoon', 'Kosgoda Turtle Conservation visit'],
    included: ['Private AC vehicle & driver', '3 Nights in 4-Star Beach Resort', 'Watersports voucher'],
    excluded: ['Flights & personal expenses'],
    routeWaypoints: ['Colombo BIA', 'Bentota Lagoon', 'Galle Fort', 'Colombo BIA'],
    quickMetrics: {
      pace: 'Relaxed Beach Escape',
      groupType: 'Private Group',
      accommodations: '4★ Beach Resort',
      bestSeason: 'Nov – April',
      totalDistance: '~180 km',
      language: 'English Guide',
    },
    itinerary: [],
    hotels: [],
    faqs: [],
    reviews: [],
  },
]

export const getTourById = (id: string): TourPackage | undefined => {
  if (!id) return undefined
  const cleanedId = id.trim().toLowerCase()
  return TOURS_DATA.find(
    (t) => t.id.toLowerCase() === cleanedId || (t.aliasIds && t.aliasIds.some((alias) => alias.toLowerCase() === cleanedId))
  )
}
