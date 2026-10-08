import type { PrismaClient } from '../../prisma/generated/client.js';
import { destinationsData } from '../data/destinations.data.js';
import { uploadLocalImageToCloudinary } from '../utils/cloudinary-uploader.js';

export async function seedDestinations(prisma: PrismaClient): Promise<void> {
  console.log('🌴 Seeding Destinations with Cloudinary Uploads...');

  for (const dest of destinationsData) {
    console.log(`  Uploading image for ${dest.name}...`);
    const imageUrl = await uploadLocalImageToCloudinary(dest.imageFileName, 'destinations');

    const result = await prisma.destination.upsert({
      where: { slug: dest.slug },
      update: {
        name: dest.name,
        region: dest.region,
        description: dest.description,
        imageUrl,
        isFeatured: dest.isFeatured,
      },
      create: {
        name: dest.name,
        slug: dest.slug,
        region: dest.region,
        description: dest.description,
        imageUrl,
        isFeatured: dest.isFeatured,
      },
    });

    console.log(`  ✓ Destination configured: ${result.name} (ID: ${result.id})`);
  }
}
