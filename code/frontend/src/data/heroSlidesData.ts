import ellaImg from '@/assets/images/ella_nine_arch_bridge.jpg';
import nineArchImg from '@/assets/images/nine_arch.jpg';
import sigiriyaImg from '@/assets/images/sigiriya_hero_bg.jpg';
import sigiriyaCitadelImg from '@/assets/images/sigiriya.jpg';
import kandyImg from '@/assets/images/kandy_temple_lake.jpg';
import teaImg from '@/assets/images/ceylon_tea_highlands.jpg';
import yalaImg from '@/assets/images/yala_leopards_safari.jpg';
import yalaCoastImg from '@/assets/images/yala.jpg';
import galleImg from '@/assets/images/galle_fort_ramparts.jpg';
import mirissaImg from '@/assets/images/mirissa.jpg';

export interface DestinationHotspot {
  id: string;
  name: string;
  subtitle: string;
  x: number; // percentage
  y: number; // percentage
  elevation: string;
  bestSeason: string;
  driveTimeFromAirport: string;
  googleMapsPlaceQuery: string;
  googleMapsEmbedQuery: string;
  googleEarthQuery: string;
  description: string;
  matchedTourCategory: string;
}

export interface HeroDestinationSlide {
  id: string;
  number: string;
  title: string;
  scriptText: string;
  groundImage: string;
  aerialImage: string;
  helicopterTelemetry: {
    altitude: string;
    speed: string;
    heading: string;
    coordinates: string;
  };
  hotspots: DestinationHotspot[];
}

export const HERO_SLIDES: HeroDestinationSlide[] = [
  {
    id: 'ella',
    number: '01',
    title: 'ELLA',
    scriptText: 'Explore Beautiful',
    groundImage: ellaImg,
    aerialImage: nineArchImg,
    helicopterTelemetry: {
      altitude: '2,480 FT',
      speed: '82 KTS',
      heading: '048° NE',
      coordinates: '6.8667° N, 81.0466° E',
    },
    hotspots: [
      {
        id: 'nine-arch-viaduct',
        name: 'Nine Arch Viaduct',
        subtitle: '1921 British Colonial Stone Railway Viaduct',
        x: 46,
        y: 48,
        elevation: '1,041 m',
        bestSeason: 'Dec – Apr & Jul – Sep',
        driveTimeFromAirport: '4.5 hrs via Southern Expressway',
        googleMapsPlaceQuery: 'Demodara+Nine+Arch+Bridge,+Ella',
        googleMapsEmbedQuery: 'Nine+Arch+Bridge+Ella+Sri+Lanka',
        googleEarthQuery: 'Nine+Arch+Bridge+Ella',
        description:
          'World-renowned stone bridge built without steel during WWI, arching gracefully across mist-covered tea ravines.',
        matchedTourCategory: 'adventure',
      },
      {
        id: 'little-adams-peak',
        name: "Little Adam's Peak",
        subtitle: 'Panoramic Mountain Ridge Trail',
        x: 72,
        y: 35,
        elevation: '1,141 m',
        bestSeason: 'Jan – May',
        driveTimeFromAirport: '4.5 hrs',
        googleMapsPlaceQuery: "Little+Adam's+Peak,+Ella",
        googleMapsEmbedQuery: 'Little+Adams+Peak+Ella',
        googleEarthQuery: 'Little+Adams+Peak+Ella',
        description:
          'Spectacular hiking trail overlooking the deep Ella Gap, Ravana Falls canyon, and tea valleys.',
        matchedTourCategory: 'adventure',
      },
    ],
  },
  {
    id: 'sigiriya',
    number: '02',
    title: 'SIGIRIYA',
    scriptText: 'Discover Majestic',
    groundImage: sigiriyaImg,
    aerialImage: sigiriyaCitadelImg,
    helicopterTelemetry: {
      altitude: '1,920 FT',
      speed: '95 KTS',
      heading: '012° N',
      coordinates: '7.9570° N, 80.7603° E',
    },
    hotspots: [
      {
        id: 'lion-rock-fortress',
        name: 'Lion Rock Fortress',
        subtitle: '5th Century King Kashyapa UNESCO Citadel',
        x: 50,
        y: 42,
        elevation: '349 m (Rock summit)',
        bestSeason: 'Year-round (Best: Nov – Apr)',
        driveTimeFromAirport: '3.5 hrs via Central Highway',
        googleMapsPlaceQuery: 'Sigiriya+Fortress,+Sigiriya',
        googleMapsEmbedQuery: 'Sigiriya+Fortress+Sri+Lanka',
        googleEarthQuery: 'Sigiriya+Fortress',
        description:
          'A monolithic volcanic rock rising 200m above the jungle canopy, housing ancient frescoes, water gardens, and royal palace ruins.',
        matchedTourCategory: 'cultural',
      },
      {
        id: 'pidurangala-monastery',
        name: 'Pidurangala Rock',
        subtitle: 'Ancient Buddhist Sanctuary & Sunrise Viewpoint',
        x: 78,
        y: 32,
        elevation: '358 m',
        bestSeason: 'Nov – May',
        driveTimeFromAirport: '3.5 hrs',
        googleMapsPlaceQuery: 'Pidurangala+Rock,+Sigiriya',
        googleMapsEmbedQuery: 'Pidurangala+Rock+Sigiriya',
        googleEarthQuery: 'Pidurangala+Rock',
        description:
          'Historic cave temple complex offering the most iconic 360° panoramic sunrise vista of Sigiriya fortress.',
        matchedTourCategory: 'cultural',
      },
    ],
  },
  {
    id: 'kandy',
    number: '03',
    title: 'KANDY',
    scriptText: 'Witness Sacred',
    groundImage: kandyImg,
    aerialImage: teaImg,
    helicopterTelemetry: {
      altitude: '2,650 FT',
      speed: '88 KTS',
      heading: '124° SE',
      coordinates: '7.2906° N, 80.6337° E',
    },
    hotspots: [
      {
        id: 'temple-tooth-relic',
        name: 'Temple of the Sacred Tooth',
        subtitle: 'Sri Dalada Maligawa Royal Palace',
        x: 48,
        y: 52,
        elevation: '500 m',
        bestSeason: 'Jul – Aug (Esala Perahera Festival)',
        driveTimeFromAirport: '2.5 hrs via Colombo-Kandy Expressway',
        googleMapsPlaceQuery: 'Temple+of+the+Sacred+Tooth+Relic,+Kandy',
        googleMapsEmbedQuery: 'Temple+of+the+Sacred+Tooth+Relic+Kandy',
        googleEarthQuery: 'Temple+of+the+Sacred+Tooth+Relic',
        description:
          'The spiritual heart of Sri Lanka housing the sacred relic of the tooth of the Buddha, set beside Kandy Lake.',
        matchedTourCategory: 'cultural',
      },
    ],
  },
  {
    id: 'yala',
    number: '04',
    title: 'YALA',
    scriptText: 'Encounter Wild',
    groundImage: yalaImg,
    aerialImage: yalaCoastImg,
    helicopterTelemetry: {
      altitude: '1,450 FT',
      speed: '105 KTS',
      heading: '188° S',
      coordinates: '6.3639° N, 81.5161° E',
    },
    hotspots: [
      {
        id: 'yala-block-one',
        name: 'Yala National Park (Block 1)',
        subtitle: 'Highest Leopard Density in the World',
        x: 52,
        y: 46,
        elevation: '30 m (Coastal Plain)',
        bestSeason: 'Feb – Jul (Dry season wildlife sightings)',
        driveTimeFromAirport: '4.5 hrs via Southern Expressway',
        googleMapsPlaceQuery: 'Yala+National+Park,+Palatupana',
        googleMapsEmbedQuery: 'Yala+National+Park+Sri+Lanka',
        googleEarthQuery: 'Yala+National+Park',
        description:
          'Vast protected ecosystem of monsoon forests, coastal lagoons, and open grasslands inhabited by leopards, elephants, and sloth bears.',
        matchedTourCategory: 'wildlife',
      },
    ],
  },
  {
    id: 'galle',
    number: '05',
    title: 'GALLE',
    scriptText: 'Experience Ocean',
    groundImage: galleImg,
    aerialImage: mirissaImg,
    helicopterTelemetry: {
      altitude: '1,200 FT',
      speed: '90 KTS',
      heading: '260° W',
      coordinates: '6.0328° N, 80.2168° E',
    },
    hotspots: [
      {
        id: 'galle-dutch-fort',
        name: 'Galle Dutch Fort',
        subtitle: 'UNESCO Living World Heritage Citadel',
        x: 50,
        y: 50,
        elevation: '15 m (Seaside Bastions)',
        bestSeason: 'Nov – Apr',
        driveTimeFromAirport: '2 hrs via Southern Expressway',
        googleMapsPlaceQuery: 'Galle+Fort,+Galle',
        googleMapsEmbedQuery: 'Galle+Fort+Sri+Lanka',
        googleEarthQuery: 'Galle+Fort',
        description:
          '16th-century oceanfront citadel with cobble-stoned streets, colonial lighthouses, boutique villas, and bastions overlooking the Indian Ocean.',
        matchedTourCategory: 'beach',
      },
    ],
  },
];
