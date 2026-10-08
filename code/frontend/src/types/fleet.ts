import type { VehicleType } from './vehicleType';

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

export interface FleetVehiclePresentation {
  id: string;
  dbId: number;
  name: string;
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
  modelBadge: string;
  features: string[];
  recommendedFor: string;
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

/**
 * Calculates a realistic daily base rate (in USD) based on vehicle capacity & name
 */
export const calculateVehicleDailyRate = (vt: Pick<VehicleType, 'capacity' | 'name'>): number => {
  const lower = vt.name.toLowerCase();
  if (lower.includes('luxury') || lower.includes('prado') || lower.includes('lexus')) {
    return 135;
  }
  if (lower.includes('van') || lower.includes('kdh') || lower.includes('hiace') || vt.capacity >= 7) {
    return 145;
  }
  if (lower.includes('bus') || lower.includes('coach') || vt.capacity >= 14) {
    return 220;
  }
  if (lower.includes('sedan') || lower.includes('prius') || lower.includes('premio')) {
    return 85;
  }
  return Math.max(75, Math.round(55 + vt.capacity * 10));
};

/**
 * Derives a full UI presentation model from a database VehicleType record
 */
export const getVehicleTypePresentation = (vt: VehicleType): FleetVehiclePresentation => {
  const dailyRate = calculateVehicleDailyRate(vt);
  const code = `CATEGORY V-${String(vt.id).padStart(2, '0')}`;
  const lowerName = vt.name.toLowerCase();

  // Resolve default or uploaded image
  let defaultImage = '/images/fleet_suv.jpg';
  let interiorImage = '/images/prado_interior.jpg';
  let heroImage = '/images/prado_estate_hero.jpg';

  if (lowerName.includes('van') || vt.capacity >= 7) {
    defaultImage = '/images/fleet_van.jpg';
    interiorImage = '/images/van.jpg';
    heroImage = '/images/van_coastal_hero.jpg';
  } else if (lowerName.includes('safari') || lowerName.includes('4wd') || lowerName.includes('jeep')) {
    defaultImage = '/images/fleet_safari.jpg';
    interiorImage = '/images/prado_interior.jpg';
    heroImage = '/images/safari_yala_hero.jpg';
  }

  const primaryImage = vt.imageUrl || defaultImage;

  return {
    id: String(vt.id),
    dbId: vt.id,
    name: vt.name,
    categoryCode: code,
    guestBadge: `Up to ${vt.capacity} Guests`,
    capacityPax: `Up to ${vt.capacity} Guests (or ${vt.capacity + 1} cozy)`,
    luggageCount: vt.luggageCap,
    pricePerDayUSD: dailyRate,
    image: primaryImage,
    description: `Engineered for effortless touring across Sri Lanka with a capacity of up to ${vt.capacity} passengers and ${vt.luggageCap} standard luggage bags.`,
    subTitle: `The premier choice for comfortable journeys across scenic highland passes, coastal expressways, and historic cultural triangle routes in whispered comfort.`,
    pills: [
      'Climate Controlled A/C',
      'Dedicated Chauffeur Guide',
      `Luggage Space (${vt.luggageCap} bags)`,
      'Complimentary Wi-Fi',
    ],
    model: `Model: ${vt.name}`,
    modelBadge: 'VERIFIED LUXURY FLEET',
    features: [
      'Climate Controlled Dual-Zone A/C',
      'Private SLTDA Licensed Driver-Guide',
      `Dedicated Luggage Space (${vt.luggageCap} bags)`,
      'High-Speed Mobile Wi-Fi Onboard',
      'Highway Express Tolls & Fuel Included',
    ],
    recommendedFor:
      vt.capacity <= 4
        ? 'Couples & Small Families seeking agile, private comfort'
        : 'Families, Group Tours & Executive Delegations',

    quickMetrics: {
      capacity: `Up to ${vt.capacity} Guests`,
      luggage: `${vt.luggageCap} Large Suitcases`,
      climate: 'Dual-Zone A/C + Clean Air Filter',
      capability: 'Highway Express & Hill Country Spec',
      service: 'Dedicated English-Speaking Chauffeur',
    },

    portfolio: {
      mainImage: primaryImage,
      mainLocation: 'Sri Lanka Scenic Routes',
      mainCaption: `Private, luxury chauffeured ${vt.name} featuring premium interior appointments and generous luggage capacity for round-island touring.`,
      gallery: [
        {
          image: interiorImage,
          tag: 'CABIN COMFORT',
          title: 'Ergonomic Seating & Quiet Ride',
        },
        {
          image: heroImage,
          tag: 'TOUR OPERATIONS',
          title: 'Proven Across Ceylon Highways & Tea Country',
        },
        {
          image: '/images/prado_chauffeur.jpg',
          tag: 'PROFESSIONAL CHAUFFEUR',
          title: 'SLTDA Licensed & Defensive Driving Certified',
        },
      ],
    },

    overviewParagraphs: [
      `Our ${vt.name} category combines executive travel refinement with genuine touring practicality across Sri Lanka's diverse terrains. Whether navigating tight hairpin switchbacks to tea plantations or cruising along the southern expressway, passenger comfort is paramount.`,
      `Every journey in this category is piloted by our thoroughly vetted English-speaking chauffeur-guides, complete with daily vehicle sanitization, unlimited fresh bottled water, and active route tracking for peace of mind.`,
    ],

    specCards: [
      {
        icon: 'Car',
        title: 'Vehicle Tier & Spec',
        subtitle: `${vt.name} with reinforced suspension and generous ground clearance.`,
      },
      {
        icon: 'Shield',
        title: 'Full Insurance Cover',
        subtitle: 'Comprehensive passenger liability insurance up to $1,000,000 USD included.',
      },
      {
        icon: 'Wifi',
        title: 'Always Connected',
        subtitle: 'High-speed 4G/5G Wi-Fi hotspot available inside the vehicle for all passengers.',
      },
      {
        icon: 'Sparkles',
        title: 'Pristine Sanitization',
        subtitle: 'Deep cabin detailing, climate filter sanitation, and cold water cooler replenished daily.',
      },
      {
        icon: 'Briefcase',
        title: 'Luggage Capacity',
        subtitle: `Engineered boot holds up to ${vt.luggageCap} large bags plus carry-on backpacks.`,
      },
    ],

    chauffeur: {
      name: 'Chaminda & Dedicated Chauffeur Fleet',
      title: 'Senior Chauffeur Guide (14+ Yrs Island Experience)',
      experience: '14+ Years Guiding & Defensive Driving Certification',
      description:
        'Courteous, discreet, and deeply knowledgeable on cultural landmarks, hidden culinary gems, and the best vantage points across Sri Lanka.',
      highlights: [
        'Fluent English & Tourist Board Certified',
        'Expert navigation of highland passes & bypass routes',
        '24/7 Operations Desk Dispatch Support',
      ],
      image: '/images/prado_chauffeur.jpg',
    },

    inclusions: [
      'Dedicated English-speaking chauffeur-guide for the full duration',
      'All vehicle fuel and expressway toll charges',
      'Chauffeur meals, overnight accommodation allowance, and parking fees',
      'Comprehensive passenger vehicle liability insurance',
      'Complimentary chilled bottled water & onboard 4G Wi-Fi',
    ],

    optimalRoutes: [
      {
        routeNumber: 'ROUTE 01',
        title: 'Colombo to Central Highlands & Tea Trails',
        elevation: 'Elevation 1,868m',
        waypoints: 'Colombo → Kandy → Nuwara Eliya → Ella',
        description:
          'Scenic ascent through emerald tea estates, mist-covered mountain passes, and historic colonial towns.',
        badges: ['Highland Spec', 'Scenic Panoramas', 'Smooth Ride'],
      },
      {
        routeNumber: 'ROUTE 02',
        title: 'Cultural Triangle & Wildlife Safari Circuit',
        elevation: 'Elevation 220m',
        waypoints: 'Sigiriya → Dambulla → Polonnaruwa → Minneriya',
        description:
          'Spacious comfort during warm afternoon transfers between ancient rock fortresses and elephant gathering corridors.',
        badges: ['Cool Cabin A/C', 'Spacious Legroom', 'Reliable Touring'],
      },
    ],
  };
};
