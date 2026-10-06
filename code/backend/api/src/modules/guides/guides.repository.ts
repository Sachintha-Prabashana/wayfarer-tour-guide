import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { Guide, Prisma } from '../../core/database/prisma/generated/client.js';

@Injectable()
export class GuidesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findManyWithPagination(params: {
    page: number;
    limit: number;
    search?: string;
    guideType?: string;
    language?: string;
    isActive?: boolean;
  }): Promise<{ items: any[]; total: number }> {
    const { page, limit, search, guideType, language, isActive } = params;
    const skip = (page - 1) * limit;

    const where: Prisma.GuideWhereInput = {};

    if (typeof isActive === 'boolean') {
      where.isActive = isActive;
    }

    if (guideType) {
      where.guideType = guideType;
    }

    if (language) {
      where.languages = { has: language };
    }

    if (search?.trim()) {
      const term = search.trim();
      where.OR = [
        { name: { contains: term, mode: 'insensitive' } },
        { phone: { contains: term, mode: 'insensitive' } },
        { email: { contains: term, mode: 'insensitive' } },
        { sltdaLicenseNo: { contains: term, mode: 'insensitive' } },
      ];
    }

    const [items, total] = await Promise.all([
      this.prisma.guide.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          _count: {
            select: { bookings: true },
          },
        },
      }),
      this.prisma.guide.count({ where }),
    ]);

    return { items, total };
  }

  async findAvailable(params: {
    startDate: Date;
    endDate: Date;
    guideType?: string;
    language?: string;
  }): Promise<any[]> {
    const { startDate, endDate, guideType, language } = params;

    const where: Prisma.GuideWhereInput = {
      isActive: true,
      bookings: {
        none: {
          status: { in: ['CONFIRMED', 'IN_PROGRESS'] },
          OR: [
            {
              startDate: { lte: endDate },
              endDate: { gte: startDate },
            },
            {
              startDate: { gte: startDate, lte: endDate },
            },
          ],
        },
      },
    };

    if (guideType) {
      where.guideType = guideType;
    }

    if (language) {
      where.languages = { has: language };
    }

    return this.prisma.guide.findMany({
      where,
      orderBy: { rating: 'desc' },
      include: {
        _count: {
          select: { bookings: true },
        },
      },
    });
  }

  async findById(id: number): Promise<any | null> {
    return this.prisma.guide.findUnique({
      where: { id },
      include: {
        bookings: {
          take: 10,
          orderBy: { startDate: 'desc' },
          select: {
            id: true,
            bookingReference: true,
            customerName: true,
            startDate: true,
            endDate: true,
            status: true,
          },
        },
        _count: {
          select: { bookings: true },
        },
      },
    });
  }

  async findByPhone(phone: string): Promise<Guide | null> {
    return this.prisma.guide.findUnique({ where: { phone } });
  }

  async findByEmail(email: string): Promise<Guide | null> {
    return this.prisma.guide.findUnique({ where: { email } });
  }

  async create(data: any): Promise<Guide> {
    return this.prisma.guide.create({ data });
  }

  async update(id: number, data: any): Promise<Guide> {
    return this.prisma.guide.update({
      where: { id },
      data,
    });
  }

  async delete(id: number): Promise<Guide> {
    return this.prisma.guide.delete({ where: { id } });
  }
}
