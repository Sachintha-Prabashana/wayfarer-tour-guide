export interface DestinationSeedData {
  name: string;
  slug: string;
  region: string;
  description: string;
  imageFileName: string;
  isFeatured: boolean;
}

export const destinationsData: DestinationSeedData[] = [
  {
    name: 'Sigiriya & Cultural Triangle',
    slug: 'sigiriya',
    region: 'Central North',
    description: 'Home to the ancient 5th-century Lion Rock fortress, UNESCO cave temples of Dambulla, and sacred ruins of Polonnaruwa.',
    imageFileName: 'sigiriya.jpg',
    isFeatured: true,
  },
  {
    name: 'Kandy Hill Capital',
    slug: 'kandy',
    region: 'Central Highlands',
    description: 'The last royal kingdom of Sri Lanka, housing the sacred Temple of the Tooth Relic, botanical gardens, and mist-covered tea hills.',
    imageFileName: 'kandy_temple_lake.jpg',
    isFeatured: true,
  },
  {
    name: 'Nuwara Eliya (Little England)',
    slug: 'nuwara-eliya',
    region: 'Central Highlands',
    description: 'Chilly highland retreat featuring rolling emerald tea estates, colonial country houses, waterfalls, and golf courses.',
    imageFileName: 'ceylon_tea_highlands.jpg',
    isFeatured: true,
  },
  {
    name: 'Ella Mountain Pass',
    slug: 'ella',
    region: 'Uva Province',
    description: 'Iconic mountain gap famous for the colonial Nine Arch Bridge, hiking trails up Little Adam’s Peak, and Ravana Falls.',
    imageFileName: 'ella_nine_arch_bridge.jpg',
    isFeatured: true,
  },
  {
    name: 'Yala National Park',
    slug: 'yala',
    region: 'Southern Province',
    description: 'World-renowned safari reserve with the planet’s highest density of wild leopards, Asian elephants, sloth bears, and birdlife.',
    imageFileName: 'yala_leopards_safari.jpg',
    isFeatured: true,
  },
  {
    name: 'Galle Dutch Fort',
    slug: 'galle-fort',
    region: 'Southern Coast',
    description: '17th-century UNESCO fortified coastal citadel filled with Dutch colonial architecture, boutique jewelry shops, and sunset ramparts.',
    imageFileName: 'galle_fort_ramparts.jpg',
    isFeatured: true,
  },
  {
    name: 'Mirissa Coastal Bay',
    slug: 'mirissa',
    region: 'Southern Coast',
    description: 'Palm-fringed golden crescent beach famed for blue whale watching expeditions, sunset surfing, and beachfront dining.',
    imageFileName: 'mirissa.jpg',
    isFeatured: false,
  },
  {
    name: 'Colombo Metropolis',
    slug: 'colombo',
    region: 'Western Province',
    description: 'Vibrant oceanfront capital blending colonial heritage landmarks, modern luxury dining, rooftop lounges, and artisan markets.',
    imageFileName: 'colombo_map_graphic.jpg',
    isFeatured: false,
  },
];
