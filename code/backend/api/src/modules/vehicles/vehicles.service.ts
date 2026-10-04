import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { VehiclesRepository } from './vehicles.repository.js';
import { VehicleTypesService } from '../vehicle-types/vehicle-types.service.js';
import { PartnersService } from '../partners/partners.service.js';
import { CloudinaryService } from '../../core/cloudinary/cloudinary.service.js';
import { VehicleSource } from '../../common/enums/index.js';
import {
  CreateVehicleDto,
  UpdateVehicleDto,
  UpdateVehicleStatusDto,
  VehicleQueryDto,
  AvailableVehicleQueryDto,
} from './dto/requests/index.js';
import {
  VehicleResponseDto,
  VehicleDetailResponseDto,
  PaginatedVehiclesResponseDto,
} from './dto/response/index.js';
import { MessageResponseDto } from '../users/dto/response/index.js';
import 'multer';

@Injectable()
export class VehiclesService {
  private readonly logger = new Logger(VehiclesService.name);

  constructor(
    private readonly vehiclesRepository: VehiclesRepository,
    private readonly vehicleTypesService: VehicleTypesService,
    private readonly partnersService: PartnersService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  private mapToResponseDto(item: any): VehicleResponseDto {
    return new VehicleResponseDto({
      id: item.id,
      modelName: item.modelName,
      licensePlate: item.licensePlate,
      source: item.source as VehicleSource,
      capacity: item.capacity,
      images: item.images || [],
      isActive: item.isActive,
      vehicleTypeId: item.vehicleTypeId,
      vehicleType: item.vehicleType,
      partnerId: item.partnerId,
      partner: item.partner,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    });
  }

  private mapToDetailResponseDto(item: any): VehicleDetailResponseDto {
    return new VehicleDetailResponseDto({
      ...this.mapToResponseDto(item),
      bookingsCount: item._count?.bookings ?? 0,
      requestsCount: item._count?.requests ?? 0,
    });
  }

  async findAll(query: VehicleQueryDto): Promise<PaginatedVehiclesResponseDto> {
    const page = query.page || 1;
    const limit = query.limit || 10;

    const { items, total } = await this.vehiclesRepository.findManyWithPagination({
      page,
      limit,
      search: query.search,
      source: query.source,
      vehicleTypeId: query.vehicleTypeId,
      partnerId: query.partnerId,
      isActive: query.isActive,
    });

    return new PaginatedVehiclesResponseDto({
      data: items.map((v) => this.mapToResponseDto(v)),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  }

  async findAvailable(query: AvailableVehicleQueryDto): Promise<VehicleResponseDto[]> {
    const start = new Date(query.startDate);
    start.setUTCHours(0, 0, 0, 0);

    const end = query.endDate ? new Date(query.endDate) : new Date(start);
    end.setUTCHours(23, 59, 59, 999);

    const vehicles = await this.vehiclesRepository.findAvailable({
      start,
      end,
      vehicleTypeId: query.vehicleTypeId,
      source: query.source,
    });

    return vehicles.map((v) => this.mapToResponseDto(v));
  }

  async findById(id: number): Promise<VehicleDetailResponseDto> {
    const vehicle = await this.vehiclesRepository.findById(id);
    if (!vehicle) {
      throw new NotFoundException(`Vehicle with ID ${id} not found`);
    }
    return this.mapToDetailResponseDto(vehicle);
  }

  async create(
    dto: CreateVehicleDto,
    files?: Express.Multer.File[],
  ): Promise<VehicleDetailResponseDto> {
    // 1. License Plate Uniqueness
    const existing = await this.vehiclesRepository.findByLicensePlate(dto.licensePlate);
    if (existing) {
      throw new ConflictException(
        `Vehicle with license plate '${dto.licensePlate.toUpperCase()}' already exists`,
      );
    }

    // 2. Category & Capacity Validation
    const vehicleType = await this.vehicleTypesService.findByIdPublic(dto.vehicleTypeId);
    if (dto.capacity < vehicleType.capacity) {
      throw new BadRequestException(
        `Vehicle capacity (${dto.capacity}) cannot be less than category '${vehicleType.name}' minimum capacity (${vehicleType.capacity})`,
      );
    }

    // 3. Source & Partner Integrity
    if (dto.source === VehicleSource.OWN && dto.partnerId) {
      throw new BadRequestException('An OWN vehicle cannot have a partnerId assigned');
    }
    if (dto.source === VehicleSource.PARTNER) {
      if (!dto.partnerId) {
        throw new BadRequestException('partnerId is required for PARTNER source vehicles');
      }
      const partner = await this.partnersService.findById(dto.partnerId);
      if (!partner.isActive) {
        throw new BadRequestException(`Partner '${partner.name}' is currently inactive`);
      }
    }

    // 4. Cloudinary Gallery Upload
    let images = dto.images || [];
    if (files && files.length > 0) {
      const uploadedUrls: string[] = [];
      for (const file of files) {
        const result = await this.cloudinaryService.uploadImage(file, 'vehicles');
        uploadedUrls.push(result.url);
      }
      images = [...images, ...uploadedUrls];
    }

    const created = await this.vehiclesRepository.create({
      vehicleTypeId: dto.vehicleTypeId,
      partnerId: dto.source === VehicleSource.PARTNER ? dto.partnerId : null,
      source: dto.source,
      modelName: dto.modelName,
      licensePlate: dto.licensePlate,
      capacity: dto.capacity,
      images,
      isActive: dto.isActive,
    });

    this.logger.log(`Vehicle registered: ${created.modelName} [${created.licensePlate}]`);
    return this.mapToDetailResponseDto(created);
  }

  async update(
    id: number,
    dto: UpdateVehicleDto,
    files?: Express.Multer.File[],
  ): Promise<VehicleDetailResponseDto> {
    const existing = await this.vehiclesRepository.findById(id);
    if (!existing) {
      throw new NotFoundException(`Vehicle with ID ${id} not found`);
    }

    // 1. License Plate Uniqueness
    if (
      dto.licensePlate &&
      dto.licensePlate.toUpperCase() !== existing.licensePlate.toUpperCase()
    ) {
      const duplicate = await this.vehiclesRepository.findByLicensePlate(dto.licensePlate);
      if (duplicate && duplicate.id !== id) {
        throw new ConflictException(
          `Vehicle with license plate '${dto.licensePlate.toUpperCase()}' already exists`,
        );
      }
    }

    // 2. Category & Capacity Validation
    const targetTypeId = dto.vehicleTypeId || existing.vehicleTypeId;
    const targetCapacity = dto.capacity !== undefined ? dto.capacity : existing.capacity;
    const vehicleType = await this.vehicleTypesService.findByIdPublic(targetTypeId);
    if (targetCapacity < vehicleType.capacity) {
      throw new BadRequestException(
        `Vehicle capacity (${targetCapacity}) cannot be less than category '${vehicleType.name}' minimum capacity (${vehicleType.capacity})`,
      );
    }

    // 3. Source & Partner Integrity
    const targetSource = dto.source || (existing.source as VehicleSource);
    let targetPartnerId = dto.partnerId !== undefined ? dto.partnerId : existing.partnerId;

    if (targetSource === VehicleSource.OWN) {
      targetPartnerId = null;
    } else if (targetSource === VehicleSource.PARTNER) {
      if (!targetPartnerId) {
        throw new BadRequestException('partnerId is required for PARTNER source vehicles');
      }
      const partner = await this.partnersService.findById(targetPartnerId);
      if (!partner.isActive) {
        throw new BadRequestException(`Partner '${partner.name}' is currently inactive`);
      }
    }

    // 4. Cloudinary Gallery Upload
    let images: string[] | undefined = undefined;
    if (files && files.length > 0) {
      const uploadedUrls: string[] = [];
      for (const file of files) {
        const result = await this.cloudinaryService.uploadImage(file, 'vehicles');
        uploadedUrls.push(result.url);
      }
      images = [...(dto.images || existing.images || []), ...uploadedUrls];
    } else if (dto.images !== undefined) {
      images = dto.images;
    }

    const updated = await this.vehiclesRepository.update(id, {
      vehicleTypeId: dto.vehicleTypeId,
      partnerId: targetPartnerId,
      source: dto.source,
      modelName: dto.modelName,
      licensePlate: dto.licensePlate,
      capacity: dto.capacity,
      ...(images !== undefined && { images }),
      isActive: dto.isActive,
    });

    this.logger.log(`Vehicle updated: ID ${id} [${updated.licensePlate}]`);
    return this.mapToDetailResponseDto(updated);
  }

  async updateStatus(id: number, dto: UpdateVehicleStatusDto): Promise<VehicleDetailResponseDto> {
    const existing = await this.vehiclesRepository.findById(id);
    if (!existing) {
      throw new NotFoundException(`Vehicle with ID ${id} not found`);
    }

    const updated = await this.vehiclesRepository.update(id, { isActive: dto.isActive });
    this.logger.log(`Vehicle status updated: ID ${id} -> isActive: ${dto.isActive}`);
    return this.mapToDetailResponseDto(updated);
  }

  async delete(id: number): Promise<MessageResponseDto> {
    const existing = await this.vehiclesRepository.findById(id);
    if (!existing) {
      throw new NotFoundException(`Vehicle with ID ${id} not found`);
    }

    const bookingsCount = existing._count?.bookings ?? 0;
    const requestsCount = existing._count?.requests ?? 0;

    if (bookingsCount > 0 || requestsCount > 0) {
      throw new ConflictException(
        `Cannot delete vehicle '${existing.modelName}' [${existing.licensePlate}]. It is linked to ${bookingsCount} booking(s) and ${requestsCount} dispatch request(s). Deactivate it (set isActive = false) instead.`,
      );
    }

    await this.vehiclesRepository.delete(id);
    this.logger.log(`Vehicle deleted: ID ${id} [${existing.licensePlate}]`);
    return new MessageResponseDto(`Vehicle [${existing.licensePlate}] deleted successfully`);
  }
}
