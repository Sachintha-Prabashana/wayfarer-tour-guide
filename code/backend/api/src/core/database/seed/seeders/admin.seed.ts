import * as bcrypt from 'bcrypt';
import type { PrismaClient } from '../../prisma/generated/client.js';
import { adminData } from '../data/admin.data';

export async function seedAdmins(prisma: PrismaClient): Promise<void> {
  console.log('🌱 Seeding Admins...');

  for (const admin of adminData) {
    const hashedPassword = await bcrypt.hash(admin.password, 10);

    const result = await prisma.user.upsert({
      where: { email: admin.email },
      update: {
        role: admin.role,
        name: admin.name,
        isActive: admin.isActive,
      },
      create: {
        email: admin.email,
        name: admin.name,
        password: hashedPassword,
        role: admin.role,
        phone: admin.phone,
        isEmailVerified: admin.isEmailVerified,
        isActive: admin.isActive,
      },
    });

    console.log(`  ✓ Admin configured: ${result.email} (ID: ${result.id})`);
  }
}
