import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../core/database/prisma.service.js';
import { GuideProfile, Prisma } from '../../core/database/prisma/generated/client.js';
import { Role } from '../../common/enums/index.js';

export interface CreateGuideData {
  name: string;
  phone: string;
  email?: string;
  password?: string;
  avatar?: string;
  bio?: string;
  sltdaLicenseNo?: string;
  guideType?: string;
  languages?: string[];
  experienceYears?: number;
  rating?: number;
  specialties?: string[];
  dailyRateUSD?: number;
  isActive?: boolean;
}

export interface UpdateGuideData {
  name?: string;
  phone?: string;
  email?: string;
  avatar?: string;
  bio?: string;
  sltdaLicenseNo?: string;
  guideType?: string;
  languages?: string[];
  experienceYears?: number;
  rating?: number;
  specialties?: string[];
  dailyRateUSD?: number;
  isActive?: boolean;
}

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

    const where: Prisma.GuideProfileWhereInput = {};

    if (typeof isActive === 'boolean') {
      where.user = { isActive };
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
        { user: { name: { contains: term, mode: 'insensitive' } } },
        { user: { phone: { contains: term, mode: 'insensitive' } } },
        { user: { email: { contains: term, mode: 'insensitive' } } },
        { sltdaLicenseNo: { contains: term, mode: 'insensitive' } },
      ];
    }

    const [items, total] = await Promise.all([
      this.prisma.guideProfile.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          user: true,
          _count: {
            select: { bookings: true },
          },
        },
      }),
      this.prisma.guideProfile.count({ where }),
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

    const where: Prisma.GuideProfileWhereInput = {
      user: { isActive: true },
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

    return this.prisma.guideProfile.findMany({
      where,
      orderBy: { rating: 'desc' },
      include: {
        user: true,
        _count: {
          select: { bookings: true },
        },
      },
    });
  }

  async findById(id: number): Promise<any | null> {
    return this.prisma.guideProfile.findUnique({
      where: { id },
      include: {
        user: true,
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

  async findByUserId(userId: number): Promise<any | null> {
    return this.prisma.guideProfile.findUnique({
      where: { userId },
      include: { user: true },
    });
  }

  async findByPhone(phone: string): Promise<any | null> {
    const user = await this.prisma.user.findFirst({
      where: { phone },
      include: { guideProfile: true },
    });
    return user;
  }

  async findByEmail(email: string): Promise<any | null> {
    const user = await this.prisma.user.findUnique({
      where: { email },
      include: { guideProfile: true },
    });
    return user;
  }

  async create(data: CreateGuideData): Promise<any> {
    const rawPassword = data.password || 'Guide@123456';
    const hashedPassword = await bcrypt.hash(rawPassword, 10);
    const email = data.email?.trim() || `guide_${data.phone.replace(/[^0-9]/g, '')}@wayfarer.lk`;

    return this.prisma.$transaction(async (tx) => {
      // 1. Create Login User with role = Role.GUIDE
      const user = await tx.user.create({
        data: {
          name: data.name,
          email,
          phone: data.phone,
          password: hashedPassword,
          role: Role.GUIDE,
          avatar: data.avatar,
          bio: data.bio,
          isActive: data.isActive ?? true,
          isEmailVerified: true,
        },
      });

      // 2. Create 1:1 GuideProfile
      return tx.guideProfile.create({
        data: {
          userId: user.id,
          sltdaLicenseNo: data.sltdaLicenseNo,
          guideType: data.guideType || 'NATIONAL_GUIDE',
          languages: data.languages || ['English'],
          experienceYears: data.experienceYears ?? 1,
          rating: data.rating ?? 5.0,
          specialties: data.specialties || [],
          dailyRateUSD: data.dailyRateUSD,
        },
        include: {
          user: true,
          _count: { select: { bookings: true } },
        },
      });
    });
  }

  async update(id: number, data: UpdateGuideData): Promise<any> {
    const guide = await this.prisma.guideProfile.findUnique({
      where: { id },
      include: { user: true },
    });
    if (!guide) return null;

    return this.prisma.$transaction(async (tx) => {
      const userUpdateData: any = {};
      if (data.name !== undefined) userUpdateData.name = data.name;
      if (data.phone !== undefined) userUpdateData.phone = data.phone;
      if (data.email !== undefined) userUpdateData.email = data.email;
      if (data.avatar !== undefined) userUpdateData.avatar = data.avatar;
      if (data.bio !== undefined) userUpdateData.bio = data.bio;
      if (data.isActive !== undefined) userUpdateData.isActive = data.isActive;

      if (Object.keys(userUpdateData).length > 0) {
        await tx.user.update({
          where: { id: guide.userId },
          data: userUpdateData,
        });
      }

      const profileUpdateData: any = {};
      if (data.sltdaLicenseNo !== undefined) profileUpdateData.sltdaLicenseNo = data.sltdaLicenseNo;
      if (data.guideType !== undefined) profileUpdateData.guideType = data.guideType;
      if (data.languages !== undefined) profileUpdateData.languages = data.languages;
      if (data.experienceYears !== undefined) profileUpdateData.experienceYears = data.experienceYears;
      if (data.rating !== undefined) profileUpdateData.rating = data.rating;
      if (data.specialties !== undefined) profileUpdateData.specialties = data.specialties;
      if (data.dailyRateUSD !== undefined) profileUpdateData.dailyRateUSD = data.dailyRateUSD;

      return tx.guideProfile.update({
        where: { id },
        data: profileUpdateData,
        include: {
          user: true,
          _count: { select: { bookings: true } },
        },
      });
    });
  }

  async delete(id: number): Promise<any> {
    const guide = await this.prisma.guideProfile.findUnique({
      where: { id },
      include: { user: true },
    });
    if (!guide) return null;

    return this.prisma.$transaction(async (tx) => {
      await tx.guideProfile.delete({ where: { id } });
      await tx.user.delete({ where: { id: guide.userId } });
      return guide;
    });
  }

  async findAssignedBookings(guideId: number, statusFilter?: string): Promise<any[]> {
    const where: Prisma.BookingWhereInput = {
      assignedGuideId: guideId,
    };

    if (statusFilter && statusFilter !== 'ALL') {
      if (statusFilter === 'UPCOMING') {
        where.status = { in: ['CONFIRMED', 'ASSIGNED', 'NEW'] };
        where.startDate = { gte: new Date() };
      } else if (statusFilter === 'ACTIVE') {
        where.status = 'IN_PROGRESS';
      } else if (statusFilter === 'COMPLETED') {
        where.status = 'COMPLETED';
      } else {
        where.status = statusFilter;
      }
    }

    return this.prisma.booking.findMany({
      where,
      orderBy: { startDate: 'desc' },
      include: {
        tour: {
          select: {
            id: true,
            title: true,
            slug: true,
            durationDays: true,
            durationNights: true,
            imageUrl: true,
            itinerary: true,
          },
        },
        vehicleType: {
          select: {
            id: true,
            name: true,
            capacity: true,
          },
        },
        assignedVehicle: {
          select: {
            id: true,
            modelName: true,
            licensePlate: true,
            capacity: true,
          },
        },
        assignedDriver: {
          select: {
            id: true,
            name: true,
            phone: true,
            licenseNumber: true,
          },
        },
      },
    });
  }

  async findAssignedBookingDetail(guideId: number, bookingId: number): Promise<any | null> {
    return this.prisma.booking.findFirst({
      where: {
        id: bookingId,
        assignedGuideId: guideId,
      },
      include: {
        tour: true,
        vehicleType: true,
        assignedVehicle: true,
        assignedDriver: true,
        review: true,
      },
    });
  }

  async updateTripStatusAndNotes(
    guideId: number,
    bookingId: number,
    data: { status?: string; specialNotes?: string },
  ): Promise<any | null> {
    const booking = await this.prisma.booking.findFirst({
      where: {
        id: bookingId,
        assignedGuideId: guideId,
      },
    });

    if (!booking) return null;

    const updateData: Prisma.BookingUpdateInput = {};
    if (data.status) {
      updateData.status = data.status;
    }
    if (data.specialNotes !== undefined) {
      updateData.specialNotes = data.specialNotes;
    }

    return this.prisma.booking.update({
      where: { id: bookingId },
      data: updateData,
      include: {
        tour: true,
        vehicleType: true,
        assignedVehicle: true,
        assignedDriver: true,
      },
    });
  }

  async getGuideTripStats(guideId: number): Promise<{ totalTrips: number; activeTrips: number; completedTrips: number }> {
    const [totalTrips, activeTrips, completedTrips] = await Promise.all([
      this.prisma.booking.count({ where: { assignedGuideId: guideId } }),
      this.prisma.booking.count({
        where: {
          assignedGuideId: guideId,
          status: { in: ['IN_PROGRESS', 'CONFIRMED', 'ASSIGNED'] },
        },
      }),
      this.prisma.booking.count({
        where: {
          assignedGuideId: guideId,
          status: 'COMPLETED',
        },
      }),
    ]);

    return { totalTrips, activeTrips, completedTrips };
  }

  async findPublicGuides(params: {
    search?: string;
    language?: string;
    specialty?: string;
    limit: number;
    page: number;
  }): Promise<{ items: any[]; total: number }> {
    const { search, language, specialty, limit, page } = params;
    const skip = (page - 1) * limit;

    const where: Prisma.GuideProfileWhereInput = {
      user: { isActive: true },
    };

    if (language) {
      where.languages = { has: language };
    }

    if (specialty) {
      where.specialties = { has: specialty };
    }

    if (search?.trim()) {
      const term = search.trim();
      where.OR = [
        { user: { name: { contains: term, mode: 'insensitive' } } },
        { sltdaLicenseNo: { contains: term, mode: 'insensitive' } },
        { user: { bio: { contains: term, mode: 'insensitive' } } },
      ];
    }

    const [items, total] = await Promise.all([
      this.prisma.guideProfile.findMany({
        where,
        skip,
        take: limit,
        orderBy: [{ rating: 'desc' }, { experienceYears: 'desc' }],
        include: {
          user: {
            select: {
              name: true,
              avatar: true,
              bio: true,
            },
          },
          _count: {
            select: { bookings: true },
          },
        },
      }),
      this.prisma.guideProfile.count({ where }),
    ]);

    return { items, total };
  }
}
