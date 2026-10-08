import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { Booking, Prisma } from '../../core/database/prisma/generated/client';
import { BookingStatus, BookingType } from '../../common/enums/index.js';

export interface CreateBookingData {
  bookingReference: string;
  bookingType: BookingType;
  tourId?: number | null;
  vehicleTypeId?: number | null;
  userId?: number | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  startDate: Date;
  endDate?: Date | null;
  adultsCount?: number;
  childrenCount?: number;
  pickupLocation?: string | null;
  dropoffLocation?: string | null;
  destinations?: string[];
  specialNotes?: string | null;
  status?: BookingStatus;
  quotedAmount?: number | null;
  quoteNotes?: string | null;
}

export interface UpdateBookingData {
  assignedVehicleId?: number | null;
  assignedDriverId?: number | null;
  assignedGuideId?: number | null;
  status?: BookingStatus;
  quotedAmount?: number | null;
  quoteNotes?: string | null;
  specialNotes?: string | null;
  startDate?: Date;
  endDate?: Date | null;
}

export interface FindBookingsFilter {
  page: number;
  limit: number;
  search?: string;
  status?: BookingStatus;
  bookingType?: BookingType;
  tourId?: number;
  userId?: number;
  startDate?: Date;
  endDate?: Date;
}

@Injectable()
export class BookingsRepository {
  constructor(private readonly prisma: PrismaService) {}

  private get bookingInclude() {
    return {
      tour: {
        select: {
          id: true,
          title: true,
          slug: true,
          durationDays: true,
          imageUrl: true,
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
          source: true,
        },
      },
      assignedDriver: {
        select: {
          id: true,
          name: true,
          phone: true,
        },
      },
      assignedGuide: {
        select: {
          id: true,
          sltdaLicenseNo: true,
          guideType: true,
          languages: true,
          rating: true,
          user: {
            select: {
              id: true,
              name: true,
              phone: true,
              email: true,
              avatar: true,
            },
          },
        },
      },
      review: {
        select: {
          id: true,
          rating: true,
          comment: true,
          status: true,
          reviewToken: true,
          createdAt: true,
        },
      },
    };
  }

  async findById(id: number) {
    return this.prisma.booking.findUnique({
      where: { id },
      include: this.bookingInclude,
    });
  }

  async findByReference(reference: string) {
    return this.prisma.booking.findUnique({
      where: { bookingReference: reference.trim().toUpperCase() },
      include: this.bookingInclude,
    });
  }

  async findByReferenceAndEmail(reference: string, email: string) {
    return this.prisma.booking.findFirst({
      where: {
        bookingReference: { equals: reference.trim(), mode: 'insensitive' },
        customerEmail: { equals: email.trim(), mode: 'insensitive' },
      },
      include: this.bookingInclude,
    });
  }

  async findUserBookings(userId: number) {
    return this.prisma.booking.findMany({
      where: { userId },
      include: this.bookingInclude,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findManyWithPagination(filter: FindBookingsFilter) {
    const { page, limit, search, status, bookingType, tourId, userId, startDate, endDate } = filter;
    const skip = (page - 1) * limit;

    const where: Prisma.BookingWhereInput = {
      ...(userId && { userId }),
      ...(status && { status }),
      ...(bookingType && { bookingType }),
      ...(tourId && { tourId }),
      ...(search && {
        OR: [
          { bookingReference: { contains: search, mode: 'insensitive' } },
          { customerName: { contains: search, mode: 'insensitive' } },
          { customerEmail: { contains: search, mode: 'insensitive' } },
          { customerPhone: { contains: search, mode: 'insensitive' } },
        ],
      }),
    };

    // Date-Range Normalization
    if (startDate) {
      const startOfDay = new Date(startDate);
      startOfDay.setUTCHours(0, 0, 0, 0);
      where.startDate = { ...((where.startDate as any) || {}), gte: startOfDay };
    }
    if (endDate) {
      const endOfDay = new Date(endDate);
      endOfDay.setUTCHours(23, 59, 59, 999);
      where.startDate = { ...((where.startDate as any) || {}), lte: endOfDay };
    }

    const [items, total] = await Promise.all([
      this.prisma.booking.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: this.bookingInclude,
      }),
      this.prisma.booking.count({ where }),
    ]);

    return { items, total };
  }

  /**
   * Check if a driver is busy with another confirmed/in-progress booking during the given range.
   */
  async isDriverDoubleBooked(
    driverId: number,
    start: Date,
    end: Date,
    excludeBookingId?: number,
  ): Promise<boolean> {
    const normalizedStart = new Date(start);
    normalizedStart.setUTCHours(0, 0, 0, 0);

    const normalizedEnd = new Date(end);
    normalizedEnd.setUTCHours(23, 59, 59, 999);

    const count = await this.prisma.booking.count({
      where: {
        assignedDriverId: driverId,
        id: excludeBookingId ? { not: excludeBookingId } : undefined,
        status: { in: [BookingStatus.CONFIRMED, BookingStatus.IN_PROGRESS] },
        startDate: { lte: normalizedEnd },
        OR: [
          { endDate: { gte: normalizedStart } },
          { endDate: null, startDate: { gte: normalizedStart } },
        ],
      },
    });
    return count > 0;
  }

  /**
   * Check if a vehicle is busy with another confirmed/in-progress booking during the given range.
   */
  async isVehicleDoubleBooked(
    vehicleId: number,
    start: Date,
    end: Date,
    excludeBookingId?: number,
  ): Promise<boolean> {
    const normalizedStart = new Date(start);
    normalizedStart.setUTCHours(0, 0, 0, 0);

    const normalizedEnd = new Date(end);
    normalizedEnd.setUTCHours(23, 59, 59, 999);

    const count = await this.prisma.booking.count({
      where: {
        assignedVehicleId: vehicleId,
        id: excludeBookingId ? { not: excludeBookingId } : undefined,
        status: { in: [BookingStatus.CONFIRMED, BookingStatus.IN_PROGRESS] },
        startDate: { lte: normalizedEnd },
        OR: [
          { endDate: { gte: normalizedStart } },
          { endDate: null, startDate: { gte: normalizedStart } },
        ],
      },
    });
    return count > 0;
  }

  /**
   * Check if a tour guide is busy with another confirmed/in-progress booking during the given range.
   */
  async isGuideDoubleBooked(
    guideId: number,
    start: Date,
    end: Date,
    excludeBookingId?: number,
  ): Promise<boolean> {
    const normalizedStart = new Date(start);
    normalizedStart.setUTCHours(0, 0, 0, 0);

    const normalizedEnd = new Date(end);
    normalizedEnd.setUTCHours(23, 59, 59, 999);

    const count = await this.prisma.booking.count({
      where: {
        assignedGuideId: guideId,
        id: excludeBookingId ? { not: excludeBookingId } : undefined,
        status: { in: [BookingStatus.CONFIRMED, BookingStatus.IN_PROGRESS] },
        startDate: { lte: normalizedEnd },
        OR: [
          { endDate: { gte: normalizedStart } },
          { endDate: null, startDate: { gte: normalizedStart } },
        ],
      },
    });
    return count > 0;
  }

  async create(data: CreateBookingData) {
    return this.prisma.booking.create({
      data: {
        bookingReference: data.bookingReference,
        bookingType: data.bookingType,
        tourId: data.tourId,
        vehicleTypeId: data.vehicleTypeId,
        userId: data.userId,
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        startDate: data.startDate,
        endDate: data.endDate,
        adultsCount: data.adultsCount ?? 1,
        childrenCount: data.childrenCount ?? 0,
        pickupLocation: data.pickupLocation,
        dropoffLocation: data.dropoffLocation,
        destinations: data.destinations || [],
        specialNotes: data.specialNotes,
        status: data.status || BookingStatus.NEW,
        quotedAmount: data.quotedAmount,
        quoteNotes: data.quoteNotes,
      },
      include: this.bookingInclude,
    });
  }

  async update(id: number, data: UpdateBookingData) {
    return this.prisma.booking.update({
      where: { id },
      data: {
        ...(data.assignedVehicleId !== undefined && { assignedVehicleId: data.assignedVehicleId }),
        ...(data.assignedDriverId !== undefined && { assignedDriverId: data.assignedDriverId }),
        ...(data.assignedGuideId !== undefined && { assignedGuideId: data.assignedGuideId }),
        ...(data.status && { status: data.status }),
        ...(data.quotedAmount !== undefined && { quotedAmount: data.quotedAmount }),
        ...(data.quoteNotes !== undefined && { quoteNotes: data.quoteNotes }),
        ...(data.specialNotes !== undefined && { specialNotes: data.specialNotes }),
        ...(data.startDate && { startDate: data.startDate }),
        ...(data.endDate !== undefined && { endDate: data.endDate }),
      },
      include: this.bookingInclude,
    });
  }

  /**
   * Helper to initialize Review invitation when booking completes.
   */
  async createReviewInvitation(bookingId: number, customerName: string, reviewToken: string) {
    return this.prisma.review.upsert({
      where: { bookingId },
      update: {},
      create: {
        bookingId,
        reviewToken,
        rating: 5,
        reviewerName: customerName,
        comment: '',
        status: 'PENDING',
      },
    });
  }
}
