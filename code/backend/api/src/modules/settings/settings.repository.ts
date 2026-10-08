import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';

@Injectable()
export class SettingsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByKey(key: string) {
    return this.prisma.systemSetting.findUnique({
      where: { key },
    });
  }

  async findByGroup(group: string) {
    return this.prisma.systemSetting.findMany({
      where: { group },
    });
  }

  async findAll() {
    return this.prisma.systemSetting.findMany({
      orderBy: { group: 'asc' },
    });
  }

  async upsert(group: string, key: string, value: any, updatedBy?: number) {
    return this.prisma.systemSetting.upsert({
      where: { key },
      create: { group, key, value, updatedBy },
      update: { value, updatedBy },
    });
  }
}
