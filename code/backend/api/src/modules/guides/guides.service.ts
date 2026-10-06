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

@Injectable()
export class GuidesService {
  private readonly logger = new Logger(GuidesService.name);

  constructor(private readonly guidesRepository: GuidesRepository) {}

  private mapToResponseDto(item: any): GuideResponseDto {
    return new GuideResponseDto({
      id: item.id,
      name: item.name,
      phone: item.phone,
      email: item.email,
      sltdaLicenseNo: item.sltdaLicenseNo,
      guideType: item.guideType,
      languages: item.languages || [],
      experienceYears: item.experienceYears,
      rating: item.rating ? Number(item.rating) : 5.0,
      avatar: item.avatar,
      bio: item.bio,
      specialties: item.specialties || [],
      dailyRateUSD: item.dailyRateUSD ? Number(item.dailyRateUSD) : null,
      isActive: item.isActive,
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
    this.logger.log(`Guide created: ${created.name} (${created.phone})`);
    return this.mapToDetailResponseDto(created);
  }

  async update(id: number, dto: UpdateGuideDto): Promise<GuideDetailResponseDto> {
    const existing = await this.guidesRepository.findById(id);
    if (!existing) {
      throw new NotFoundException(`Guide with ID ${id} not found`);
    }

    if (dto.phone && dto.phone !== existing.phone) {
      const duplicatePhone = await this.guidesRepository.findByPhone(dto.phone);
      if (duplicatePhone && duplicatePhone.id !== id) {
        throw new ConflictException(`Guide with phone '${dto.phone}' already exists`);
      }
    }

    if (dto.email && dto.email !== existing.email) {
      const duplicateEmail = await this.guidesRepository.findByEmail(dto.email);
      if (duplicateEmail && duplicateEmail.id !== id) {
        throw new ConflictException(`Guide with email '${dto.email}' already exists`);
      }
    }

    const updated = await this.guidesRepository.update(id, dto);
    this.logger.log(`Guide updated: ID ${id} (${updated.name})`);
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
    if (bookingsCount > 0) {
      throw new ConflictException(
        `Cannot delete guide '${existing.name}'. They are assigned to ${bookingsCount} booking(s). Deactivate the guide instead.`,
      );
    }

    await this.guidesRepository.delete(id);
    this.logger.log(`Guide deleted: ID ${id} (${existing.name})`);
    return new MessageResponseDto(`Guide '${existing.name}' deleted successfully`);
  }
}
