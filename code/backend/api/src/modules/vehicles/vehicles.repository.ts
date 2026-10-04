import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { Vehicle, Prisma } from '../../core/database/prisma/generated/client';
import { VehicleSource } from '../../common/enums/index.js';

export interface CreateVehicleData {
  vehicleTypeId: number;
  partnerId?: number | null;
  source: VehicleSource;
  modelName: string;
  licensePlate: string;
  capacity: number;
  images?: string[];
  isActive?: boolean;
}

export interface UpdateVehicleData {
  vehicleTypeId?: number;
  partnerId?: number | null;
  source?: VehicleSource;
  modelName?: string;
  licensePlate?: string;
  capacity?: number;
  images?: string[];
  isActive?: boolean;
}

export interface FindVehiclesFilter {
  page: number;
  limit: number;
  search?: string;
  source?: VehicleSource;
  vehicleTypeId?: number;
  partnerId?: number;
  isActive?: boolean;
}

export interface FindAvailableVehiclesFilter {
  start: Date;
  end: Date;
  vehicleTypeId?: number;
  source?: VehicleSource;
}

@Injectable()
export class VehiclesRepository {
  constructor(private readonly prisma: PrismaService) {}

  private get vehicleInclude() {
    return {
      vehicleType: {
        select: {
          id: true,
          name: true,
          capacity: true,
        },
      },
      partner: {
        select: {
          id: true,
          name: true,
          phone: true,
        },
      },
      _count: {
        select: {
          bookings: true,
          requests: true,
        },
      },
    };
  }

  async findById(id: number) {
    return this.prisma.vehicle.findUnique({
      where: { id },
      include: this.vehicleInclude,
    });
  }

  async findByLicensePlate(licensePlate: string): Promise<Vehicle | null> {
    return this.prisma.vehicle.findFirst({
      where: {
        licensePlate: {
          equals: licensePlate.trim(),
          mode: 'insensitive',
        },
      },
    });
  }

  async findManyWithPagination(filter: FindVehiclesFilter) {
    const { page, limit, search, source, vehicleTypeId, partnerId, isActive } = filter;
    const skip = (page - 1) * limit;

    const where: Prisma.VehicleWhereInput = {
      ...(isActive !== undefined && { isActive }),
      ...(source && { source }),
      ...(vehicleTypeId && { vehicleTypeId }),
      ...(partnerId && { partnerId }),
      ...(search && {
        OR: [
          { modelName: { contains: search, mode: 'insensitive' } },
          { licensePlate: { contains: search, mode: 'insensitive' } },
        ],
      }),
    };

    const [items, total] = await Promise.all([
      this.prisma.vehicle.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: this.vehicleInclude,
      }),
      this.prisma.vehicle.count({ where }),
    ]);

    return { items, total };
  }

  async findAvailable(filter: FindAvailableVehiclesFilter) {
    const { start, end, vehicleTypeId, source } = filter;

    const where: Prisma.VehicleWhereInput = {
      isActive: true,
      ...(vehicleTypeId && { vehicleTypeId }),
      ...(source && { source }),
      bookings: {
        none: {
          status: { notIn: ['CANCELLED', 'COMPLETED'] },
          startDate: { lte: end },
          OR: [{ endDate: { gte: start } }, { endDate: null, startDate: { gte: start } }],
        },
      },
    };

    return this.prisma.vehicle.findMany({
      where,
      include: this.vehicleInclude,
      orderBy: { modelName: 'asc' },
    });
  }

  async create(data: CreateVehicleData) {
    return this.prisma.vehicle.create({
      data: {
        vehicleTypeId: data.vehicleTypeId,
        partnerId: data.partnerId,
        source: data.source,
        modelName: data.modelName,
        licensePlate: data.licensePlate.trim().toUpperCase(),
        capacity: data.capacity,
        images: data.images || [],
        isActive: data.isActive ?? true,
      },
      include: this.vehicleInclude,
    });
  }

  async update(id: number, data: UpdateVehicleData) {
    return this.prisma.vehicle.update({
      where: { id },
      data: {
        ...(data.vehicleTypeId && { vehicleTypeId: data.vehicleTypeId }),
        ...(data.partnerId !== undefined && { partnerId: data.partnerId }),
        ...(data.source && { source: data.source }),
        ...(data.modelName && { modelName: data.modelName }),
        ...(data.licensePlate && { licensePlate: data.licensePlate.trim().toUpperCase() }),
        ...(data.capacity !== undefined && { capacity: data.capacity }),
        ...(data.images !== undefined && { images: data.images }),
        ...(data.isActive !== undefined && { isActive: data.isActive }),
      },
      include: this.vehicleInclude,
    });
  }

  async delete(id: number) {
    return this.prisma.vehicle.delete({
      where: { id },
    });
  }
}
