import { Injectable, NotFoundException, ConflictException, Logger } from '@nestjs/common';
import { GuidesRepository } from './guides.repository.js';
import {
  CreateGuideDto,
  UpdateGuideDto,
  UpdateGuideStatusDto,
  GuideQueryDto,
  AvailableGuideQueryDto,
} from './dto/requests/index.js';
import {
  GuideResponseDto,
  GuideDetailResponseDto,
  PaginatedGuidesResponseDto,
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
}
