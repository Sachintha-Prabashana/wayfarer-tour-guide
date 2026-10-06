import { Injectable, NotFoundException, ConflictException, Logger } from '@nestjs/common';
import { ToursRepository, CreateTourData, UpdateTourData } from './tours.repository.js';
import { DestinationsService } from '../destinations/destinations.service.js';
import { CloudinaryService } from '../../core/cloudinary/cloudinary.service.js';
import { TourStatus, TourType } from '../../common/enums/index.js';
import {
  CreateTourDto,
  UpdateTourDto,
  UpdateTourStatusDto,
  TourQueryDto,
} from './dto/requests/index.js';
import {
  TourResponseDto,
  TourDetailResponseDto,
  AdminTourResponseDto,
  PaginatedToursResponseDto,
} from './dto/response/index.js';
import { MessageResponseDto } from '../users/dto/response/index.js';
import 'multer';

@Injectable()
export class ToursService {
  private readonly logger = new Logger(ToursService.name);

  constructor(
    private readonly toursRepository: ToursRepository,
    private readonly destinationsService: DestinationsService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  private generateSlug(text: string): string {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  private mapToResponseDto(item: any): TourResponseDto {
    return new TourResponseDto({
      id: item.id,
      title: item.title,
      slug: item.slug,
      tourType: item.tourType as TourType,
      description: item.description,
      durationDays: item.durationDays,
      durationNights: item.durationNights,
      basePrice: item.basePrice ? Number(item.basePrice) : null,
      status: item.status as TourStatus,
      isFeatured: item.isFeatured,
      imageUrl: item.imageUrl,
      destination: item.destination,
      destinations: item.destinations || [],
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    });
  }

  private mapToDetailResponseDto(item: any): TourDetailResponseDto {
    return new TourDetailResponseDto({
      id: item.id,
      title: item.title,
      slug: item.slug,
      tourType: item.tourType as TourType,
      description: item.description,
      durationDays: item.durationDays,
      durationNights: item.durationNights,
      basePrice: item.basePrice ? Number(item.basePrice) : null,
      status: item.status as TourStatus,
      isFeatured: item.isFeatured,
      itinerary: (item.itinerary as any) || [],
      inclusions: item.inclusions || [],
      exclusions: item.exclusions || [],
      imageUrl: item.imageUrl,
      images: item.images || [],
      destination: item.destination,
      destinations: item.destinations || [],
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    });
  }

  // ==========================================
  // Public Tourist APIs
  // ==========================================

  async findAllPublic(query: TourQueryDto): Promise<PaginatedToursResponseDto> {
    const page = query.page || 1;
    const limit = query.limit || 10;

    const { items, total } = await this.toursRepository.findManyWithPagination({
      page,
      limit,
      search: query.search,
      tourType: query.tourType,
      status: TourStatus.PUBLISHED,
      durationDays: query.durationDays,
      destinationId: query.destinationId,
      isFeatured: query.isFeatured,
    });

    return new PaginatedToursResponseDto({
      data: items.map((t) => this.mapToResponseDto(t)),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  }

  async findBySlugPublic(slugOrId: string): Promise<TourDetailResponseDto> {
    const tour = await this.toursRepository.findBySlugOrId(slugOrId);
    if (!tour || tour.status !== TourStatus.PUBLISHED) {
      throw new NotFoundException(`Tour '${slugOrId}' not found`);
    }
    return this.mapToDetailResponseDto(tour);
  }

  async findFeaturedPublic(limit: number = 6): Promise<TourResponseDto[]> {
    const tours = await this.toursRepository.findFeatured(limit);
    return tours.map((t) => this.mapToResponseDto(t));
  }

  // ==========================================
  // Admin Management APIs
  // ==========================================

  async findAllAdmin(query: TourQueryDto): Promise<PaginatedToursResponseDto> {
    const page = query.page || 1;
    const limit = query.limit || 10;

    const { items, total } = await this.toursRepository.findManyWithPagination({
      page,
      limit,
      search: query.search,
      tourType: query.tourType,
      status: query.status,
      durationDays: query.durationDays,
      destinationId: query.destinationId,
      isFeatured: query.isFeatured,
    });

    return new PaginatedToursResponseDto({
      data: items.map((t) => this.mapToResponseDto(t)),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  }

  async findByIdAdmin(id: number): Promise<AdminTourResponseDto> {
    const tour = await this.toursRepository.findById(id);
    if (!tour) {
      throw new NotFoundException(`Tour with ID ${id} not found`);
    }

    const detail = this.mapToDetailResponseDto(tour);
    return new AdminTourResponseDto({
      ...detail,
      bookingsCount: tour._count?.bookings ?? 0,
    });
  }

  async create(
    dto: CreateTourDto,
    coverFile?: Express.Multer.File,
    galleryFiles?: Express.Multer.File[],
  ): Promise<AdminTourResponseDto> {
    const slug = dto.slug ? this.generateSlug(dto.slug) : this.generateSlug(dto.title);
    const existingBySlug = await this.toursRepository.findBySlug(slug);
    if (existingBySlug) {
      throw new ConflictException(`Tour with slug '${slug}' already exists`);
    }

    if (dto.destinationId) {
      await this.destinationsService.findById(dto.destinationId);
    }
    if (dto.destinationIds && dto.destinationIds.length > 0) {
      for (const dId of dto.destinationIds) {
        await this.destinationsService.findById(dId);
      }
    }

    let imageUrl = dto.imageUrl;
    if (coverFile) {
      const uploadResult = await this.cloudinaryService.uploadImage(coverFile, 'tours');
      imageUrl = uploadResult.url;
    }

    let images = dto.images || [];
    if (galleryFiles && galleryFiles.length > 0) {
      const uploadedUrls: string[] = [];
      for (const file of galleryFiles) {
        const result = await this.cloudinaryService.uploadImage(file, 'tours');
        uploadedUrls.push(result.url);
      }
      images = [...images, ...uploadedUrls];
    }

    const createData: CreateTourData = {
      title: dto.title,
      slug,
      tourType: dto.tourType || TourType.STANDARD,
      description: dto.description,
      durationDays: dto.durationDays,
      durationNights: dto.durationNights ?? Math.max(0, dto.durationDays - 1),
      basePrice: dto.basePrice,
      status: dto.status || TourStatus.DRAFT,
      isFeatured: dto.isFeatured ?? false,
      itinerary: dto.itinerary || [],
      inclusions: dto.inclusions || [],
      exclusions: dto.exclusions || [],
      imageUrl,
      images,
      destinationId: dto.destinationId,
      destinationIds: dto.destinationIds,
    };

    const created = await this.toursRepository.create(createData);
    this.logger.log(`Tour created: ${created.title} (Slug: ${created.slug})`);

    const detail = this.mapToDetailResponseDto(created);
    return new AdminTourResponseDto({ ...detail, bookingsCount: 0 });
  }

  async update(
    id: number,
    dto: UpdateTourDto,
    coverFile?: Express.Multer.File,
    galleryFiles?: Express.Multer.File[],
  ): Promise<AdminTourResponseDto> {
    const existing = await this.toursRepository.findById(id);
    if (!existing) {
      throw new NotFoundException(`Tour with ID ${id} not found`);
    }

    let slug = existing.slug;
    if (dto.slug && dto.slug !== existing.slug) {
      slug = this.generateSlug(dto.slug);
      const duplicateSlug = await this.toursRepository.findBySlug(slug);
      if (duplicateSlug && duplicateSlug.id !== id) {
        throw new ConflictException(`Tour with slug '${slug}' already exists`);
      }
    } else if (dto.title && dto.title !== existing.title && !dto.slug) {
      slug = this.generateSlug(dto.title);
      const duplicateSlug = await this.toursRepository.findBySlug(slug);
      if (duplicateSlug && duplicateSlug.id !== id) {
        slug = `${slug}-${id}`;
      }
    }

    if (dto.destinationId) {
      await this.destinationsService.findById(dto.destinationId);
    }
    if (dto.destinationIds && dto.destinationIds.length > 0) {
      for (const dId of dto.destinationIds) {
        await this.destinationsService.findById(dId);
      }
    }

    let imageUrl: string | undefined = undefined;
    if (coverFile) {
      const uploadResult = await this.cloudinaryService.uploadImage(coverFile, 'tours');
      imageUrl = uploadResult.url;
    } else if (dto.imageUrl !== undefined) {
      imageUrl = dto.imageUrl;
    }

    let images: string[] | undefined = undefined;
    if (galleryFiles && galleryFiles.length > 0) {
      const uploadedUrls: string[] = [];
      for (const file of galleryFiles) {
        const result = await this.cloudinaryService.uploadImage(file, 'tours');
        uploadedUrls.push(result.url);
      }
      images = [...(dto.images || existing.images || []), ...uploadedUrls];
    } else if (dto.images !== undefined) {
      images = dto.images;
    }

    const updateData: UpdateTourData = {
      title: dto.title,
      slug,
      tourType: dto.tourType,
      description: dto.description,
      durationDays: dto.durationDays,
      durationNights: dto.durationNights,
      basePrice: dto.basePrice,
      status: dto.status,
      isFeatured: dto.isFeatured,
      itinerary: dto.itinerary,
      inclusions: dto.inclusions,
      exclusions: dto.exclusions,
      ...(imageUrl !== undefined && { imageUrl }),
      ...(images !== undefined && { images }),
      destinationId: dto.destinationId,
      destinationIds: dto.destinationIds,
    };

    const updated = await this.toursRepository.update(id, updateData);
    this.logger.log(`Tour updated: ID ${id} (${updated.title})`);

    const detail = this.mapToDetailResponseDto(updated);
    return new AdminTourResponseDto({
      ...detail,
      bookingsCount: existing._count?.bookings ?? 0,
    });
  }

  async updateStatus(id: number, dto: UpdateTourStatusDto): Promise<AdminTourResponseDto> {
    const existing = await this.toursRepository.findById(id);
    if (!existing) {
      throw new NotFoundException(`Tour with ID ${id} not found`);
    }

    const updated = await this.toursRepository.update(id, { status: dto.status });
    this.logger.log(`Tour status updated: ID ${id} -> ${dto.status}`);

    const detail = this.mapToDetailResponseDto(updated);
    return new AdminTourResponseDto({
      ...detail,
      bookingsCount: existing._count?.bookings ?? 0,
    });
  }

  async delete(id: number): Promise<MessageResponseDto> {
    const existing = await this.toursRepository.findById(id);
    if (!existing) {
      throw new NotFoundException(`Tour with ID ${id} not found`);
    }

    const bookingsCount = existing._count?.bookings ?? 0;
    if (bookingsCount > 0) {
      throw new ConflictException(
        `Cannot delete tour '${existing.title}'. It is currently linked to ${bookingsCount} booking(s). Unpublish it (set status = DRAFT) instead.`,
      );
    }

    await this.toursRepository.delete(id);
    this.logger.log(`Tour deleted: ID ${id} (${existing.title})`);

    return new MessageResponseDto(`Tour '${existing.title}' deleted successfully`);
  }

  // ==========================================
  // Inter-Module Helper for BookingsModule
  // ==========================================

  async validateTourForBooking(
    tourId: number,
  ): Promise<{ isValid: boolean; tour?: TourDetailResponseDto }> {
    const tour = await this.toursRepository.findById(tourId);
    if (!tour || tour.status !== TourStatus.PUBLISHED) {
      return { isValid: false };
    }
    return { isValid: true, tour: this.mapToDetailResponseDto(tour) };
  }
}
