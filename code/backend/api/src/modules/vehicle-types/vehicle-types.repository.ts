import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { VehicleType, Prisma } from '../../core/database/prisma/generated/client';

export interface CreateVehicleTypeData {
  name: string;
  capacity: number;
  luggageCap?: number;
  imageUrl?: string;
  isActive?: boolean;
}

export interface UpdateVehicleTypeData {
  name?: string;
  capacity?: number;
  luggageCap?: number;
  imageUrl?: string;
  isActive?: boolean;
}

export type VehicleTypeWithCounts = VehicleType & {
  _count: {
    vehicles: number;
    bookings: number;
  };
};

@Injectable()
export class VehicleTypesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByName(name: string): Promise<VehicleType | null> {
    return this.prisma.vehicleType.findFirst({
      where: {
        name: {
          equals: name.trim(),
          mode: 'insensitive',
        },
      },
    });
  }

  async findById(id: number): Promise<VehicleType | null> {
    return this.prisma.vehicleType.findUnique({
      where: { id },
    });
  }

  async findByIdWithCounts(id: number): Promise<VehicleTypeWithCounts | null> {
    return this.prisma.vehicleType.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            vehicles: true,
            bookings: true,
          },
        },
      },
    });
  }

  async findActivePublic(): Promise<VehicleType[]> {
    return this.prisma.vehicleType.findMany({
      where: { isActive: true },
      orderBy: { capacity: 'asc' },
    });
  }

  async findAllForAdmin(filter: {
    search?: string;
    isActive?: boolean;
  }): Promise<VehicleTypeWithCounts[]> {
    const where: Prisma.VehicleTypeWhereInput = {
      ...(filter.isActive !== undefined && { isActive: filter.isActive }),
      ...(filter.search && {
        name: { contains: filter.search.trim(), mode: 'insensitive' },
      }),
    };

    return this.prisma.vehicleType.findMany({
      where,
      include: {
        _count: {
          select: {
            vehicles: true,
            bookings: true,
          },
        },
      },
      orderBy: { capacity: 'asc' },
    });
  }

  async create(data: CreateVehicleTypeData): Promise<VehicleType> {
    return this.prisma.vehicleType.create({
      data: {
        name: data.name.trim(),
        capacity: data.capacity,
        luggageCap: data.luggageCap ?? 2,
        imageUrl: data.imageUrl,
        isActive: data.isActive ?? true,
      },
    });
  }

  async update(id: number, data: UpdateVehicleTypeData): Promise<VehicleType> {
    return this.prisma.vehicleType.update({
      where: { id },
      data: {
        ...(data.name && { name: data.name.trim() }),
        ...(data.capacity !== undefined && { capacity: data.capacity }),
        ...(data.luggageCap !== undefined && { luggageCap: data.luggageCap }),
        ...(data.imageUrl !== undefined && { imageUrl: data.imageUrl }),
        ...(data.isActive !== undefined && { isActive: data.isActive }),
      },
    });
  }

  async delete(id: number): Promise<VehicleType> {
    return this.prisma.vehicleType.delete({
      where: { id },
    });
  }
}
