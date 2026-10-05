import { Injectable, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { VehicleRequestStatus } from '../../common/enums/index.js';

@Injectable()
export class VehicleRequestsRepository {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Atomic Create with in-transaction duplicate check
   */
  async createAtomic(data: {
    bookingId: number;
    vehicleId: number;
    token: string;
    status?: VehicleRequestStatus;
  }) {
    return this.prisma.$transaction(async (tx) => {
      const existingPending = await tx.vehicleRequest.findFirst({
        where: {
          bookingId: data.bookingId,
          vehicleId: data.vehicleId,
          status: VehicleRequestStatus.PENDING,
        },
      });

      if (existingPending) {
        throw new ConflictException(
          `A pending vehicle request already exists for this vehicle and booking (Request #${existingPending.id})`,
        );
      }

      return tx.vehicleRequest.create({
        data: {
          bookingId: data.bookingId,
          vehicleId: data.vehicleId,
          token: data.token,
          status: data.status || VehicleRequestStatus.PENDING,
        },
        include: {
          vehicle: {
            include: {
              partner: true,
              vehicleType: true,
            },
          },
          booking: true,
        },
      });
    });
  }

  async findByToken(token: string) {
    return this.prisma.vehicleRequest.findUnique({
      where: { token },
      include: {
        vehicle: {
          include: {
            partner: true,
            vehicleType: true,
          },
        },
        booking: {
          include: {
            tour: true,
            vehicleType: true,
          },
        },
      },
    });
  }

  async findPendingByBookingAndVehicle(bookingId: number, vehicleId: number) {
    return this.prisma.vehicleRequest.findFirst({
      where: {
        bookingId,
        vehicleId,
        status: VehicleRequestStatus.PENDING,
      },
    });
  }

  async findByBookingId(bookingId: number) {
    return this.prisma.vehicleRequest.findMany({
      where: { bookingId },
      include: {
        vehicle: {
          include: {
            partner: true,
            vehicleType: true,
          },
        },
        booking: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: number) {
    return this.prisma.vehicleRequest.findUnique({
      where: { id },
      include: {
        vehicle: {
          include: {
            partner: true,
            vehicleType: true,
          },
        },
        booking: true,
      },
    });
  }

  /**
   * Concurrency-Safe Atomic Transaction for Partner ACCEPT:
   * 1. Re-verifies that the target request is still PENDING.
   * 2. Checks if booking already has an assigned vehicle (assignedVehicleId != null).
   *    If another partner already accepted, cancels this request and throws ConflictException.
   * 3. Updates request status -> ACCEPTED.
   * 4. Updates booking.assignedVehicleId -> vehicleId.
   * 5. Cancels all other competing PENDING requests for this booking.
   */
  async acceptRequestTransaction(requestId: number, bookingId: number, vehicleId: number) {
    return this.prisma.$transaction(async (tx) => {
      // 1. Check current request status
      const currentReq = await tx.vehicleRequest.findUnique({
        where: { id: requestId },
      });

      if (!currentReq || currentReq.status !== VehicleRequestStatus.PENDING) {
        throw new BadRequestException(
          `This request is no longer pending (Current status: ${currentReq?.status || 'NOT_FOUND'}).`,
        );
      }

      // 2. Concurrency Check: Has the booking already been assigned?
      const booking = await tx.booking.findUnique({
        where: { id: bookingId },
      });

      if (!booking) {
        throw new BadRequestException(`Booking #${bookingId} not found`);
      }

      if (booking.assignedVehicleId) {
        // Another partner already claimed this booking
        await tx.vehicleRequest.update({
          where: { id: requestId },
          data: {
            status: VehicleRequestStatus.CANCELLED,
            respondedAt: new Date(),
          },
        });
        throw new ConflictException(
          'This trip has already been accepted and assigned to another partner.',
        );
      }

      // 3. Mark current request as ACCEPTED
      const updatedRequest = await tx.vehicleRequest.update({
        where: { id: requestId },
        data: {
          status: VehicleRequestStatus.ACCEPTED,
          respondedAt: new Date(),
        },
      });

      // 4. Assign vehicle to booking
      await tx.booking.update({
        where: { id: bookingId },
        data: {
          assignedVehicleId: vehicleId,
        },
      });

      // 5. Auto-cancel all other competing PENDING requests for this booking
      await tx.vehicleRequest.updateMany({
        where: {
          bookingId,
          id: { not: requestId },
          status: VehicleRequestStatus.PENDING,
        },
        data: {
          status: VehicleRequestStatus.CANCELLED,
          respondedAt: new Date(),
        },
      });

      return updatedRequest;
    });
  }

  async declineRequest(requestId: number) {
    return this.prisma.vehicleRequest.update({
      where: { id: requestId },
      data: {
        status: VehicleRequestStatus.DECLINED,
        respondedAt: new Date(),
      },
    });
  }

  async cancelRequest(requestId: number) {
    return this.prisma.vehicleRequest.update({
      where: { id: requestId },
      data: {
        status: VehicleRequestStatus.CANCELLED,
        respondedAt: new Date(),
      },
    });
  }
}
