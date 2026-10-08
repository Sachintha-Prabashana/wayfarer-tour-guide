export interface FleetSeedData {
  name: string;
  capacity: number;
  luggageCap: number;
  imageFileName: string;
  vehicle: {
    modelName: string;
    licensePlate: string;
    capacity: number;
    source: 'OWN';
    imageFileNames: string[];
  };
}

export const fleetData: FleetSeedData[] = [
  {
    name: 'Luxury SUV & 4WD Prado',
    capacity: 4,
    luggageCap: 3,
    imageFileName: 'fleet_suv.jpg',
    vehicle: {
      modelName: 'Toyota Land Cruiser Prado 2024 Luxury',
      licensePlate: 'WP-CAB-4589',
      capacity: 4,
      source: 'OWN',
      imageFileNames: ['fleet_suv.jpg', 'prado_interior.jpg', 'prado_estate_hero.jpg'],
    },
  },
  {
    name: 'Executive Touring Van (High-Roof)',
    capacity: 8,
    luggageCap: 6,
    imageFileName: 'fleet_van.jpg',
    vehicle: {
      modelName: 'Toyota KDH High-Roof Commuter Luxury Edition',
      licensePlate: 'WP-ND-8921',
      capacity: 8,
      source: 'OWN',
      imageFileNames: ['fleet_van.jpg', 'van.jpg', 'van_coastal_hero.jpg'],
    },
  },
  {
    name: 'Wild Expedition 4WD Safari Cruiser',
    capacity: 6,
    luggageCap: 4,
    imageFileName: 'fleet_safari.jpg',
    vehicle: {
      modelName: 'Toyota Hilux Custom Safari Cruiser (Raised Tier)',
      licensePlate: 'SP-SG-6712',
      capacity: 6,
      source: 'OWN',
      imageFileNames: ['fleet_safari.jpg', 'safari_yala_hero.jpg'],
    },
  },
];
