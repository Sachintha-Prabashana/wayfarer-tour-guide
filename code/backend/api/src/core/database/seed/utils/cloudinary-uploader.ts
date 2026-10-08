import { v2 as cloudinary } from 'cloudinary';
import * as fs from 'fs';
import * as path from 'path';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const cacheMap = new Map<string, string>();

/**
 * Uploads a local image file from the frontend/public/images folder to Cloudinary
 * and returns the secure HTTPS URL.
 */
export async function uploadLocalImageToCloudinary(
  relativeImagePath: string,
  folder: string = 'general',
): Promise<string> {
  const cacheKey = `${folder}:${relativeImagePath}`;
  if (cacheMap.has(cacheKey)) {
    return cacheMap.get(cacheKey)!;
  }

  // Look in frontend/public/images or project assets
  const possiblePaths = [
    path.resolve(process.cwd(), '../../frontend/public/images', relativeImagePath),
    path.resolve(process.cwd(), '../frontend/public/images', relativeImagePath),
    path.resolve(process.cwd(), 'code/frontend/public/images', relativeImagePath),
    path.resolve(__dirname, '../../../../../../frontend/public/images', relativeImagePath),
    path.resolve('E:/Projects/CEYOON/tour-guide/code/frontend/public/images', relativeImagePath),
  ];

  let localFilePath = possiblePaths.find((p) => fs.existsSync(p));

  if (!localFilePath) {
    console.warn(`⚠️ Local image not found: ${relativeImagePath}. Using default CDN asset.`);
    return `https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=1200&q=80`;
  }

  try {
    const baseFolder = process.env.CLOUDINARY_FOLDER || 'wayfarer';
    const result = await cloudinary.uploader.upload(localFilePath, {
      folder: `${baseFolder}/${folder}`,
      resource_type: 'image',
      transformation: [{ quality: 'auto:good' }, { fetch_format: 'auto' }],
    });

    cacheMap.set(cacheKey, result.secure_url);
    return result.secure_url;
  } catch (error) {
    console.error(`❌ Cloudinary upload failed for ${relativeImagePath}:`, error);
    throw error;
  }
}
