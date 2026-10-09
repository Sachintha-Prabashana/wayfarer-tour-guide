import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Logger,
} from '@nestjs/common';
import * as crypto from 'crypto';
import { BookingsRepository } from './bookings.repository.js';
import { ToursService } from '../tours/tours.service.js';
import { VehicleTypesService } from '../vehicle-types/vehicle-types.service.js';
import { VehiclesService } from '../vehicles/vehicles.service.js';
import { DriversService } from '../drivers/drivers.service.js';
import { GuidesService } from '../guides/guides.service.js';
import { PricingService } from '../pricing/pricing.service.js';
import { BookingStatus, BookingType } from '../../common/enums/index.js';
import {
  CreateBookingDto,
  AdminQuoteBookingDto,
  AdminAssignFleetDto,
  AdminUpdateBookingStatusDto,
  BookingQueryDto,
  GuestLookupQueryDto,
  GuestCancelBookingDto,
} from './dto/requests/index.js';
import {
  BookingResponseDto,
  BookingDetailResponseDto,
  PaginatedBookingsResponseDto,
} from './dto/response/index.js';

@Injectable()
export class BookingsService {
  private readonly logger = new Logger(BookingsService.name);

  constructor(
    private readonly bookingsRepository: BookingsRepository,
    private readonly toursService: ToursService,
    private readonly vehicleTypesService: VehicleTypesService,
    private readonly vehiclesService: VehiclesService,
    private readonly driversService: DriversService,
    private readonly guidesService: GuidesService,
    private readonly pricingService: PricingService,
  ) {}

  private mapToResponseDto(item: any): BookingResponseDto {
    return new BookingResponseDto({
      id: item.id,
      bookingReference: item.bookingReference,
      bookingType: item.bookingType as BookingType,
      tourId: item.tourId,
      tour: item.tour,
      vehicleTypeId: item.vehicleTypeId,
      vehicleType: item.vehicleType,
      assignedVehicleId: item.assignedVehicleId,
      assignedVehicle: item.assignedVehicle,
      assignedDriverId: item.assignedDriverId,
      assignedDriver: item.assignedDriver,
      assignedGuideId: item.assignedGuideId,
      assignedGuide: item.assignedGuide
        ? {
            id: item.assignedGuide.id,
            name: item.assignedGuide.user?.name || item.assignedGuide.name || 'Guide',
            phone: item.assignedGuide.user?.phone || item.assignedGuide.phone || '',
            email: item.assignedGuide.user?.email || item.assignedGuide.email,
            avatar: item.assignedGuide.user?.avatar || item.assignedGuide.avatar,
            sltdaLicenseNo: item.assignedGuide.sltdaLicenseNo,
            guideType: item.assignedGuide.guideType,
            languages: item.assignedGuide.languages,
            rating: item.assignedGuide.rating ? Number(item.assignedGuide.rating) : undefined,
          }
        : null,
      userId: item.userId,
      customerName: item.customerName,
      customerEmail: item.customerEmail,
      customerPhone: item.customerPhone,
      startDate: item.startDate,
      endDate: item.endDate,
      adultsCount: item.adultsCount,
      childrenCount: item.childrenCount,
      pickupLocation: item.pickupLocation,
      dropoffLocation: item.dropoffLocation,
      destinations: item.destinations || [],
      specialNotes: item.specialNotes,
      status: item.status as BookingStatus,
      quotedAmount: item.quotedAmount ? Number(item.quotedAmount) : null,
      quoteNotes: item.quoteNotes,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    });
  }

  private mapToDetailResponseDto(item: any): BookingDetailResponseDto {
    return new BookingDetailResponseDto({
      ...this.mapToResponseDto(item),
      review: item.review,
    });
  }

  /**
   * Generates a cryptographically random, collision-free booking reference: WF-YYYY-XXXXX
   */
  private generateReference(year: number = new Date().getFullYear()): string {
    const charset = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
    const randomBytes = crypto.randomBytes(5);
    let code = '';
    for (let i = 0; i < 5; i++) {
      code += charset[randomBytes[i] % charset.length];
    }
    return `WF-${year}-${code}`;
  }

  /**
   * 1. Create a new Booking (Guest or Authenticated User)
   */
  async create(dto: CreateBookingDto, currentUser?: any): Promise<BookingDetailResponseDto> {
    const totalGuests = (dto.adultsCount || 1) + (dto.childrenCount || 0);

    // 1. Resolve Customer Contact
    const customerName = dto.customerName || currentUser?.name;
    const customerEmail = dto.customerEmail || currentUser?.email;
    const customerPhone = dto.customerPhone || currentUser?.phone;

    if (!customerName || !customerEmail || !customerPhone) {
      throw new BadRequestException(
        'customerName, customerEmail, and customerPhone are required for guest bookings',
      );
    }

    // 2. Validate Vehicle Category Capacity
    const isCapacityValid = await this.vehicleTypesService.validateCapacityForBooking(
      dto.vehicleTypeId,
      totalGuests,
    );
    if (!isCapacityValid) {
      throw new BadRequestException(
        `Selected vehicle category cannot accommodate ${totalGuests} guests`,
      );
    }

    // 3. Standardize Dates (UTC Midnight)
    const startDate = new Date(dto.startDate);
    startDate.setUTCHours(0, 0, 0, 0);

    let calculatedEndDate: Date | null = null;

    if (dto.bookingType === BookingType.STANDARD_TOUR) {
      if (!dto.tourId) {
        throw new BadRequestException('tourId is required for STANDARD_TOUR bookings');
      }

      const tourValidation = await this.toursService.validateTourForBooking(dto.tourId);
      if (!tourValidation.isValid || !tourValidation.tour) {
        throw new BadRequestException(
          `Tour with ID ${dto.tourId} is not available or not published`,
        );
      }

      // Standardize duration: startDate + (durationDays - 1)
      const durationDays = tourValidation.tour.durationDays;
      calculatedEndDate = new Date(startDate);
      calculatedEndDate.setUTCDate(calculatedEndDate.getUTCDate() + Math.max(0, durationDays - 1));
      calculatedEndDate.setUTCHours(0, 0, 0, 0);
    } else if (dto.bookingType === BookingType.CUSTOM_TOUR) {
      if (!dto.destinations || dto.destinations.length === 0) {
        throw new BadRequestException('At least one destination is required for CUSTOM_TOUR');
      }
      if (!dto.endDate) {
        throw new BadRequestException('endDate is required for CUSTOM_TOUR bookings');
      }
      calculatedEndDate = new Date(dto.endDate);
      calculatedEndDate.setUTCHours(0, 0, 0, 0);
      if (calculatedEndDate < startDate) {
        throw new BadRequestException('endDate cannot be earlier than startDate');
      }
    } else if (dto.bookingType === BookingType.VEHICLE_ONLY) {
      if (!dto.pickupLocation || !dto.dropoffLocation) {
        throw new BadRequestException(
          'pickupLocation and dropoffLocation are required for VEHICLE_ONLY bookings',
        );
      }
      if (dto.endDate) {
        calculatedEndDate = new Date(dto.endDate);
        calculatedEndDate.setUTCHours(0, 0, 0, 0);
        if (calculatedEndDate < startDate) {
          throw new BadRequestException('endDate cannot be earlier than startDate');
        }
      } else {
        calculatedEndDate = new Date(startDate);
        calculatedEndDate.setUTCHours(0, 0, 0, 0);
      }
    }

    // 4. Generate Unique Reference with Retry Guard
    let reference = '';
    let isUnique = false;
    let attempts = 0;

    while (!isUnique && attempts < 5) {
      reference = this.generateReference();
      const existing = await this.bookingsRepository.findByReference(reference);
      if (!existing) {
        isUnique = true;
      }
      attempts++;
    }

    if (!isUnique) {
      throw new ConflictException(
        'Failed to generate a unique booking reference. Please try again.',
      );
    }

    // 5. Calculate Server-Authoritative Quote (for Standard Tours & Fleet Charters)
    let autoQuotedAmount: number | null = null;
    let autoQuoteNotes: string | null = null;
    let initialStatus = BookingStatus.NEW;

    try {
      if (dto.bookingType === BookingType.STANDARD_TOUR || dto.bookingType === BookingType.VEHICLE_ONLY) {
        const quoteResult = await this.pricingService.calculateQuote({
          bookingType: dto.bookingType,
          tourId: dto.tourId,
          vehicleTypeId: dto.vehicleTypeId,
          startDate: dto.startDate,
          endDate: dto.endDate,
          adultsCount: dto.adultsCount,
          childrenCount: dto.childrenCount,
          hotelTier: (dto as any).hotelTier,
          vehicleChoice: (dto as any).vehicleChoice,
          addons: (dto as any).addons,
        });

        autoQuotedAmount = quoteResult.breakdown.grandTotalUSD;
        autoQuoteNotes = quoteResult.notesSummary;
        initialStatus = BookingStatus.QUOTED;
      }
    } catch (err) {
      this.logger.warn(`Auto-quoting failed during booking creation, falling back to NEW status: ${err}`);
    }

    // 6. Persist Booking with Authoritative Quote
    const created = await this.bookingsRepository.create({
      bookingReference: reference,
      bookingType: dto.bookingType,
      tourId: dto.bookingType === BookingType.STANDARD_TOUR ? dto.tourId : null,
      vehicleTypeId: dto.vehicleTypeId,
      userId: currentUser ? currentUser.id : null,
      customerName,
      customerEmail,
      customerPhone,
      startDate,
      endDate: calculatedEndDate,
      adultsCount: dto.adultsCount || 1,
      childrenCount: dto.childrenCount || 0,
      pickupLocation: dto.pickupLocation,
      dropoffLocation: dto.dropoffLocation,
      destinations: dto.destinations || [],
      specialNotes: dto.specialNotes,
      quotedAmount: autoQuotedAmount,
      quoteNotes: autoQuoteNotes,
      status: initialStatus,
    });

    this.logger.log(
      `Booking created: ${created.bookingReference} (${created.customerEmail}, Quoted: $${autoQuotedAmount || 'Custom'})`,
    );
    return this.mapToDetailResponseDto(created);
  }

  /**
   * 2. Logged-in Tourist: View My Bookings
   */
  async findMyBookings(userId: number): Promise<BookingResponseDto[]> {
    const list = await this.bookingsRepository.findUserBookings(userId);
    return list.map((b) => this.mapToResponseDto(b));
  }

  /**
   * 3. Public/Guest Lookup by Reference and Email
   */
  async lookupGuestBooking(query: GuestLookupQueryDto): Promise<BookingDetailResponseDto> {
    const booking = await this.bookingsRepository.findByReferenceAndEmail(
      query.reference,
      query.email,
    );
    if (!booking) {
      throw new NotFoundException(
        `No booking found matching reference '${query.reference}' and email '${query.email}'`,
      );
    }
    return this.mapToDetailResponseDto(booking);
  }

  /**
   * 4. Tourist Self-Cancellation (NEW or QUOTED status only)
   */
  async cancelByTourist(id: number, userId: number): Promise<BookingDetailResponseDto> {
    const booking = await this.bookingsRepository.findById(id);
    if (!booking) {
      throw new NotFoundException(`Booking with ID ${id} not found`);
    }

    if (booking.userId !== userId) {
      throw new ForbiddenException('You are not authorized to cancel this booking');
    }

    if (booking.status !== BookingStatus.NEW && booking.status !== BookingStatus.QUOTED) {
      throw new BadRequestException(
        `Cannot cancel booking in '${booking.status}' status. Please contact support.`,
      );
    }

    const updated = await this.bookingsRepository.update(id, {
      status: BookingStatus.CANCELLED,
    });

    this.logger.log(`Booking cancelled by user: ${booking.bookingReference}`);
    return this.mapToDetailResponseDto(updated);
  }

  /**
   * 5. Guest Self-Cancellation (Requires Reference + Email verification)
   */
  async cancelByGuest(dto: GuestCancelBookingDto): Promise<BookingDetailResponseDto> {
    const booking = await this.bookingsRepository.findByReferenceAndEmail(dto.reference, dto.email);
    if (!booking) {
      throw new NotFoundException(
        `No booking found matching reference '${dto.reference}' and email '${dto.email}'`,
      );
    }

    if (booking.status !== BookingStatus.NEW && booking.status !== BookingStatus.QUOTED) {
      throw new BadRequestException(
        `Cannot cancel booking in '${booking.status}' status. Please contact support.`,
      );
    }

    const updated = await this.bookingsRepository.update(booking.id, {
      status: BookingStatus.CANCELLED,
    });

    this.logger.log(`Booking cancelled by guest: ${booking.bookingReference}`);
    return this.mapToDetailResponseDto(updated);
  }

  /**
   * 6. Admin: List All Bookings (Paginated + Filterable)
   */
  async findAllAdmin(query: BookingQueryDto): Promise<PaginatedBookingsResponseDto> {
    const page = query.page || 1;
    const limit = query.limit || 10;

    const startDate = query.startDate ? new Date(query.startDate) : undefined;
    const endDate = query.endDate ? new Date(query.endDate) : undefined;

    const { items, total } = await this.bookingsRepository.findManyWithPagination({
      page,
      limit,
      search: query.search,
      status: query.status,
      bookingType: query.bookingType,
      tourId: query.tourId,
      startDate,
      endDate,
    });

    return new PaginatedBookingsResponseDto({
      data: items.map((b) => this.mapToResponseDto(b)),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  }

  /**
   * 7. Admin: Get Booking by ID
   */
  async findByIdAdmin(id: number): Promise<BookingDetailResponseDto> {
    const booking = await this.bookingsRepository.findById(id);
    if (!booking) {
      throw new NotFoundException(`Booking with ID ${id} not found`);
    }
    return this.mapToDetailResponseDto(booking);
  }

  /**
   * 8. Admin: Send Quote for Custom / Vehicle Bookings
   */
  async quoteBooking(id: number, dto: AdminQuoteBookingDto): Promise<BookingDetailResponseDto> {
    const booking = await this.bookingsRepository.findById(id);
    if (!booking) {
      throw new NotFoundException(`Booking with ID ${id} not found`);
    }

    if (booking.status !== BookingStatus.NEW && booking.status !== BookingStatus.QUOTED) {
      throw new BadRequestException(`Cannot quote booking with current status '${booking.status}'`);
    }

    const updated = await this.bookingsRepository.update(id, {
      quotedAmount: dto.quotedAmount,
      quoteNotes: dto.quoteNotes,
      status: BookingStatus.QUOTED,
    });

    this.logger.log(
      `Booking quoted: ${booking.bookingReference} (Amount: LKR ${dto.quotedAmount})`,
    );
    return this.mapToDetailResponseDto(updated);
  }

  /**
   * 9. Admin: Confirm Booking
   */
  async confirmBooking(id: number): Promise<BookingDetailResponseDto> {
    const booking = await this.bookingsRepository.findById(id);
    if (!booking) {
      throw new NotFoundException(`Booking with ID ${id} not found`);
    }

    if (booking.status !== BookingStatus.NEW && booking.status !== BookingStatus.QUOTED) {
      throw new BadRequestException(
        `Cannot confirm booking with current status '${booking.status}'`,
      );
    }

    const updated = await this.bookingsRepository.update(id, {
      status: BookingStatus.CONFIRMED,
    });

    this.logger.log(`Booking confirmed: ${booking.bookingReference}`);
    return this.mapToDetailResponseDto(updated);
  }

  /**
   * 10. Admin: Assign Fleet & Driver with Double-Booking Prevention
   */
  async assignFleet(id: number, dto: AdminAssignFleetDto): Promise<BookingDetailResponseDto> {
    const booking = await this.bookingsRepository.findById(id);
    if (!booking) {
      throw new NotFoundException(`Booking with ID ${id} not found`);
    }

    const start = booking.startDate;
    const end = booking.endDate || booking.startDate;

    // Validate Vehicle Assignment
    if (dto.assignedVehicleId) {
      const vehicle = await this.vehiclesService.findById(dto.assignedVehicleId);
      if (!vehicle.isActive) {
        throw new BadRequestException(`Vehicle '${vehicle.modelName}' is inactive`);
      }

      const isVehicleBusy = await this.bookingsRepository.isVehicleDoubleBooked(
        dto.assignedVehicleId,
        start,
        end,
        id,
      );
      if (isVehicleBusy) {
        throw new ConflictException(
          `Vehicle [${vehicle.licensePlate}] is already assigned to another booking during this trip period`,
        );
      }
    }

    // Validate Driver Assignment
    if (dto.assignedDriverId) {
      const driver = await this.driversService.findById(dto.assignedDriverId);
      if (!driver.isActive) {
        throw new BadRequestException(`Driver '${driver.name}' is inactive`);
      }

      const isDriverBusy = await this.bookingsRepository.isDriverDoubleBooked(
        dto.assignedDriverId,
        start,
        end,
        id,
      );
      if (isDriverBusy) {
        throw new ConflictException(
          `Driver '${driver.name}' is already assigned to another booking during this trip period`,
        );
      }
    }

    // Validate Guide Assignment
    if (dto.assignedGuideId) {
      const guide = await this.guidesService.findById(dto.assignedGuideId);
      if (!guide.isActive) {
        throw new BadRequestException(`Guide '${guide.name}' is inactive`);
      }

      const isGuideBusy = await this.bookingsRepository.isGuideDoubleBooked(
        dto.assignedGuideId,
        start,
        end,
        id,
      );
      if (isGuideBusy) {
        throw new ConflictException(
          `Guide '${guide.name}' is already assigned to another booking during this trip period`,
        );
      }
    }

    const updated = await this.bookingsRepository.update(id, {
      assignedVehicleId: dto.assignedVehicleId,
      assignedDriverId: dto.assignedDriverId,
      assignedGuideId: dto.assignedGuideId,
    });

    this.logger.log(
      `Fleet & Guide assigned to ${booking.bookingReference}: Vehicle ${dto.assignedVehicleId}, Driver ${dto.assignedDriverId}, Guide ${dto.assignedGuideId}`,
    );
    return this.mapToDetailResponseDto(updated);
  }

  /**
   * 11. Admin: Lifecycle State Transition
   */
  async updateStatus(
    id: number,
    dto: AdminUpdateBookingStatusDto,
  ): Promise<BookingDetailResponseDto> {
    const booking = await this.bookingsRepository.findById(id);
    if (!booking) {
      throw new NotFoundException(`Booking with ID ${id} not found`);
    }

    const current = booking.status as BookingStatus;
    const next = dto.status;

    // Validate State Machine
    const allowedTransitions: Record<BookingStatus, BookingStatus[]> = {
      [BookingStatus.NEW]: [BookingStatus.QUOTED, BookingStatus.CONFIRMED, BookingStatus.CANCELLED],
      [BookingStatus.QUOTED]: [BookingStatus.CONFIRMED, BookingStatus.CANCELLED],
      [BookingStatus.CONFIRMED]: [BookingStatus.IN_PROGRESS, BookingStatus.CANCELLED],
      [BookingStatus.IN_PROGRESS]: [BookingStatus.COMPLETED],
      [BookingStatus.COMPLETED]: [],
      [BookingStatus.CANCELLED]: [],
    };

    if (!allowedTransitions[current]?.includes(next)) {
      throw new BadRequestException(`Invalid status transition from '${current}' to '${next}'`);
    }

    const updated = await this.bookingsRepository.update(id, {
      status: next,
    });

    // Side Effect: Auto-create review invitation token on COMPLETED
    if (next === BookingStatus.COMPLETED) {
      const reviewToken = crypto.randomBytes(16).toString('hex');
      await this.bookingsRepository.createReviewInvitation(
        booking.id,
        booking.customerName,
        reviewToken,
      );
      this.logger.log(
        `Review invitation created for booking ${booking.bookingReference} (Token: ${reviewToken})`,
      );
    }

    this.logger.log(`Booking status updated: ${booking.bookingReference} (${current} -> ${next})`);
    return this.mapToDetailResponseDto(updated);
  }
}
