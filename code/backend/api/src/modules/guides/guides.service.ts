import { Injectable, NotFoundException, ConflictException, Logger, ForbiddenException } from '@nestjs/common';
import { GuidesRepository } from './guides.repository.js';
import {
  CreateGuideDto,
  UpdateGuideDto,
  UpdateGuideStatusDto,
  GuideQueryDto,
  AvailableGuideQueryDto,
  UpdateMyGuideProfileDto,
  GuideTripActionDto,
  PublicGuideQueryDto,
} from './dto/requests/index.js';
import {
  GuideResponseDto,
  GuideDetailResponseDto,
  PaginatedGuidesResponseDto,
  GuideAssignmentItemDto,
  GuidePortalProfileDto,
} from './dto/response/index.js';
import { MessageResponseDto } from '../users/dto/response/index.js';

import { CloudinaryService } from '../../core/cloudinary/cloudinary.service.js';
import { UploadImageResponseDto } from '../destinations/dto/response/index.js';
import 'multer';

@Injectable()
export class GuidesService {
  private readonly logger = new Logger(GuidesService.name);

  constructor(
    private readonly guidesRepository: GuidesRepository,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  async uploadAvatar(file: Express.Multer.File): Promise<UploadImageResponseDto> {
    const uploadResult = await this.cloudinaryService.uploadImage(file, 'guides/avatars');
    return new UploadImageResponseDto(uploadResult.url, uploadResult.publicId);
  }

  private mapToResponseDto(item: any): GuideResponseDto {
    return new GuideResponseDto({
      id: item.id,
      userId: item.userId,
      name: item.user?.name || item.name || 'Guide',
      phone: item.user?.phone || item.phone || '',
      email: item.user?.email || item.email,
      avatar: item.user?.avatar || item.avatar,
      bio: item.user?.bio || item.bio,
      isActive: item.user?.isActive ?? item.isActive ?? true,
      sltdaLicenseNo: item.sltdaLicenseNo,
      guideType: item.guideType,
      languages: item.languages || [],
      experienceYears: item.experienceYears,
      rating: item.rating ? Number(item.rating) : 5.0,
      specialties: item.specialties || [],
      dailyRateUSD: item.dailyRateUSD ? Number(item.dailyRateUSD) : null,
      bookingsCount: item._count?.bookings ?? 0,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    });
  }

  private mapToDetailResponseDto(item: any): GuideDetailResponseDto {
    return new GuideDetailResponseDto({
      ...this.mapToResponseDto(item),
      recentBookings: item.bookings || [],
    });
  }

  async findAll(query: GuideQueryDto): Promise<PaginatedGuidesResponseDto> {
    const page = query.page || 1;
    const limit = query.limit || 10;

    const { items, total } = await this.guidesRepository.findManyWithPagination({
      page,
      limit,
      search: query.search,
      guideType: query.guideType,
      language: query.language,
      isActive: query.isActive,
    });

    return new PaginatedGuidesResponseDto({
      data: items.map((g) => this.mapToResponseDto(g)),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  }

  async findAvailable(query: AvailableGuideQueryDto): Promise<GuideResponseDto[]> {
    const start = new Date(query.startDate);
    start.setUTCHours(0, 0, 0, 0);

    const end = query.endDate ? new Date(query.endDate) : new Date(start);
    end.setUTCHours(23, 59, 59, 999);

    const guides = await this.guidesRepository.findAvailable({
      startDate: start,
      endDate: end,
      guideType: query.guideType,
      language: query.language,
    });

    return guides.map((g) => this.mapToResponseDto(g));
  }

  async findById(id: number): Promise<GuideDetailResponseDto> {
    const guide = await this.guidesRepository.findById(id);
    if (!guide) {
      throw new NotFoundException(`Guide with ID ${id} not found`);
    }
    return this.mapToDetailResponseDto(guide);
  }

  async create(dto: CreateGuideDto): Promise<GuideDetailResponseDto> {
    const existingByPhone = await this.guidesRepository.findByPhone(dto.phone);
    if (existingByPhone) {
      throw new ConflictException(`Guide with phone '${dto.phone}' already exists`);
    }

    if (dto.email) {
      const existingByEmail = await this.guidesRepository.findByEmail(dto.email);
      if (existingByEmail) {
        throw new ConflictException(`Guide with email '${dto.email}' already exists`);
      }
    }

    const created = await this.guidesRepository.create(dto);
    const guideName = created.user?.name || created.name;
    const guidePhone = created.user?.phone || created.phone;
    this.logger.log(`Guide created with User account: ${guideName} (${guidePhone})`);
    return this.mapToDetailResponseDto(created);
  }

  async update(id: number, dto: UpdateGuideDto): Promise<GuideDetailResponseDto> {
    const existing = await this.guidesRepository.findById(id);
    if (!existing) {
      throw new NotFoundException(`Guide with ID ${id} not found`);
    }

    const currentPhone = existing.user?.phone || existing.phone;
    if (dto.phone && dto.phone !== currentPhone) {
      const duplicatePhone = await this.guidesRepository.findByPhone(dto.phone);
      if (duplicatePhone && duplicatePhone.id !== existing.userId) {
        throw new ConflictException(`Guide with phone '${dto.phone}' already exists`);
      }
    }

    const currentEmail = existing.user?.email || existing.email;
    if (dto.email && dto.email !== currentEmail) {
      const duplicateEmail = await this.guidesRepository.findByEmail(dto.email);
      if (duplicateEmail && duplicateEmail.id !== existing.userId) {
        throw new ConflictException(`Guide with email '${dto.email}' already exists`);
      }
    }

    const updated = await this.guidesRepository.update(id, dto);
    const guideName = updated.user?.name || updated.name;
    this.logger.log(`Guide updated: ID ${id} (${guideName})`);
    return this.mapToDetailResponseDto(updated);
  }

  async updateStatus(id: number, dto: UpdateGuideStatusDto): Promise<GuideDetailResponseDto> {
    const existing = await this.guidesRepository.findById(id);
    if (!existing) {
      throw new NotFoundException(`Guide with ID ${id} not found`);
    }

    const updated = await this.guidesRepository.update(id, { isActive: dto.isActive });
    this.logger.log(`Guide status updated: ID ${id} -> isActive: ${dto.isActive}`);
    return this.mapToDetailResponseDto(updated);
  }

  async delete(id: number): Promise<MessageResponseDto> {
    const existing = await this.guidesRepository.findById(id);
    if (!existing) {
      throw new NotFoundException(`Guide with ID ${id} not found`);
    }

    const bookingsCount = existing._count?.bookings ?? 0;
    const guideName = existing.user?.name || existing.name || 'Guide';
    if (bookingsCount > 0) {
      throw new ConflictException(
        `Cannot delete guide '${guideName}'. They are assigned to ${bookingsCount} booking(s). Deactivate the guide instead.`,
      );
    }

    await this.guidesRepository.delete(id);
    this.logger.log(`Guide deleted: ID ${id} (${guideName})`);
    return new MessageResponseDto(`Guide '${guideName}' deleted successfully`);
  }

  // --- GUIDE PORTAL SELF-SERVICE METHODS ---

  async getMyProfile(userId: number): Promise<GuidePortalProfileDto> {
    const guide = await this.guidesRepository.findByUserId(userId);
    if (!guide) {
      throw new NotFoundException('Guide profile not found for the authenticated user');
    }

    const fullGuide = await this.guidesRepository.findById(guide.id);
    const stats = await this.guidesRepository.getGuideTripStats(guide.id);

    return new GuidePortalProfileDto({
      id: guide.id,
      userId: guide.userId,
      name: fullGuide?.user?.name || 'Guide',
      email: fullGuide?.user?.email || null,
      phone: fullGuide?.user?.phone || '',
      avatar: fullGuide?.user?.avatar || null,
      bio: fullGuide?.user?.bio || null,
      sltdaLicenseNo: guide.sltdaLicenseNo,
      guideType: guide.guideType,
      languages: guide.languages || [],
      experienceYears: guide.experienceYears,
      rating: guide.rating ? Number(guide.rating) : 5.0,
      specialties: guide.specialties || [],
      dailyRateUSD: guide.dailyRateUSD ? Number(guide.dailyRateUSD) : null,
      isActive: fullGuide?.user?.isActive ?? true,
      totalTrips: stats.totalTrips,
      activeTrips: stats.activeTrips,
      completedTrips: stats.completedTrips,
      createdAt: guide.createdAt,
    });
  }

  async updateMyProfile(
    userId: number,
    dto: UpdateMyGuideProfileDto,
  ): Promise<GuidePortalProfileDto> {
    const guide = await this.guidesRepository.findByUserId(userId);
    if (!guide) {
      throw new NotFoundException('Guide profile not found for the authenticated user');
    }

    if (dto.phone && dto.phone !== guide.user?.phone) {
      const existing = await this.guidesRepository.findByPhone(dto.phone);
      if (existing && existing.id !== userId) {
        throw new ConflictException(`Phone number '${dto.phone}' is already in use`);
      }
    }

    await this.guidesRepository.update(guide.id, {
      name: dto.name,
      phone: dto.phone,
      bio: dto.bio,
      avatar: dto.avatar,
      sltdaLicenseNo: dto.sltdaLicenseNo,
      guideType: dto.guideType,
      languages: dto.languages,
      experienceYears: dto.experienceYears,
      specialties: dto.specialties,
      dailyRateUSD: dto.dailyRateUSD,
    });

    return this.getMyProfile(userId);
  }

  async getMyAssignments(
    userId: number,
    statusFilter?: string,
  ): Promise<GuideAssignmentItemDto[]> {
    const guide = await this.guidesRepository.findByUserId(userId);
    if (!guide) {
      throw new NotFoundException('Guide profile not found for the authenticated user');
    }

    const bookings = await this.guidesRepository.findAssignedBookings(guide.id, statusFilter);

    return bookings.map(
      (b) =>
        new GuideAssignmentItemDto({
          id: b.id,
          bookingReference: b.bookingReference,
          bookingType: b.bookingType,
          status: b.status,
          startDate: b.startDate,
          endDate: b.endDate,
          adultsCount: b.adultsCount,
          childrenCount: b.childrenCount,
          pickupLocation: b.pickupLocation,
          dropoffLocation: b.dropoffLocation,
          destinations: b.destinations || [],
          specialNotes: b.specialNotes,
          customerName: b.customerName,
          customerPhone: b.customerPhone,
          customerEmail: b.customerEmail,
          tour: b.tour,
          vehicleType: b.vehicleType,
          assignedVehicle: b.assignedVehicle,
          assignedDriver: b.assignedDriver,
          createdAt: b.createdAt,
        }),
    );
  }

  async getMyAssignmentDetail(
    userId: number,
    bookingId: number,
  ): Promise<GuideAssignmentItemDto> {
    const guide = await this.guidesRepository.findByUserId(userId);
    if (!guide) {
      throw new NotFoundException('Guide profile not found for the authenticated user');
    }

    const booking = await this.guidesRepository.findAssignedBookingDetail(guide.id, bookingId);
    if (!booking) {
      throw new NotFoundException(
        `Assignment #${bookingId} not found or not assigned to your profile`,
      );
    }

    return new GuideAssignmentItemDto({
      id: booking.id,
      bookingReference: booking.bookingReference,
      bookingType: booking.bookingType,
      status: booking.status,
      startDate: booking.startDate,
      endDate: booking.endDate,
      adultsCount: booking.adultsCount,
      childrenCount: booking.childrenCount,
      pickupLocation: booking.pickupLocation,
      dropoffLocation: booking.dropoffLocation,
      destinations: booking.destinations || [],
      specialNotes: booking.specialNotes,
      customerName: booking.customerName,
      customerPhone: booking.customerPhone,
      customerEmail: booking.customerEmail,
      tour: booking.tour,
      vehicleType: booking.vehicleType,
      assignedVehicle: booking.assignedVehicle,
      assignedDriver: booking.assignedDriver,
      createdAt: booking.createdAt,
    });
  }

  async handleTripAction(
    userId: number,
    bookingId: number,
    dto: GuideTripActionDto,
  ): Promise<GuideAssignmentItemDto> {
    const guide = await this.guidesRepository.findByUserId(userId);
    if (!guide) {
      throw new NotFoundException('Guide profile not found for the authenticated user');
    }

    const currentBooking = await this.guidesRepository.findAssignedBookingDetail(
      guide.id,
      bookingId,
    );
    if (!currentBooking) {
      throw new NotFoundException(
        `Assignment #${bookingId} not found or not assigned to your profile`,
      );
    }

    let nextStatus = dto.status;
    if (dto.actionType === 'ACKNOWLEDGE') {
      nextStatus = 'CONFIRMED';
    } else if (dto.actionType === 'START_TRIP') {
      nextStatus = 'IN_PROGRESS';
    } else if (dto.actionType === 'COMPLETE_TRIP') {
      nextStatus = 'COMPLETED';
    }

    let updatedNotes = currentBooking.specialNotes || '';
    if (dto.note?.trim()) {
      const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 16);
      const noteEntry = `\n[Guide Log ${timestamp}]: ${dto.note.trim()}`;
      updatedNotes = updatedNotes ? `${updatedNotes}${noteEntry}` : noteEntry.trim();
    }

    const updated = await this.guidesRepository.updateTripStatusAndNotes(guide.id, bookingId, {
      status: nextStatus,
      specialNotes: updatedNotes,
    });

    this.logger.log(
      `Guide ID ${guide.id} performed action '${dto.actionType || dto.status}' on booking #${bookingId}`,
    );

    return new GuideAssignmentItemDto({
      id: updated.id,
      bookingReference: updated.bookingReference,
      bookingType: updated.bookingType,
      status: updated.status,
      startDate: updated.startDate,
      endDate: updated.endDate,
      adultsCount: updated.adultsCount,
      childrenCount: updated.childrenCount,
      pickupLocation: updated.pickupLocation,
      dropoffLocation: updated.dropoffLocation,
      destinations: updated.destinations || [],
      specialNotes: updated.specialNotes,
      customerName: updated.customerName,
      customerPhone: updated.customerPhone,
      customerEmail: updated.customerEmail,
      tour: updated.tour,
      vehicleType: updated.vehicleType,
      assignedVehicle: updated.assignedVehicle,
      assignedDriver: updated.assignedDriver,
      createdAt: updated.createdAt,
    });
  }

  // --- PUBLIC DIRECTORY METHODS ---

  async findPublic(query: PublicGuideQueryDto) {
    const page = query.page || 1;
    const limit = query.limit || 20;

    const { items, total } = await this.guidesRepository.findPublicGuides({
      search: query.search,
      language: query.language,
      specialty: query.specialty,
      limit,
      page,
    });

    return {
      data: items.map((item) => ({
        id: item.id,
        name: item.user?.name || 'Licensed Guide',
        avatar: item.user?.avatar || null,
        bio: item.user?.bio || null,
        sltdaLicenseNo: item.sltdaLicenseNo,
        guideType: item.guideType,
        languages: item.languages || [],
        experienceYears: item.experienceYears,
        rating: item.rating ? Number(item.rating) : 5.0,
        specialties: item.specialties || [],
        dailyRateUSD: item.dailyRateUSD ? Number(item.dailyRateUSD) : null,
        completedTours: item._count?.bookings ?? 0,
      })),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
}

