import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { Driver, Prisma } from '../../core/database/prisma/generated/client';

export interface CreateDriverData {
  name: string;
  phone: string;
  licenseNumber?: string;
  isActive?: boolean;
}

export interface UpdateDriverData {
  name?: string;
  phone?: string;
  licenseNumber?: string;
  isActive?: boolean;
}

export interface FindDriversFilter {
  page: number;
  limit: number;
  search?: string;
  isActive?: boolean;
}

@Injectable()
export class DriversRepository {
  constructor(private readonly prisma: PrismaService) {}

  private get driverInclude() {
    return {
      bookings: {
        select: {
          id: true,
          bookingReference: true,
          startDate: true,
          endDate: true,
          status: true,
        },
        orderBy: { startDate: 'desc' as Prisma.SortOrder },
        take: 5,
      },
      _count: {
        select: { bookings: true },
      },
    };
  }

  async findById(id: number) {
    return this.prisma.driver.findUnique({
      where: { id },
      include: this.driverInclude,
    });
  }

  async findByPhone(phone: string): Promise<Driver | null> {
    return this.prisma.driver.findFirst({
      where: { phone },
    });
  }

  async findManyWithPagination(filter: FindDriversFilter) {
    const { page, limit, search, isActive } = filter;
    const skip = (page - 1) * limit;

    const where: Prisma.DriverWhereInput = {
      ...(isActive !== undefined && { isActive }),
      ...(search && {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { phone: { contains: search, mode: 'insensitive' } },
          { licenseNumber: { contains: search, mode: 'insensitive' } },
        ],
      }),
    };

    const [items, total] = await Promise.all([
      this.prisma.driver.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: this.driverInclude,
      }),
      this.prisma.driver.count({ where }),
    ]);

    return { items, total };
  }

  async findAvailable(start: Date, end: Date) {
    return this.prisma.driver.findMany({
      where: {
        isActive: true,
        bookings: {
          none: {
            status: { notIn: ['CANCELLED', 'COMPLETED'] },
            startDate: { lte: end },
            OR: [{ endDate: { gte: start } }, { endDate: null, startDate: { gte: start } }],
          },
        },
      },
      include: this.driverInclude,
      orderBy: { name: 'asc' },
    });
  }

  async create(data: CreateDriverData) {
    return this.prisma.driver.create({
      data: {
        name: data.name,
        phone: data.phone,
        licenseNumber: data.licenseNumber,
        isActive: data.isActive ?? true,
      },
      include: this.driverInclude,
    });
  }

  async update(id: number, data: UpdateDriverData) {
    return this.prisma.driver.update({
      where: { id },
      data,
      include: this.driverInclude,
    });
  }

  async delete(id: number) {
    return this.prisma.driver.delete({
      where: { id },
    });
  }
}
