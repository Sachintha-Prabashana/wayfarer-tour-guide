import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../prisma/generated/client.js';
import { seedAdmins } from './seeders/admin.seed.js';
import { seedSettings } from './seeders/settings.seed.js';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error('❌ Error: DATABASE_URL environment variable is missing.');
  process.exit(1);
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('========================================');
  console.log('🚀 Starting Database Seeding');
  console.log('========================================\n');

  // 1. Seed Core Administrative Users
  await seedAdmins(prisma);

  // 2. Seed System Settings & Policies
  await seedSettings(prisma);

  // Additional modular seeders can be added below:
  // await seedDestinations(prisma);
  // await seedTours(prisma);

  console.log('\n========================================');
  console.log('✅ Database Seeding Completed Successfully');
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
