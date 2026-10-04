import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import {
  DestinationsRepository,
  CreateDestinationData,
  UpdateDestinationData,
} from './destinations.repository.js';
import {
  CreateDestinationDto,
  UpdateDestinationDto,
  DestinationQueryDto,
} from './dto/requests/index.js';
import {
  DestinationResponseDto,
  DestinationDetailResponseDto,
  PaginatedDestinationsResponseDto,
  UploadImageResponseDto,
} from './dto/response/index.js';
import { MessageResponseDto } from '../users/dto/response/index.js';
import { CloudinaryService } from '../../core/cloudinary/cloudinary.service.js';
import 'multer';

@Injectable()
export class DestinationsService {
  constructor(
    private readonly destinationsRepository: DestinationsRepository,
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

  async uploadDestinationImage(file: Express.Multer.File): Promise<UploadImageResponseDto> {
    const uploadResult = await this.cloudinaryService.uploadImage(file, 'destinations');
    return new UploadImageResponseDto(uploadResult.url, uploadResult.publicId);
  }

  async create(dto: CreateDestinationDto): Promise<DestinationResponseDto> {
    const existingByName = await this.destinationsRepository.findByName(dto.name);
    if (existingByName) {
      throw new ConflictException(`Destination with name '${dto.name}' already exists`);
    }

    const slug = dto.slug ? this.generateSlug(dto.slug) : this.generateSlug(dto.name);
    const existingBySlug = await this.destinationsRepository.findBySlug(slug);
    if (existingBySlug) {
      throw new ConflictException(`Destination with slug '${slug}' already exists`);
    }

    const createData: CreateDestinationData = {
      name: dto.name,
      slug,
      description: dto.description,
      imageUrl: dto.imageUrl,
      region: dto.region,
      isFeatured: dto.isFeatured,
    };

    const destination = await this.destinationsRepository.create(createData);
    return new DestinationResponseDto(destination);
  }

  async findAll(query: DestinationQueryDto): Promise<PaginatedDestinationsResponseDto> {
    const page = query.page || 1;
    const limit = query.limit || 10;

    const { items, total } = await this.destinationsRepository.findManyWithPagination({
      page,
      limit,
      search: query.search,
      region: query.region,
      isFeatured: query.isFeatured,
    });

    const data = items.map(
      (item) =>
        new DestinationResponseDto({
          id: item.id,
          name: item.name,
          slug: item.slug,
          description: item.description,
          imageUrl: item.imageUrl,
          region: item.region,
          isFeatured: item.isFeatured,
          toursCount: item._count?.tours ?? 0,
          createdAt: item.createdAt,
          updatedAt: item.updatedAt,
        }),
    );

    return new PaginatedDestinationsResponseDto({
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  }

  async findFeatured(limit: number = 6): Promise<DestinationResponseDto[]> {
    const destinations = await this.destinationsRepository.findFeatured(limit);
    return destinations.map((item) => new DestinationResponseDto(item));
  }

  async findBySlug(slug: string): Promise<DestinationDetailResponseDto> {
    const destination = await this.destinationsRepository.findBySlug(slug);
    if (!destination) {
      throw new NotFoundException(`Destination with slug '${slug}' not found`);
    }

    return new DestinationDetailResponseDto({
      id: destination.id,
      name: destination.name,
      slug: destination.slug,
      description: destination.description,
      imageUrl: destination.imageUrl,
      region: destination.region,
      isFeatured: destination.isFeatured,
      toursCount: destination.tours.length,
      tours: destination.tours.map((t) => ({
        id: t.id,
        title: t.title,
        slug: t.slug,
        durationDays: t.durationDays,
        durationNights: t.durationNights,
        basePrice: t.basePrice ? Number(t.basePrice) : null,
        status: t.status,
        imageUrl: t.imageUrl,
      })),
      createdAt: destination.createdAt,
      updatedAt: destination.updatedAt,
    });
  }

  async findById(id: number): Promise<DestinationResponseDto> {
    const destination = await this.destinationsRepository.findById(id);
    if (!destination) {
      throw new NotFoundException(`Destination with ID '${id}' not found`);
    }
    return new DestinationResponseDto(destination);
  }

  async update(id: number, dto: UpdateDestinationDto): Promise<DestinationResponseDto> {
    const destination = await this.destinationsRepository.findById(id);
    if (!destination) {
      throw new NotFoundException(`Destination with ID '${id}' not found`);
    }

    if (dto.name && dto.name !== destination.name) {
      const existingName = await this.destinationsRepository.findByName(dto.name);
      if (existingName && existingName.id !== id) {
        throw new ConflictException(`Destination with name '${dto.name}' already exists`);
      }
    }

    let slug = destination.slug;
    if (dto.slug && dto.slug !== destination.slug) {
      slug = this.generateSlug(dto.slug);
      const existingSlug = await this.destinationsRepository.findBySlug(slug);
      if (existingSlug && existingSlug.id !== id) {
        throw new ConflictException(`Destination with slug '${slug}' already exists`);
      }
    } else if (dto.name && dto.name !== destination.name && !dto.slug) {
      slug = this.generateSlug(dto.name);
      const existingSlug = await this.destinationsRepository.findBySlug(slug);
      if (existingSlug && existingSlug.id !== id) {
        slug = `${slug}-${id}`;
      }
    }

    const updateData: UpdateDestinationData = {
      name: dto.name,
      slug,
      description: dto.description,
      imageUrl: dto.imageUrl,
      region: dto.region,
      isFeatured: dto.isFeatured,
    };

    const updated = await this.destinationsRepository.update(id, updateData);
    return new DestinationResponseDto(updated);
  }

  async delete(id: number): Promise<MessageResponseDto> {
    const destination = await this.destinationsRepository.findById(id);
    if (!destination) {
      throw new NotFoundException(`Destination with ID '${id}' not found`);
    }

    const toursCount = await this.destinationsRepository.countToursByDestinationId(id);
    if (toursCount > 0) {
      throw new BadRequestException(
        `Cannot delete destination '${destination.name}' because it has ${toursCount} linked tour(s). Unlink or delete the tours first.`,
      );
    }

    await this.destinationsRepository.delete(id);
    return new MessageResponseDto(`Destination '${destination.name}' deleted successfully`);
  }
}
