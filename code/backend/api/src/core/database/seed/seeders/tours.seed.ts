import type { PrismaClient } from '../../prisma/generated/client.js';
import { toursData } from '../data/tours.data.js';
import { uploadLocalImageToCloudinary } from '../utils/cloudinary-uploader.js';

export async function seedTours(prisma: PrismaClient): Promise<void> {
  console.log('🏛️ Seeding 6 Curated Tours with Cloudinary Uploads...');

  for (const tour of toursData) {
    console.log(`  Uploading assets for tour: "${tour.title}"...`);
    const mainImageUrl = await uploadLocalImageToCloudinary(tour.mainImageFileName, 'tours');

    const galleryUrls: string[] = [];
    for (const gImage of tour.galleryImageFileNames) {
      const gUrl = await uploadLocalImageToCloudinary(gImage, 'tours');
      galleryUrls.push(gUrl);
    }

    // Find primary destination
    const primaryDest = await prisma.destination.findUnique({
      where: { slug: tour.primaryDestinationSlug },
    });

    // Find all connected destinations
    const connectedDestinations = await prisma.destination.findMany({
      where: { slug: { in: tour.destinationSlugs } },
    });

    const result = await prisma.tour.upsert({
      where: { slug: tour.slug },
      update: {
        title: tour.title,
        tourType: tour.tourType,
        durationDays: tour.durationDays,
        durationNights: tour.durationNights,
        basePrice: tour.basePrice,
        description: tour.description,
        status: 'PUBLISHED',
        isFeatured: tour.isFeatured,
        imageUrl: mainImageUrl,
        images: galleryUrls,
        inclusions: tour.inclusions,
        exclusions: tour.exclusions,
        itinerary: tour.itinerary,
        destinationId: primaryDest?.id ?? null,
        destinations: {
          set: connectedDestinations.map((d) => ({ id: d.id })),
        },
      },
      create: {
        title: tour.title,
        slug: tour.slug,
        tourType: tour.tourType,
        durationDays: tour.durationDays,
        durationNights: tour.durationNights,
        basePrice: tour.basePrice,
        description: tour.description,
        status: 'PUBLISHED',
        isFeatured: tour.isFeatured,
        imageUrl: mainImageUrl,
        images: galleryUrls,
        inclusions: tour.inclusions,
        exclusions: tour.exclusions,
        itinerary: tour.itinerary,
        destinationId: primaryDest?.id ?? null,
        destinations: {
          connect: connectedDestinations.map((d) => ({ id: d.id })),
        },
      },
    });

    console.log(`  ✓ Tour configured: ${result.title} [Status: ${result.status}, ID: ${result.id}]`);
  }
}
