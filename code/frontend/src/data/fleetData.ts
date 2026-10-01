export interface FleetVehicleGalleryItem {
  image: string;
  tag: string;
  title: string;
}

export interface FleetVehicleSpecCard {
  title: string;
  subtitle: string;
  icon: string;
}

export interface FleetVehicleRoute {
  routeNumber: string;
  title: string;
  elevation: string;
  waypoints: string;
  description: string;
  badges: string[];
}

export interface FleetVehicle {
  id: string;
  name: string;
  category: 'sedan' | 'van' | 'suv' | 'bus';
  categoryCode: string;
  guestBadge: string;
  capacityPax: string;
  luggageCount: number;
  pricePerDayUSD: number;
  image: string;
  description: string;
  subTitle: string;
  pills: string[];
  model: string;
  features: string[];
  recommendedFor: string;

  // Detailed Page Additions
  quickMetrics: {
    capacity: string;
    luggage: string;
    climate: string;
    capability: string;
    service: string;
  };
  portfolio: {
    mainImage: string;
    mainLocation: string;
    mainCaption: string;
    gallery: FleetVehicleGalleryItem[];
  };
  overviewParagraphs: string[];
  modelBadge: string;
  specCards: FleetVehicleSpecCard[];
  chauffeur: {
    name: string;
    title: string;
    experience: string;
    description: string;
    highlights: string[];
    image: string;
  };
  inclusions: string[];
  optimalRoutes: FleetVehicleRoute[];
}

export const FLEET_DATA: FleetVehicle[] = [
  {
    id: 'luxury-suv-sedan',
    name: 'Luxury SUV & 4WD Prado',
    category: 'suv',
    categoryCode: 'CATEGORY V-01',
    guestBadge: 'Up to 3 Guests',
    capacityPax: 'Up to 3 Guests (or 4 cozy)',
    luggageCount: 3,
    pricePerDayUSD: 135,
    image: '/images/fleet_suv.jpg',
    description:
      'Ideal for couples and solo explorers wanting an agile, quiet, and plush ride winding through scenic highland roads.',
    subTitle:
      'The premier choice for scenic highland passes, tea country estate switchbacks, and wildlife buffer exploration in whispered comfort.',
    pills: ['Air conditioned', 'Private Driver', 'Luggage Space (3 bags)', 'Complimentary Wi Fi'],
    model: 'Model: Toyota Prado or Lexus RX',
    modelBadge: '2022–2024 MODEL S',
    features: [
      'Air conditioned',
      'Private Driver',
      'Luggage Space (3 bags)',
      'Complimentary Wi Fi',
      'Highway Tolls Included',
    ],
    recommendedFor: 'Couples & Solo Travelers seeking premium comfort',

    quickMetrics: {
      capacity: 'Up to 3 Guests (or 4 cozy)',
      luggage: '3 Large + 2 Daypacks',
      climate: 'Dual-Zone A/C + UV Filter',
      capability: 'Full 4WD High/Low Range',
      service: 'Dedicated Chauffeur Guide',
    },

    portfolio: {
      mainImage: '/images/prado_estate_hero.jpg',
      mainLocation: 'CENTRAL HIGHLANDS · TELDENIYA ESTATE STOP',
      mainCaption:
        'Engineered to glide through the misty elevations of Kandy, Hatton, and Nuwara Eliya with absolute composure.',
      gallery: [
        {
          image: '/images/prado_interior.jpg',
          tag: 'Acoustic Leather Sanctuary',
          title: 'Whisper-quiet interior with acoustic glazing',
        },
        {
          image: '/images/prado_chauffeur.jpg',
          tag: 'Senior Chauffeur Guide Nihal',
          title: 'SLTDA licensed island navigator',
        },
        {
          image: '/images/ella_nine_arch_bridge.jpg',
          tag: 'Central Ridge Sunrise Trail',
          title: 'High clearance mountain pass mobility',
        },
      ],
    },

    overviewParagraphs: [
      'Navigating Sri Lanka’s dramatic geographic shifts—from the balmy coastal lowlands through the serpentine hairpins of Ramboda Pass to the 1,800-meter pinnacle of Nuwara Eliya—demands more than standard transport. Standard executive sedans inevitably cause passenger fatigue along our historical colonial road networks.',
      'The Land Cruiser Prado and Lexus RX fleet are specifically chosen for their proprietary adaptive variable suspension. By neutralizing sudden lateral body roll, you can appreciate panoramic vistas across working tea plantations, mist-covered falls, and jungle corridors without the physical strain of long mountain transits.',
      'Equipped with elevated sightlines, acoustic laminated glazing, and whisper-quiet four-wheel drive dynamics, the vehicle doubles as your private mobile lounge and high-ground photographic viewpoint.',
    ],

    specCards: [
      {
        title: 'Models In Active Circulation',
        subtitle:
          'Toyota Land Cruiser Prado TX-L / Lexus RX 450h AWD hybrid. Strict 3-year retirement lifecycle.',
        icon: 'Car',
      },
      {
        title: 'Drivetrain & Safety Tech',
        subtitle:
          'Permanent 4WD with Active Traction Control (A-TRC), Downhill Assist Control, and Pre-Collision Radar.',
        icon: 'Shield',
      },
      {
        title: 'Audio & Connectivity',
        subtitle:
          'Continuous uncapped 4G/5G Wi-Fi hotspot on board. Dedicated 65W USB-C high-speed charging sockets at every seat.',
        icon: 'Wifi',
      },
      {
        title: 'Seating & Acoustics',
        subtitle:
          'Perforated top-grain leather seating, acoustic glass barrier, integrated roll-up sunshades, and rear climate control dials.',
        icon: 'Sparkles',
      },
      {
        title: 'Luggage Handling',
        subtitle:
          'Accommodates 3 full-size 28" hard check-in cases plus 3 soft carry-ons. Thule enclosed aerodynamic roof box upon advance request.',
        icon: 'Briefcase',
      },
      {
        title: 'Sanitation & Amenities',
        subtitle:
          'Nightly deep UV sterilization, ISOFIX child car safety anchors, and daily replenished chilled lemongrass essential towels.',
        icon: 'HeartHandshake',
      },
    ],

    chauffeur: {
      name: 'Nihal Jayawardena',
      title: 'Senior Island Navigator & Chauffeur Guide',
      experience: '12+ Years Experience',
      description:
        'Every Wayfarer chauffeur is an SLTDA-licensed, English-fluent island veteran with a minimum of 10 accident-free years across difficult terrain. Trained in emergency medical first response, local natural history, and wildlife corridor behavior, your chauffeur discreetly manages baggage handling, estate check-ins, and scenic photo stops.',
      highlights: ['100% Transparent Gratuity Guidelines', 'Zero Forced Commercial Stops'],
      image: '/images/prado_chauffeur.jpg',
    },

    inclusions: [
      'Unlimited Mileage: Uncapped daily kilometers within your customized itinerary.',
      'All Highway Tolls: Southern & Central Expressway passes prepaid automatically.',
      'Chauffeur Full Board: Lodging and meal allowances are 100% pre-covered by Wayfarer.',
      'Daily Refreshment Basket: Fresh King Coconuts, artisan glass-bottled water, and Ceylon tea sweets.',
      '90-Minute Island Replacement Guarantee: 24/7 central dispatch monitoring with immediate emergency vehicle swaps if ever required.',
    ],

    optimalRoutes: [
      {
        routeNumber: 'ROUTE 01',
        title: 'The Central Highlands Tea Trail',
        elevation: '1,890m Max Elevation',
        waypoints: 'Kandy → Hatton → Nuwara Eliya → Ella',
        description:
          'Conquers tight hairpin bends, high-torque estate climbs, and sudden mountain cloudbursts with quiet confidence.',
        badges: ['Smooth Hill Climb', 'High Panoramic Windows'],
      },
      {
        routeNumber: 'ROUTE 02',
        title: 'Cultural Triangle to Yala Wildlife',
        elevation: 'Dual-Terrain Highway & Dirt',
        waypoints: 'Sigiriya & Dambulla → Ella Gap → Yala National Park buffer zone',
        description:
          'Swift dual-lane highway transit transitioning smoothly to rugged safari tent access roads.',
        badges: ['High Ground Clearance', 'Heat Deflecting Glass'],
      },
    ],
  },
  {
    id: 'executive-high-roof-van',
    name: 'Executive High-Roof Van (Toyota KDH)',
    category: 'van',
    categoryCode: 'CATEGORY V-02',
    guestBadge: 'Up to 8 Guests',
    capacityPax: 'Up to 8 Guests + 8 Bags',
    luggageCount: 8,
    pricePerDayUSD: 145,
    image: '/images/fleet_van.jpg',
    description:
      'Generous legroom and reclining seats designed for families and small group adventures with extensive baggage.',
    subTitle:
      'Spacious luxury transit featuring plush reclining captain seats, dual-zone climate control, and full overhead luggage storage.',
    pills: ['Dual Zone AC', 'Private Driver', 'Full Luggage Rack', 'USB Fast Charging'],
    model: 'Model: Toyota KDH High-Roof Luxury Custom',
    modelBadge: '2023–2025 MODEL EX',
    features: [
      'Dual Zone AC',
      'Private Driver',
      'Full Luggage Rack',
      'USB Fast Charging',
      'Reclining Seats',
    ],
    recommendedFor: 'Families & Small Group Adventures',

    quickMetrics: {
      capacity: 'Up to 8 Guests',
      luggage: '8 Large Check-in Cases',
      climate: 'Quad-Blower Dual-Zone A/C',
      capability: 'Heavy Payload Suspension',
      service: 'Senior Chauffeur Guide',
    },

    portfolio: {
      mainImage: '/images/van_coastal_hero.jpg',
      mainLocation: 'SOUTHERN COASTAL EXPRESSWAY · GALLE FORT TRANSIT',
      mainCaption:
        'Engineered for smooth long-distance cruising along Sri Lanka’s expressways and scenic coastal highways.',
      gallery: [
        {
          image: '/images/ceylon_tea_highlands.jpg',
          tag: 'Executive Reclining Interior',
          title: 'Individual leather captain seats with armrests',
        },
        {
          image: '/images/mirissa.jpg',
          tag: 'High-Roof Panoramic Windows',
          title: 'Elevated seating position for scenic viewing',
        },
        {
          image: '/images/nine_arch.jpg',
          tag: 'Extensive Luggage Bay',
          title: 'Rear cargo space for up to 8 large bags',
        },
      ],
    },

    overviewParagraphs: [
      'For families, multi-generational groups, and golf parties travelling together with substantial baggage, spatial comfort is paramount. The Toyota KDH Executive High-Roof Van is custom-built to deliver first-class coach comfort in an agile vehicle footprint.',
      'Every seat is an individually contoured captain chair with independent recline, dedicated overhead reading lights, and direct air-conditioning vents. Generous aisle clearance ensures passengers can move comfortably during road stops.',
    ],

    specCards: [
      {
        title: 'Models In Active Circulation',
        subtitle: 'Toyota KDH 200 High-Roof Executive Edition. Custom Japanese interior upgrade.',
        icon: 'Car',
      },
      {
        title: 'Drivetrain & Safety Tech',
        subtitle:
          '3.0L Turbo Diesel with Vehicle Stability Control (VSC) and Anti-lock Braking (ABS).',
        icon: 'Shield',
      },
      {
        title: 'Audio & Connectivity',
        subtitle:
          'High-speed Wi-Fi, 22-inch overhead fold-down entertainment screen, and USB ports per row.',
        icon: 'Wifi',
      },
      {
        title: 'Seating & Ergonomics',
        subtitle: '8 Individual plush reclining seats with extra legroom and side armrests.',
        icon: 'Sparkles',
      },
      {
        title: 'Cargo & Luggage Capacity',
        subtitle:
          'Dedicated rear luggage vault holds 8 full-size suitcases without blocking aisle space.',
        icon: 'Briefcase',
      },
      {
        title: 'Sanitation & Amenities',
        subtitle:
          'Air purifier ionizer, nightly UV sterilization, and chilled beverage storage box.',
        icon: 'HeartHandshake',
      },
    ],

    chauffeur: {
      name: 'Sunil Perera',
      title: 'Senior Group Chauffeur Guide',
      experience: '15+ Years Experience',
      description:
        'Expert in family travel dynamics and group logistics, ensuring seamless airport arrivals, hotel check-ins, and comfortable rest stops.',
      highlights: ['Family & Kids First-Aid Trained', 'Zero Forced Commercial Stops'],
      image: '/images/sigiriya.jpg',
    },

    inclusions: [
      'Unlimited Mileage: Uncapped daily kilometers within your customized itinerary.',
      'All Highway Tolls: Expressway passes prepaid automatically.',
      'Chauffeur Full Board: Lodging and meal allowances pre-covered 100%.',
      'Daily Refreshment Basket: Fresh King Coconuts and bottled mineral water.',
      '90-Minute Island Replacement Guarantee: Instant replacement vehicle dispatch.',
    ],

    optimalRoutes: [
      {
        routeNumber: 'ROUTE 01',
        title: 'All-Island Cultural & Beach Circuit',
        elevation: 'Coastal & Cultural Plain Transit',
        waypoints: 'Colombo → Cultural Triangle → Pasikudah → Galle',
        description:
          'Effortless highway cruising for large families exploring heritage sites and golden beaches.',
        badges: ['Spacious Group Seating', 'Smooth Highway Ride'],
      },
    ],
  },
  {
    id: 'custom-safari-4x4-cruiser',
    name: 'Custom Safari 4x4 Cruiser (Land Cruiser 70)',
    category: 'suv',
    categoryCode: 'CATEGORY V-03',
    guestBadge: 'Up to 6 Guests',
    capacityPax: 'Up to 6 Guests',
    luggageCount: 4,
    pricePerDayUSD: 160,
    image: '/images/fleet_safari.jpg',
    description:
      'Tiered raised seating, heavy-duty suspension, and 360-degree unobstructed views tailor-built for wildlife photography.',
    subTitle:
      'Custom-built open-roof safari conversion featuring stadium-tiered seating, beanbag camera stabilizers, and heavy snorkels for national park penetrations.',
    pills: ['Open Air Canopy', 'Master Naturalist', 'Binocular Rests', '4WD Low Range'],
    model: 'Model: Custom Land Cruiser 70 Series',
    modelBadge: 'SAFARI SPEC 4X4',
    features: [
      'Open Air Canopy',
      'Master Naturalist Driver',
      'Binocular Rests',
      '4WD Low Range',
      'Heavy Duty Suspension',
    ],
    recommendedFor: 'Wildlife Photography & Safari Expeditions',

    quickMetrics: {
      capacity: 'Up to 6 Expedition Guests',
      luggage: '4 Soft Duffel Bags',
      climate: 'Open-Air Canopy + Shade Canvas',
      capability: 'Heavy-Duty 4WD Low Range',
      service: 'Master Naturalist Chauffeur',
    },

    portfolio: {
      mainImage: '/images/safari_yala_hero.jpg',
      mainLocation: 'YALA NATIONAL PARK · BLOCK 1 BUFFER ZONE',
      mainCaption:
        'Built specifically to navigate deep sand tracks, river crossings, and muddy jungle trails in search of leopards and elephants.',
      gallery: [
        {
          image: '/images/yala_leopards_safari.jpg',
          tag: '360° Unobstructed Viewing',
          title: 'Pop-up roof canopy for high-angle photography',
        },
        {
          image: '/images/sigiriya.jpg',
          tag: 'Stadium Tiered Seating',
          title: 'Every passenger enjoys a clear line of sight',
        },
        {
          image: '/images/ceylon_tea_highlands.jpg',
          tag: 'Camera Stabilizer Rests',
          title: 'Padded armrests and camera beanbag mounts',
        },
      ],
    },

    overviewParagraphs: [
      'Designed specifically for wildlife enthusiasts, birdwatchers, and professional photographers exploring Yala, Wilpattu, Udawalawe, and Minneriya. Standard SUVs cannot withstand deep national park tracks or provide the elevated sightlines required for spotting elusive leopards.',
      'Our Land Cruiser 70 Series vehicles feature custom stadium seating where rear rows are elevated above the front, giving every guest an unobstructed 360-degree panorama.',
    ],

    specCards: [
      {
        title: 'Models In Active Circulation',
        subtitle: 'Toyota Land Cruiser 70 Series Safari Edition. Heavy duty chassis with snorkel.',
        icon: 'Car',
      },
      {
        title: 'Drivetrain & Off-Road Tech',
        subtitle:
          'Dual differential locks, 4WD low range, heavy-duty winch, and Old Man Emu suspension.',
        icon: 'Shield',
      },
      {
        title: 'Safari Accessories',
        subtitle:
          'Beanbag camera mounts, high-power binocular rests, and wildlife field guides on board.',
        icon: 'Sparkles',
      },
      {
        title: 'Seating & Open Canopy',
        subtitle: 'Stadium-tiered padded seating with weather-sealed roll-down canvas rain covers.',
        icon: 'Wifi',
      },
      {
        title: 'Luggage & Equipment Storage',
        subtitle:
          'Secure lockable storage boxes for camera gear, telephoto lenses, and safari duffels.',
        icon: 'Briefcase',
      },
      {
        title: 'Naturalist & Safety Equipment',
        subtitle: 'Spotting scope, first-aid snakebite kit, Satellite GPS tracker, and ice cooler.',
        icon: 'HeartHandshake',
      },
    ],

    chauffeur: {
      name: 'Chaminda Fernando',
      title: 'Master Naturalist & Safari Expedition Leader',
      experience: '14+ Years Wildlife Tracker',
      description:
        'Licensed naturalist guide with expert knowledge of bird calls, leopard tracking, and elephant herd behaviors across Sri Lanka’s national parks.',
      highlights: ['Certified Wildlife Naturalist', 'Expert Camera Positioning Specialist'],
      image: '/images/yala_leopards_safari.jpg',
    },

    inclusions: [
      'Unlimited Mileage: Uncapped daily safari kilometers.',
      'Park Permits Assistance: Pre-arranged park entry passes.',
      'Chauffeur & Naturalist Full Board: 100% pre-covered by Wayfarer.',
      'Chilled Refreshments: Fresh King Coconuts, fruit baskets, and ice water.',
      '24/7 Dispatch Monitoring: Immediate field vehicle backup guarantee.',
    ],

    optimalRoutes: [
      {
        routeNumber: 'ROUTE 01',
        title: 'The Great Wildlife & Big 5 Expedition',
        elevation: 'Jungle, Wetland & Savannah Terrain',
        waypoints: 'Wilpattu → Minneriya → Udawalawe → Yala National Park',
        description:
          'Traverses deep mud tracks, riverbeds, and national park scrublands with complete off-road authority.',
        badges: ['High Ground Clearance', '360° Safari Canopy'],
      },
    ],
  },
];

export const getFleetVehicleById = (id: string): FleetVehicle | undefined => {
  return FLEET_DATA.find((v) => v.id === id);
};
