export interface DestinationItem {
  id: string;
  name: string;
  region: string;
  tagline: string;
  image: string;
  bestTime: string;
  activitiesCount: number;
  popularFor: string[];
}

export const DESTINATIONS_DATA: DestinationItem[] = [
  {
    id: 'sigiriya-dambulla',
    name: 'Sigiriya & Cultural Triangle',
    region: 'North Central Province',
    tagline: 'Ancient 5th-Century Fortress in the Sky',
    image: '/images/sigiriya.jpg',
    bestTime: 'Nov - April',
    activitiesCount: 18,
    popularFor: ['Lion Rock Citadel', 'Cave Temples', 'Minneriya Elephant Safari', 'Village Tours'],
  },
  {
    id: 'ella-nuwara-eliya',
    name: 'Ella & Tea Highlands',
    region: 'Central Hill Country',
    tagline: 'Rolling Emerald Tea Estates & Misty Mountain Passes',
    image: '/images/nine_arch.jpg',
    bestTime: 'Dec - May',
    activitiesCount: 24,
    popularFor: ['Nine Arch Bridge', 'Scenic Blue Train', 'Little Adams Peak', 'Tea Factory Tours'],
  },
  {
    id: 'mirissa-galle',
    name: 'Mirissa & Southern Riviera',
    region: 'Southern Coast',
    tagline: 'Whale Watching Capital & Colonial Dutch Ramparts',
    image: '/images/mirissa.jpg',
    bestTime: 'Oct - April',
    activitiesCount: 30,
    popularFor: ['Blue Whale Safari', 'Galle Fort Walk', 'Coconut Tree Hill', 'Surfing & Seafood'],
  },
  {
    id: 'yala-national-park',
    name: 'Yala National Park',
    region: 'Southeast Coast',
    tagline: 'Highest Leopard Density Sanctuary in the World',
    image: '/images/yala.jpg',
    bestTime: 'Feb - July',
    activitiesCount: 12,
    popularFor: ['Leopard Track Safaris', 'Sloth Bears', 'Wild Elephant Herds', 'Coastal Dunes'],
  },
];
