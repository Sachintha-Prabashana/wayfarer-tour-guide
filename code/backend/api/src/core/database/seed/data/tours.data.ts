export interface TourSeedData {
  title: string;
  slug: string;
  tourType: string;
  durationDays: number;
  durationNights: number;
  basePrice: number;
  description: string;
  isFeatured: boolean;
  primaryDestinationSlug: string;
  destinationSlugs: string[];
  mainImageFileName: string;
  galleryImageFileNames: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: Array<{
    day: number;
    title: string;
    description: string;
    highlights: string[];
  }>;
}

export const toursData: TourSeedData[] = [
  {
    title: 'Ancient Kingdoms & Cultural Triangle',
    slug: 'ancient-kingdoms-cultural-triangle',
    tourType: 'CULTURAL',
    durationDays: 5,
    durationNights: 4,
    basePrice: 580,
    isFeatured: true,
    primaryDestinationSlug: 'sigiriya',
    destinationSlugs: ['sigiriya', 'kandy'],
    mainImageFileName: 'sigiriya.jpg',
    galleryImageFileNames: ['kandy_temple_lake.jpg', 'sigiriya_hero_bg.jpg'],
    description:
      'Scale the legendary 5th-century Sigiriya Rock citadel, explore Dambulla cave temples, and witness the sacred Temple of the Tooth in royal Kandy with a dedicated private chauffeur-guide.',
    inclusions: [
      'Private air-conditioned luxury vehicle throughout',
      'Dedicated English-speaking tour chauffeur-guide',
      'All highway expressway tolls, fuel, and parking fees',
      'Chauffeur overnight accommodation & meal allowances',
      'Complimentary chilled bottled water & 4G onboard Wi-Fi',
    ],
    exclusions: [
      'Entrance monument tickets (Sigiriya, Dambulla, Kandy)',
      'International airfare and travel visa fees',
      'Personal expenses, tips, and optional activities',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Scenic Transfer to Cultural Triangle',
        description: 'Airport reception and private transfer to Sigiriya with optional stop at Pinnawala.',
        highlights: ['Meet & Greet at CMB Airport', 'Scenic rural transfer', 'Welcome luxury hotel check-in'],
      },
      {
        day: 2,
        title: 'Sigiriya Rock Fortress & Village Safari',
        description: 'Early morning climb of the UNESCO Lion Rock followed by an authentic village culinary tour.',
        highlights: ['5th Century Sigiriya Citadel', 'Frescoes & Mirror Wall', 'Traditional bullock cart village lunch'],
      },
      {
        day: 3,
        title: 'Dambulla Cave Temples & Transfer to Royal Kandy',
        description: 'Explore the golden cave monastery before ascending into the misty hills of Kandy.',
        highlights: ['Dambulla Golden Buddha Cave', 'Spice Garden herbal walk', 'Kandy Lake evening stroll'],
      },
      {
        day: 4,
        title: 'Sacred Tooth Relic & Royal Botanical Gardens',
        description: 'Morning ceremony at the Temple of the Tooth followed by Peradeniya Botanical Walk.',
        highlights: ['Temple of the Tooth puja ceremony', 'Giant Javan fig trees at Peradeniya', 'Kandyan Cultural Dance'],
      },
      {
        day: 5,
        title: 'Highland Panorama & Airport Departure',
        description: 'Leisurely breakfast, souvenir shopping in Kandy, and expressway transfer to Colombo / Airport.',
        highlights: ['Ceylon tea tasting en route', 'Colombo expressway transfer', 'Airport departure transfer'],
      },
    ],
  },
  {
    title: 'Ceylon Tea Trails, Misty Highlands & Ella',
    slug: 'ceylon-tea-trails-misty-highlands-ella',
    tourType: 'SCENIC',
    durationDays: 6,
    durationNights: 5,
    basePrice: 690,
    isFeatured: true,
    primaryDestinationSlug: 'nuwara-eliya',
    destinationSlugs: ['kandy', 'nuwara-eliya', 'ella'],
    mainImageFileName: 'ceylon_tea_highlands.jpg',
    galleryImageFileNames: ['ella_nine_arch_bridge.jpg', 'nine_arch.jpg'],
    description:
      'Traverse emerald mountain switchbacks, ride the iconic blue train through cloud forests, witness the colonial Nine Arch Bridge, and sample world-famous single-estate Ceylon teas.',
    inclusions: [
      'Private air-conditioned luxury transport throughout',
      'Reserved 1st Class / Observation scenic mountain train tickets',
      'Dedicated English-speaking highland specialist chauffeur',
      'All fuel, expressway charges, and chauffeur lodging',
      'Complimentary bottled water & onboard 4G Wi-Fi',
    ],
    exclusions: ['Optional zip-lining in Ella', 'Personal expenses & gratuities', 'Travel insurance'],
    itinerary: [
      {
        day: 1,
        title: 'Colombo to Royal Kandy Gateway',
        description: 'Pickup from Colombo and transfer to Kandy with a stop at a tea plantation factory.',
        highlights: ['Scenic hill country ascent', 'Tea leaf plucking demonstration', 'Kandy overnight stay'],
      },
      {
        day: 2,
        title: 'Nuwara Eliya Colonial Tea Country',
        description: 'Drive along the waterfalls highway through Ramboda Falls to Little England.',
        highlights: ['Ramboda Twin Waterfalls', 'Colonial Post Office & Gregory Lake', 'Single-estate tea factory tour'],
      },
      {
        day: 3,
        title: 'World’s End at Horton Plains',
        description: 'Dawn trek through Horton Plains National Park to the dramatic 880m sheer drop at World’s End.',
        highlights: ['World’s End precipice', 'Baker’s Falls cascade', 'Misty cloud forest trail'],
      },
      {
        day: 4,
        title: 'Iconic Mountain Train Journey to Ella',
        description: 'Board the world-famous scenic train winding over misty ravines into Ella.',
        highlights: ['Scenic hill train ride', 'Nine Arch Bridge sunset view', 'Ella town cafe vibes'],
      },
      {
        day: 5,
        title: 'Little Adam’s Peak & Ravana Falls',
        description: 'Gentle sunrise hike to Little Adam’s Peak with 360-degree panoramic views of Ella Gap.',
        highlights: ['Little Adam’s Peak sunrise', 'Ravana Falls photo stop', 'Luxury mountain resort stay'],
      },
      {
        day: 6,
        title: 'Descent to South Coast / Airport',
        description: 'Scenic descent through southern mountain passes to Colombo or beach extension.',
        highlights: ['Panoramic valley vistas', 'Expressway return transfer'],
      },
    ],
  },
  {
    title: 'Wild Leopards Safari & Southern Gold Coast',
    slug: 'wild-leopards-safari-southern-gold-coast',
    tourType: 'WILDLIFE',
    durationDays: 7,
    durationNights: 6,
    basePrice: 820,
    isFeatured: true,
    primaryDestinationSlug: 'yala',
    destinationSlugs: ['yala', 'mirissa', 'galle-fort'],
    mainImageFileName: 'yala_leopards_safari.jpg',
    galleryImageFileNames: ['yala.jpg', 'mirissa.jpg', 'galle_fort_ramparts.jpg'],
    description:
      'Experience the thrill of private 4WD leopard tracking across Yala National Park, oceanfront relaxation on Mirissa golden sands, and historic sunset walks along Galle Dutch Fort.',
    inclusions: [
      'Private luxury air-conditioned vehicle & licensed chauffeur',
      'Exclusive private 4WD safari jeep in Yala with expert tracker',
      'All highway tolls, fuel, vehicle insurance, and chauffeur costs',
      'Complimentary chilled water & onboard Wi-Fi',
    ],
    exclusions: ['National park entry permits', 'Whale watching boat charter fees', 'Personal alcoholic beverages'],
    itinerary: [
      {
        day: 1,
        title: 'Airport Transfer to Yala Wilderness Frontier',
        description: 'Direct highway transfer through the southern countryside to your safari lodge in Yala.',
        highlights: ['Southern Expressway cruise', 'Arrival at luxury tented camp', 'Evening campfire drinks'],
      },
      {
        day: 2,
        title: 'Dawn & Dusk Game Drives in Yala National Park',
        description: 'Full day wildlife tracking focusing on leopards, sloth bears, and Asian elephant herds.',
        highlights: ['Private 4WD safari tracking', 'Leopard spotter guide', 'Manik Ganga river bank break'],
      },
      {
        day: 3,
        title: 'Coastal Drive to Mirissa Palm Bay',
        description: 'Scenic transfer along the southern coastline to Mirissa crescent beach.',
        highlights: ['Coconut Tree Hill panorama', 'Oceanfront sunset dining', 'Fresh seafood barbecue'],
      },
      {
        day: 4,
        title: 'Blue Whale Watching Expedition',
        description: 'Morning private yacht or boat excursion in search of giant blue whales and spinner dolphins.',
        highlights: ['Blue Whale migration corridor', 'Dolphin pods playing alongside', 'Afternoon beach leisure'],
      },
      {
        day: 5,
        title: 'Galle Dutch Fort Heritage Living',
        description: 'Transfer to UNESCO Galle Fort. Guided walk through 17th-century ramparts and lighthouse.',
        highlights: ['Galle Fort Lighthouse', 'Dutch Reformed Church', 'Artisan boutiques & gelato'],
      },
      {
        day: 6,
        title: 'Turtle Hatcheries & Coastal Express',
        description: 'Visit Kosgoda sea turtle conservation project and coastal lagoon boat safari.',
        highlights: ['Sea turtle sanctuary', 'Madu River mangrove safari', 'Galle sunset ramparts'],
      },
      {
        day: 7,
        title: 'Colombo Farewell & Departure',
        description: 'Comfortable transfer via Southern Expressway directly to Colombo or CMB Airport.',
        highlights: ['Expressway fast transit', 'Airport departure farewell'],
      },
    ],
  },
  {
    title: 'Southern Coastal Heritage & Whales',
    slug: 'southern-coastal-heritage-whales',
    tourType: 'COASTAL',
    durationDays: 4,
    durationNights: 3,
    basePrice: 460,
    isFeatured: false,
    primaryDestinationSlug: 'galle-fort',
    destinationSlugs: ['galle-fort', 'mirissa', 'colombo'],
    mainImageFileName: 'galle_fort_ramparts.jpg',
    galleryImageFileNames: ['mirissa.jpg'],
    description:
      'A relaxed 4-day tropical coastal getaway combining UNESCO maritime heritage in Galle Fort with whale watching and oceanfront dining in Mirissa.',
    inclusions: [
      'Private air-conditioned vehicle throughout',
      'Dedicated licensed chauffeur-guide',
      'All fuel and highway tolls',
      'Daily chilled bottled water',
    ],
    exclusions: ['Optional boat charters', 'Personal expenses'],
    itinerary: [
      {
        day: 1,
        title: 'Colombo / Airport to Galle Fort',
        description: 'Expressway transit to the colonial citadel of Galle Fort.',
        highlights: ['Smooth expressway transfer', 'Sunset ramparts stroll'],
      },
      {
        day: 2,
        title: 'Mirissa Whale Watching & Beach Leisure',
        description: 'Morning ocean excursion followed by beach relaxation at Secret Beach.',
        highlights: ['Whale watching cruise', 'Mirissa bay relaxation'],
      },
      {
        day: 3,
        title: 'Galle Fort Heritage & Cinnamon Plantation',
        description: 'Explore Dutch architecture and visit a traditional southern cinnamon estate.',
        highlights: ['Galle Lighthouse', 'Cinnamon peelers demonstration'],
      },
      {
        day: 4,
        title: 'Coastal Return to Colombo',
        description: 'Leisurely breakfast and expressway return to Colombo or Airport.',
        highlights: ['Souvenir shopping', 'Airport drop-off'],
      },
    ],
  },
  {
    title: 'Grand Ceylon Odyssey (Round-Island Signature)',
    slug: 'grand-ceylon-odyssey-round-island',
    tourType: 'LUXURY',
    durationDays: 10,
    durationNights: 9,
    basePrice: 1280,
    isFeatured: true,
    primaryDestinationSlug: 'colombo',
    destinationSlugs: ['colombo', 'sigiriya', 'kandy', 'nuwara-eliya', 'ella', 'yala', 'galle-fort'],
    mainImageFileName: 'sigiriya_hero_bg.jpg',
    galleryImageFileNames: ['ceylon_tea_highlands.jpg', 'yala_leopards_safari.jpg', 'galle_fort_ramparts.jpg'],
    description:
      'The definitive Sri Lankan expedition: encompasses ancient rock citadels, sacred Buddhist shrines, misty tea plantations, high-altitude train rides, leopard safaris, and Dutch colonial ramparts.',
    inclusions: [
      'Dedicated luxury vehicle with chauffeur for the full 10-day tour',
      'First class scenic mountain train tickets',
      'Private 4WD Yala Safari Jeep with expert naturalist',
      'All tolls, chauffeur accommodation, fuel, taxes, and onboard Wi-Fi',
    ],
    exclusions: ['Monument tickets & park entrance permits', 'Personal tipping & optional activities'],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Colombo & Luxury Welcome',
        description: 'VIP airport reception and private transfer to oceanfront luxury hotel in Colombo.',
        highlights: ['VIP airport greeting', 'Galle Face Green sunset'],
      },
      {
        day: 2,
        title: 'Transfer to Sigiriya Citadel & Cave Temples',
        description: 'Journey north into the Cultural Triangle with a stop at Dambulla Cave Monasteries.',
        highlights: ['Dambulla Caves', 'Cultural Triangle resort check-in'],
      },
      {
        day: 3,
        title: 'Sigiriya Rock & Ancient Polonnaruwa Ruins',
        description: 'Conquer the 5th-century Lion Rock and cycle through the medieval ruins of Polonnaruwa.',
        highlights: ['Sigiriya Lion Rock', 'Gal Vihara rock statues'],
      },
      {
        day: 4,
        title: 'Spice Gardens & Royal Kingdom of Kandy',
        description: 'Scenic drive to Kandy, visiting the sacred Temple of the Tooth and cultural dance show.',
        highlights: ['Temple of the Tooth', 'Kandyan drumming performance'],
      },
      {
        day: 5,
        title: 'Highlands Ascent to Nuwara Eliya Tea Estates',
        description: 'Climb into the cloud forests, touring premier tea plantations and colonial estates.',
        highlights: ['Ramboda Falls', 'Tea factory tasting'],
      },
      {
        day: 6,
        title: 'Scenic Mountain Train Ride to Ella',
        description: 'Ride the world-renowned blue train over viaducts into the picturesque mountain hamlet of Ella.',
        highlights: ['Scenic mountain train', 'Nine Arch Bridge'],
      },
      {
        day: 7,
        title: 'Descent to Yala Safari Wilderness',
        description: 'Drop down into the arid southern plains for luxury safari lodge check-in.',
        highlights: ['Ravana Falls', 'Safari briefing'],
      },
      {
        day: 8,
        title: 'Full Day Yala National Park Safari',
        description: 'Dedicated 4WD game drives tracking leopards, elephants, and crocodiles.',
        highlights: ['Leopard tracking', 'Wild elephant herds'],
      },
      {
        day: 9,
        title: 'Southern Coastline & Galle Dutch Fort',
        description: 'Drive along the coastline to Galle Fort for sunset drinks on the ocean ramparts.',
        highlights: ['Galle Fort Lighthouse', 'Sunset cocktail overlooking Indian Ocean'],
      },
      {
        day: 10,
        title: 'Colombo Expressway & Airport Departure',
        description: 'Smooth highway return transfer to Colombo for departure flights.',
        highlights: ['Expressway transfer', 'Airport departure'],
      },
    ],
  },
  {
    title: 'Sacred Wonders & Wilderness Sanctuaries',
    slug: 'sacred-wonders-wilderness-sanctuaries',
    tourType: 'PILGRIMAGE',
    durationDays: 3,
    durationNights: 2,
    basePrice: 340,
    isFeatured: false,
    primaryDestinationSlug: 'kandy',
    destinationSlugs: ['kandy', 'sigiriya'],
    mainImageFileName: 'kandy_temple_lake.jpg',
    galleryImageFileNames: ['sigiriya.jpg'],
    description:
      'A compact 3-day spiritual and cultural pilgrimage exploring the sacred relics of Kandy and the ancient cave shrines of Dambulla.',
    inclusions: [
      'Private vehicle & chauffeur for 3 days',
      'All highway tolls, fuel, and chauffeur allowances',
      'Chilled bottled water daily',
    ],
    exclusions: ['Temple entrance tickets', 'Personal expenses'],
    itinerary: [
      {
        day: 1,
        title: 'Airport / Colombo to Temple of the Tooth',
        description: 'Pickup and transfer to Kandy to attend the evening sacred relic ceremony.',
        highlights: ['Temple of the Tooth puja ceremony', 'Kandy Lake night view'],
      },
      {
        day: 2,
        title: 'Dambulla Cave Temples & Sigiriya Panoramas',
        description: 'Full day excursion to the ancient cave temples and Sigiriya viewpoint.',
        highlights: ['Dambulla rock caves', 'Pidurangala sunset vista'],
      },
      {
        day: 3,
        title: 'Royal Botanical Gardens & Departure',
        description: 'Morning stroll through Peradeniya gardens followed by transfer to Colombo / Airport.',
        highlights: ['Peradeniya orchid house', 'Return airport transfer'],
      },
    ],
  },
];
