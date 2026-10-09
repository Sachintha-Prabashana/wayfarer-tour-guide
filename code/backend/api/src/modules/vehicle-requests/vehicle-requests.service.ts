import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import crypto from 'crypto';
import { VehicleRequestsRepository } from './vehicle-requests.repository.js';
import { PrismaService } from '../../core/database/prisma.service.js';
import {
  BookingStatus,
  VehicleSource,
  VehicleRequestStatus,
} from '../../common/enums/index.js';
import {
  CreateVehicleRequestDto,
  RespondVehicleRequestDto,
  PartnerResponseAction,
} from './dto/requests/index.js';
import {
  VehicleRequestPublicDetailResponseDto,
  VehicleRequestAdminResponseDto,
} from './dto/response/index.js';
import { SettingsService } from '../settings/settings.service.js';

@Injectable()
export class VehicleRequestsService {
  private readonly logger = new Logger(VehicleRequestsService.name);

  constructor(
    private readonly vehicleRequestsRepository: VehicleRequestsRepository,
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
    private readonly settingsService: SettingsService,
  ) {}

  /**
   * Helper: Formats dates into human-readable strings safe from timezone shifts
   */
  private formatDateHuman(date: Date): string {
    const d = new Date(date);
    const months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
    ];
    return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
  }

  private buildDateRangeString(startDate: Date, endDate: Date | null): string {
    const startStr = this.formatDateHuman(startDate);
    if (!endDate) {
      return `${startStr} (Single Day)`;
    }
    const endStr = this.formatDateHuman(endDate);
    if (startStr === endStr) {
      return `${startStr} (Single Day)`;
    }
    return `${startStr} to ${endStr}`;
  }

  /**
   * Generates a pre-formatted universal WhatsApp deep-link
   */
  private generateWhatsAppUrl(params: {
    partnerPhone: string;
    partnerName: string;
    modelName: string;
    licensePlate: string;
    formattedDateRange: string;
    routeSummary: string;
    totalGuests: number;
    adults: number;
    children: number;
    token: string;
    adminPhone?: string;
  }): string {
    const frontendBaseUrl =
      this.configService.get<string>('app.frontendUrl') || 'http://localhost:5173';

    // 1. Sanitize Operations / Concierge Phone from Dynamic Settings
    const rawAdminPhone = params.adminPhone || '+94 77 123 4567';
    const cleanAdminPhone = rawAdminPhone.replace(/\D/g, '');

    // 2. Strictly sanitize partner phone: extract pure digits only (+94 77 123 -> 9477123)
    const cleanPartnerPhone = params.partnerPhone.replace(/\D/g, '');

    const dispatchUrl = `${frontendBaseUrl}/partner/dispatch/${params.token}`;

    const text =
      `Hello ${params.partnerName},\n\n` +
      `Greetings from Wayfarer Travels.\n` +
      `We have a vehicle requirement for an upcoming tour:\n\n` +
      `- Vehicle: ${params.modelName} (${params.licensePlate})\n` +
      `- Dates: ${params.formattedDateRange}\n` +
      `- Route: ${params.routeSummary}\n` +
      `- Guests: ${params.totalGuests} (${params.adults} Adults, ${params.children} Children)\n\n` +
      `Please review the trip details and confirm your availability:\n` +
      `${dispatchUrl}\n\n` +
      `Operations Desk: +${cleanAdminPhone}\n\n` +
      `Thank you.`;

    // Universal API URL that seamlessly routes to WhatsApp App on Mobile and Web/Desktop on PC
    return `https://api.whatsapp.com/send?phone=${cleanPartnerPhone}&text=${encodeURIComponent(text)}`;
  }

  /**
   * 1. Admin creates vehicle request -> validates business rules & generates token + WhatsApp link
   */
  async createRequest(dto: CreateVehicleRequestDto): Promise<VehicleRequestAdminResponseDto> {
    // 1. Validate Booking
    const booking = await this.prisma.booking.findUnique({
      where: { id: dto.bookingId },
      include: { vehicleType: true },
    });

    if (!booking) {
      throw new NotFoundException(`Booking with ID #${dto.bookingId} not found`);
    }

    if (
      booking.status === BookingStatus.COMPLETED ||
      booking.status === BookingStatus.CANCELLED
    ) {
      throw new BadRequestException(
        `Cannot dispatch a vehicle request for a booking with status ${booking.status}`,
      );
    }

    // 2. Validate Vehicle & Partner
    const vehicle = await this.prisma.vehicle.findUnique({
      where: { id: dto.vehicleId },
      include: {
        partner: true,
        vehicleType: true,
      },
    });

    if (!vehicle) {
      throw new NotFoundException(`Vehicle with ID #${dto.vehicleId} not found`);
    }

    if (vehicle.source !== VehicleSource.PARTNER || !vehicle.partnerId || !vehicle.partner) {
      throw new BadRequestException(
        `Vehicle #${vehicle.id} is not an external partner vehicle (source is ${vehicle.source})`,
      );
    }

    if (!vehicle.isActive) {
      throw new BadRequestException(`Vehicle '${vehicle.modelName}' is marked as inactive`);
    }

    if (!vehicle.partner.isActive) {
      throw new BadRequestException(`Partner '${vehicle.partner.name}' is marked as inactive`);
    }

    // 3. SRS Check: Vehicle Type Compatibility
    if (booking.vehicleTypeId && vehicle.vehicleTypeId !== booking.vehicleTypeId) {
      const requestedTypeName = booking.vehicleType?.name || `Type #${booking.vehicleTypeId}`;
      const actualTypeName = vehicle.vehicleType?.name || `Type #${vehicle.vehicleTypeId}`;
      throw new BadRequestException(
        `Vehicle type mismatch: Booking requires '${requestedTypeName}', but selected partner vehicle is '${actualTypeName}'`,
      );
    }

    // 4. SRS Check: Passenger Capacity Compatibility
    const totalGuests = (booking.adultsCount || 1) + (booking.childrenCount || 0);
    if (vehicle.capacity < totalGuests) {
      throw new BadRequestException(
        `Insufficient vehicle capacity: Booking has ${totalGuests} guests, but '${vehicle.modelName}' capacity is ${vehicle.capacity} seats`,
      );
    }

    // 5. Generate Cryptographic Random Token (32 bytes / 64 hex chars)
    const token = crypto.randomBytes(32).toString('hex');

    // 6. Create Record in Database atomically (Double-request guarded)
    const request = await this.vehicleRequestsRepository.createAtomic({
      bookingId: dto.bookingId,
      vehicleId: dto.vehicleId,
      token,
      status: VehicleRequestStatus.PENDING,
    });

    // 7. Route / Destinations summary formatting with fallback for point-to-point transfers
    const routeSummary =
      booking.destinations && booking.destinations.length > 0
        ? booking.destinations.join(' ➔ ')
        : `${booking.pickupLocation || 'Origin'} ➔ ${booking.dropoffLocation || 'Destination'}`;

    const formattedDateRange = this.buildDateRangeString(booking.startDate, booking.endDate);

    // 8. Fetch Admin / Concierge Phone from System Settings
    const publicSettings = await this.settingsService.getPublicSettings();
    const adminPhone =
      (publicSettings.agencyProfile as any)?.whatsappNumber ||
      (publicSettings.agencyProfile as any)?.primaryPhone ||
      '+94 77 123 4567';

    // 9. Generate WhatsApp Link
    const whatsAppUrl = this.generateWhatsAppUrl({
      partnerPhone: vehicle.partner.phone,
      partnerName: vehicle.partner.name,
      modelName: vehicle.modelName,
      licensePlate: vehicle.licensePlate,
      formattedDateRange,
      routeSummary,
      totalGuests,
      adults: booking.adultsCount,
      children: booking.childrenCount,
      token: request.token,
      adminPhone,
    });

    return new VehicleRequestAdminResponseDto({
      id: request.id,
      bookingId: request.bookingId,
      vehicleId: request.vehicleId,
      token: request.token,
      status: request.status as VehicleRequestStatus,
      respondedAt: request.respondedAt,
      createdAt: request.createdAt,
      updatedAt: request.updatedAt,
      whatsAppUrl,
      partner: {
        id: vehicle.partner.id,
        name: vehicle.partner.name,
        phone: vehicle.partner.phone,
        companyName: vehicle.partner.companyName,
      },
      vehicle: {
        id: vehicle.id,
        modelName: vehicle.modelName,
        licensePlate: vehicle.licensePlate,
        capacity: vehicle.capacity,
        source: vehicle.source,
        vehicleTypeId: vehicle.vehicleTypeId,
        typeName: vehicle.vehicleType?.name,
      },
      booking: {
        id: booking.id,
        bookingReference: booking.bookingReference,
        customerName: booking.customerName,
        startDate: booking.startDate,
        endDate: booking.endDate,
        status: booking.status,
        totalGuests,
      },
    });
  }

  /**
   * 2. Public Partner Verification: Token verification & sanitized trip details
   */
  async verifyToken(token: string): Promise<VehicleRequestPublicDetailResponseDto> {
    const request = await this.vehicleRequestsRepository.findByToken(token);

    if (!request) {
      throw new NotFoundException('Invalid or expired vehicle request link');
    }

    const { booking, vehicle } = request;

    // Calculate duration in days safely
    let durationDays = 1;
    if (booking.startDate && booking.endDate) {
      const diffMs =
        new Date(booking.endDate).getTime() - new Date(booking.startDate).getTime();
      durationDays = Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60 * 24)) + 1);
    }

    const routeSummary =
      booking.destinations && booking.destinations.length > 0
        ? booking.destinations.join(' ➔ ')
        : `${booking.pickupLocation || 'Origin'} ➔ ${booking.dropoffLocation || 'Destination'}`;

    const formattedDateRange = this.buildDateRangeString(booking.startDate, booking.endDate);

    return new VehicleRequestPublicDetailResponseDto({
      token: request.token,
      status: request.status as VehicleRequestStatus,
      respondedAt: request.respondedAt,
      createdAt: request.createdAt,
      vehicle: {
        id: vehicle.id,
        modelName: vehicle.modelName,
        licensePlate: vehicle.licensePlate,
        capacity: vehicle.capacity,
        imageUrl: vehicle.images && vehicle.images.length > 0 ? vehicle.images[0] : null,
        typeName: vehicle.vehicleType?.name,
      },
      trip: {
        customerName: booking.customerName,
        startDate: booking.startDate,
        endDate: booking.endDate,
        formattedDateRange,
        durationDays,
        adultsCount: booking.adultsCount,
        childrenCount: booking.childrenCount,
        totalGuests: (booking.adultsCount || 1) + (booking.childrenCount || 0),
        pickupLocation: booking.pickupLocation,
        dropoffLocation: booking.dropoffLocation,
        destinations: booking.destinations || [],
        routeSummary,
        specialNotes: booking.specialNotes,
      },
    });
  }

  /**
   * 3. Partner Responds (ACCEPT or DECLINE)
   */
  async respondToRequest(
    token: string,
    dto: RespondVehicleRequestDto,
  ): Promise<{ success: boolean; status: VehicleRequestStatus; message: string }> {
    const request = await this.vehicleRequestsRepository.findByToken(token);

    if (!request) {
      throw new NotFoundException('Invalid or expired vehicle request link');
    }

    // Terminal State Guard
    if (request.status !== VehicleRequestStatus.PENDING) {
      throw new BadRequestException(
        `This request has already been ${request.status.toLowerCase()}. Further responses are not permitted.`,
      );
    }

    if (dto.action === PartnerResponseAction.ACCEPT) {
      await this.vehicleRequestsRepository.acceptRequestTransaction(
        request.id,
        request.bookingId,
        request.vehicleId,
      );

      this.logger.log(
        `VehicleRequest #${request.id} ACCEPTED by partner. Vehicle #${request.vehicleId} assigned to Booking #${request.bookingId}. Competing requests auto-cancelled.`,
      );

      return {
        success: true,
        status: VehicleRequestStatus.ACCEPTED,
        message: 'Thank you! The trip booking has been confirmed and vehicle assigned.',
      };
    } else {
      await this.vehicleRequestsRepository.declineRequest(request.id);

      this.logger.log(
        `VehicleRequest #${request.id} DECLINED by partner for Booking #${request.bookingId}.`,
      );

      return {
        success: true,
        status: VehicleRequestStatus.DECLINED,
        message: 'You have declined this trip request. Thank you for notifying us.',
      };
    }
  }

  /**
   * 4. Admin queries all sourcing requests for a booking
   */
  async findByBookingIdAdmin(bookingId: number): Promise<VehicleRequestAdminResponseDto[]> {
    const requests = await this.vehicleRequestsRepository.findByBookingId(bookingId);

    return requests.map(
      (r) =>
        new VehicleRequestAdminResponseDto({
          id: r.id,
          bookingId: r.bookingId,
          vehicleId: r.vehicleId,
          token: r.token,
          status: r.status as VehicleRequestStatus,
          respondedAt: r.respondedAt,
          createdAt: r.createdAt,
          updatedAt: r.updatedAt,
          partner: r.vehicle?.partner
            ? {
                id: r.vehicle.partner.id,
                name: r.vehicle.partner.name,
                phone: r.vehicle.partner.phone,
                companyName: r.vehicle.partner.companyName,
              }
            : null,
          vehicle: {
            id: r.vehicle.id,
            modelName: r.vehicle.modelName,
            licensePlate: r.vehicle.licensePlate,
            capacity: r.vehicle.capacity,
            source: r.vehicle.source,
            vehicleTypeId: r.vehicle.vehicleTypeId,
            typeName: r.vehicle.vehicleType?.name,
          },
          booking: {
            id: r.booking.id,
            bookingReference: r.booking.bookingReference,
            customerName: r.booking.customerName,
            startDate: r.booking.startDate,
            endDate: r.booking.endDate,
            status: r.booking.status,
            totalGuests: (r.booking.adultsCount || 1) + (r.booking.childrenCount || 0),
          },
        }),
    );
  }

  /**
   * 5. Admin cancels a request
   */
  async cancelRequestByAdmin(id: number): Promise<VehicleRequestAdminResponseDto> {
    const request = await this.vehicleRequestsRepository.findById(id);

    if (!request) {
      throw new NotFoundException(`VehicleRequest with ID #${id} not found`);
    }

    if (request.status !== VehicleRequestStatus.PENDING) {
      throw new BadRequestException(
        `Cannot cancel request with status ${request.status}. Only PENDING requests can be cancelled.`,
      );
    }

    const updated = await this.vehicleRequestsRepository.cancelRequest(id);

    return new VehicleRequestAdminResponseDto({
      id: updated.id,
      bookingId: updated.bookingId,
      vehicleId: updated.vehicleId,
      token: updated.token,
      status: updated.status as VehicleRequestStatus,
      respondedAt: updated.respondedAt,
      createdAt: updated.createdAt,
      updatedAt: updated.updatedAt,
    });
  }
}
