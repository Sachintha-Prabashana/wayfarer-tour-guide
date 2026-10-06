import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { Tour, Prisma } from '../../core/database/prisma/generated/client';

export interface CreateTourData {
  title: string;
  slug: string;
  tourType?: string;
  description?: string;
  durationDays: number;
  durationNights?: number;
  basePrice?: number;
  status?: string;
  isFeatured?: boolean;
  itinerary?: any;
  inclusions?: string[];
  exclusions?: string[];
  imageUrl?: string;
  images?: string[];
  destinationId?: number;
  destinationIds?: number[];
}

export interface UpdateTourData {
  title?: string;
  slug?: string;
  tourType?: string;
  description?: string;
  durationDays?: number;
  durationNights?: number;
  basePrice?: number;
  status?: string;
  isFeatured?: boolean;
  itinerary?: any;
  inclusions?: string[];
  exclusions?: string[];
  imageUrl?: string;
  images?: string[];
  destinationId?: number;
  destinationIds?: number[];
}

export interface FindToursFilter {
  page: number;
  limit: number;
  search?: string;
  tourType?: string;
  status?: string;
  durationDays?: number;
  destinationId?: number;
  isFeatured?: boolean;
}

@Injectable()
export class ToursRepository {
  constructor(private readonly prisma: PrismaService) {}

  private get tourInclude() {
    return {
      destination: {
        select: { id: true, name: true, slug: true, region: true },
      },
      destinations: {
        select: { id: true, name: true, slug: true, region: true },
      },
      _count: {
        select: { bookings: true },
      },
    };
  }

  async findBySlug(slug: string) {
    return this.prisma.tour.findUnique({
      where: { slug },
      include: this.tourInclude,
    });
  }

  async findById(id: number) {
    return this.prisma.tour.findUnique({
      where: { id },
      include: this.tourInclude,
    });
  }

  async findBySlugOrId(identifier: string) {
    const isNumeric = /^\d+$/.test(identifier);
    if (isNumeric) {
      return this.prisma.tour.findUnique({
        where: { id: parseInt(identifier, 10) },
        include: this.tourInclude,
      });
    }
    return this.prisma.tour.findUnique({
      where: { slug: identifier },
      include: this.tourInclude,
    });
  }

  async findManyWithPagination(filter: FindToursFilter) {
    const { page, limit, search, tourType, status, durationDays, destinationId, isFeatured } =
      filter;
    const skip = (page - 1) * limit;

    const where: Prisma.TourWhereInput = {
      ...(status && { status }),
      ...(tourType && { tourType }),
      ...(durationDays !== undefined && { durationDays }),
      ...(isFeatured !== undefined && { isFeatured }),
      ...(destinationId && {
        OR: [{ destinationId }, { destinations: { some: { id: destinationId } } }],
      }),
      ...(search && {
        OR: [
          { title: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } },
        ],
      }),
    };

    const [items, total] = await Promise.all([
      this.prisma.tour.findMany({
        where,
        skip,
        take: limit,
        orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
        include: this.tourInclude,
      }),
      this.prisma.tour.count({ where }),
    ]);

    return { items, total };
  }

  async findFeatured(limit: number = 6) {
    return this.prisma.tour.findMany({
      where: { status: 'PUBLISHED', isFeatured: true },
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: this.tourInclude,
    });
  }

  async create(data: CreateTourData) {
    const { destinationIds, ...rest } = data;
    return this.prisma.tour.create({
      data: {
        ...rest,
        durationNights: rest.durationNights ?? Math.max(0, rest.durationDays - 1),
        ...(destinationIds &&
          destinationIds.length > 0 && {
            destinations: {
              connect: destinationIds.map((id) => ({ id })),
            },
          }),
      },
      include: this.tourInclude,
    });
  }

  async update(id: number, data: UpdateTourData) {
    const { destinationIds, ...rest } = data;
    return this.prisma.tour.update({
      where: { id },
      data: {
        ...rest,
        ...(destinationIds !== undefined && {
          destinations: {
            set: destinationIds.map((id) => ({ id })),
          },
        }),
      },
      include: this.tourInclude,
    });
  }

  async delete(id: number) {
    return this.prisma.tour.delete({
      where: { id },
    });
  }
}
