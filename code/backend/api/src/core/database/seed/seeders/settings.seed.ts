import type { PrismaClient } from '../../prisma/generated/client.js';
import { defaultSystemSettings } from '../data/settings.data.js';

export async function seedSettings(prisma: PrismaClient): Promise<void> {
  console.log('⚙️  Seeding System Settings...');

  for (const setting of defaultSystemSettings) {
    const result = await prisma.systemSetting.upsert({
      where: { key: setting.key },
      update: {
        value: setting.value,
        description: setting.description,
        group: setting.group,
      },
      create: {
        group: setting.group,
        key: setting.key,
        value: setting.value,
        description: setting.description,
      },
    });

    console.log(`  ✓ Setting configured: [${result.group}] ${result.key}`);
  }
}
