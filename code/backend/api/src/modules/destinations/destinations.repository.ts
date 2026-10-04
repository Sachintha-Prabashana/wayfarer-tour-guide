import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { Destination, Prisma } from '../../core/database/prisma/generated/client';

export interface CreateDestinationData {
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  region?: string;
  isFeatured?: boolean;
}

export interface UpdateDestinationData {
  name?: string;
  slug?: string;
  description?: string;
  imageUrl?: string;
  region?: string;
  isFeatured?: boolean;
}

export interface FindDestinationsFilter {
  page: number;
  limit: number;
  search?: string;
  region?: string;
  isFeatured?: boolean;
}

@Injectable()
export class DestinationsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: number): Promise<Destination | null> {
    return this.prisma.destination.findUnique({
      where: { id },
    });
  }

  async findBySlug(slug: string): Promise<(Destination & { tours: any[] }) | null> {
    return this.prisma.destination.findUnique({
      where: { slug },
      include: {
        tours: {
          select: {
            id: true,
            title: true,
            slug: true,
            durationDays: true,
            durationNights: true,
            basePrice: true,
            status: true,
            imageUrl: true,
          },
          where: {
            status: 'PUBLISHED',
          },
        },
      },
    });
  }

  async findByName(name: string): Promise<Destination | null> {
    return this.prisma.destination.findUnique({
      where: { name },
    });
  }

  async create(data: CreateDestinationData): Promise<Destination> {
    return this.prisma.destination.create({
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description,
        imageUrl: data.imageUrl,
        region: data.region,
        isFeatured: data.isFeatured ?? false,
      },
    });
  }

  async update(id: number, data: UpdateDestinationData): Promise<Destination> {
    return this.prisma.destination.update({
      where: { id },
      data,
    });
  }

  async delete(id: number): Promise<Destination> {
    return this.prisma.destination.delete({
      where: { id },
    });
  }

  async countToursByDestinationId(destinationId: number): Promise<number> {
    return this.prisma.tour.count({
      where: { destinationId },
    });
  }

  async findFeatured(limit: number = 6): Promise<Destination[]> {
    return this.prisma.destination.findMany({
      where: { isFeatured: true },
      take: limit,
      orderBy: { updatedAt: 'desc' },
    });
  }

  async findManyWithPagination(
    filter: FindDestinationsFilter,
  ): Promise<{ items: (Destination & { _count: { tours: number } })[]; total: number }> {
    const { page, limit, search, region, isFeatured } = filter;
    const skip = (page - 1) * limit;

    const where: Prisma.DestinationWhereInput = {
      ...(typeof isFeatured === 'boolean' && { isFeatured }),
      ...(region && { region: { equals: region, mode: 'insensitive' } }),
      ...(search && {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { region: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } },
        ],
      }),
    };

    const [items, total] = await Promise.all([
      this.prisma.destination.findMany({
        where,
        skip,
        take: limit,
        include: {
          _count: {
            select: { tours: true },
          },
        },
        orderBy: [{ isFeatured: 'desc' }, { name: 'asc' }],
      }),
      this.prisma.destination.count({ where }),
    ]);

    return { items, total };
  }
}
