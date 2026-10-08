import type { PrismaClient } from '../../prisma/generated/client.js';
import { fleetData } from '../data/fleet.data.js';
import { uploadLocalImageToCloudinary } from '../utils/cloudinary-uploader.js';

export async function seedFleet(prisma: PrismaClient): Promise<void> {
  console.log('🚗 Seeding 3 Fleet Vehicle Types & Vehicles with Cloudinary Uploads...');

  for (const item of fleetData) {
    console.log(`  Uploading image for category: "${item.name}"...`);
    const categoryImageUrl = await uploadLocalImageToCloudinary(item.imageFileName, 'vehicle-types');

    // 1. Upsert Vehicle Type
    const vehicleType = await prisma.vehicleType.upsert({
      where: { name: item.name },
      update: {
        capacity: item.capacity,
        luggageCap: item.luggageCap,
        imageUrl: categoryImageUrl,
        isActive: true,
      },
      create: {
        name: item.name,
        capacity: item.capacity,
        luggageCap: item.luggageCap,
        imageUrl: categoryImageUrl,
        isActive: true,
      },
    });

    console.log(`  ✓ Vehicle Type configured: ${vehicleType.name} (ID: ${vehicleType.id})`);

    // 2. Upload vehicle specific photos
    const vehicleImageUrls: string[] = [];
    for (const vImg of item.vehicle.imageFileNames) {
      const vUrl = await uploadLocalImageToCloudinary(vImg, 'vehicles');
      vehicleImageUrls.push(vUrl);
    }

    // 3. Upsert Vehicle
    const vehicle = await prisma.vehicle.upsert({
      where: { licensePlate: item.vehicle.licensePlate },
      update: {
        vehicleTypeId: vehicleType.id,
        modelName: item.vehicle.modelName,
        capacity: item.vehicle.capacity,
        source: item.vehicle.source,
        images: vehicleImageUrls,
        isActive: true,
      },
      create: {
        vehicleTypeId: vehicleType.id,
        modelName: item.vehicle.modelName,
        licensePlate: item.vehicle.licensePlate,
        capacity: item.vehicle.capacity,
        source: item.vehicle.source,
        images: vehicleImageUrls,
        isActive: true,
      },
    });

    console.log(`    ↳ Vehicle registered: ${vehicle.modelName} [Plate: ${vehicle.licensePlate}, ID: ${vehicle.id}]`);
  }
}
