import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../prisma/generated/client.js';
import { seedAdmins } from './seeders/admin.seed.js';
import { seedSettings } from './seeders/settings.seed.js';
import { seedDestinations } from './seeders/destinations.seed.js';
import { seedTours } from './seeders/tours.seed.js';
import { seedFleet } from './seeders/fleet.seed.js';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error('❌ Error: DATABASE_URL environment variable is missing.');
  process.exit(1);
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('========================================');
  console.log('🚀 Starting Database Seeding Pipeline');
  console.log('========================================\n');

  // 1. Seed Core Administrative Users
  await seedAdmins(prisma);

  // 2. Seed System Settings & Policies
  await seedSettings(prisma);

  // 3. Seed Destinations with Cloudinary
  await seedDestinations(prisma);

  // 4. Seed 6 Curated Tours with Cloudinary
  await seedTours(prisma);

  // 5. Seed 3 Fleet Categories & Vehicles with Cloudinary
  await seedFleet(prisma);

  console.log('\n========================================');
  console.log('✅ All Database Seeders Completed Successfully');
  console.log('========================================');
}

main()
  .catch((error) => {
    console.error('\n❌ Seeding failed with error:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
