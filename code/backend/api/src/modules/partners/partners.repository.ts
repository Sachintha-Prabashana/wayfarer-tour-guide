import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { Partner, Prisma } from '../../core/database/prisma/generated/client';

export interface CreatePartnerData {
  name: string;
  phone: string;
  email?: string;
  companyName?: string;
  address?: string;
  isActive?: boolean;
}

export interface UpdatePartnerData {
  name?: string;
  phone?: string;
  email?: string;
  companyName?: string;
  address?: string;
  isActive?: boolean;
}

export interface FindPartnersFilter {
  page: number;
  limit: number;
  search?: string;
  isActive?: boolean;
}

@Injectable()
export class PartnersRepository {
  constructor(private readonly prisma: PrismaService) {}

  private get partnerInclude() {
    return {
      vehicles: {
        select: {
          id: true,
          modelName: true,
          licensePlate: true,
          capacity: true,
          isActive: true,
        },
        orderBy: { modelName: 'asc' as Prisma.SortOrder },
      },
      _count: {
        select: { vehicles: true },
      },
    };
  }

  async findById(id: number) {
    return this.prisma.partner.findUnique({
      where: { id },
      include: this.partnerInclude,
    });
  }

  async findByPhone(phone: string): Promise<Partner | null> {
    return this.prisma.partner.findFirst({
      where: { phone },
    });
  }

  async findByEmail(email: string): Promise<Partner | null> {
    return this.prisma.partner.findFirst({
      where: { email: { equals: email, mode: 'insensitive' } },
    });
  }

  async findManyWithPagination(filter: FindPartnersFilter) {
    const { page, limit, search, isActive } = filter;
    const skip = (page - 1) * limit;

    const where: Prisma.PartnerWhereInput = {
      ...(isActive !== undefined && { isActive }),
      ...(search && {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { phone: { contains: search, mode: 'insensitive' } },
          { email: { contains: search, mode: 'insensitive' } },
          { companyName: { contains: search, mode: 'insensitive' } },
        ],
      }),
    };

    const [items, total] = await Promise.all([
      this.prisma.partner.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: this.partnerInclude,
      }),
      this.prisma.partner.count({ where }),
    ]);

    return { items, total };
  }

  async create(data: CreatePartnerData) {
    return this.prisma.partner.create({
      data: {
        name: data.name,
        phone: data.phone,
        email: data.email,
        companyName: data.companyName,
        address: data.address,
        isActive: data.isActive ?? true,
      },
      include: this.partnerInclude,
    });
  }

  async update(id: number, data: UpdatePartnerData) {
    return this.prisma.partner.update({
      where: { id },
      data,
      include: this.partnerInclude,
    });
  }

  async delete(id: number) {
    return this.prisma.partner.delete({
      where: { id },
    });
  }
}
