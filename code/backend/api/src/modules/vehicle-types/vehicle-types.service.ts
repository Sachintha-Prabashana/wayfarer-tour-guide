import { Injectable, NotFoundException, ConflictException, Logger } from '@nestjs/common';
import { VehicleTypesRepository } from './vehicle-types.repository.js';
import { CloudinaryService } from '../../core/cloudinary/cloudinary.service.js';
import { MessageResponseDto } from '../users/dto/response/index.js';
import {
  CreateVehicleTypeDto,
  UpdateVehicleTypeDto,
  UpdateVehicleTypeStatusDto,
  VehicleTypeQueryDto,
} from './dto/requests/index.js';
import { PublicVehicleTypeResponseDto, AdminVehicleTypeResponseDto } from './dto/response/index.js';
import 'multer';

@Injectable()
export class VehicleTypesService {
  private readonly logger = new Logger(VehicleTypesService.name);

  constructor(
    private readonly vehicleTypesRepository: VehicleTypesRepository,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  /**
   * Public: Get all active vehicle types sorted by passenger capacity (ASC).
   */
  async findActiveForPublic(): Promise<PublicVehicleTypeResponseDto[]> {
    const list = await this.vehicleTypesRepository.findActivePublic();
    return list.map(
      (vt) =>
        new PublicVehicleTypeResponseDto({
          id: vt.id,
          name: vt.name,
          capacity: vt.capacity,
          luggageCap: vt.luggageCap,
          imageUrl: vt.imageUrl,
        }),
    );
  }

  /**
   * Public: Get single vehicle type by ID if active.
   */
  async findByIdPublic(id: number): Promise<PublicVehicleTypeResponseDto> {
    const vt = await this.vehicleTypesRepository.findById(id);
    if (!vt || !vt.isActive) {
      throw new NotFoundException(`Vehicle category with ID ${id} not found`);
    }

    return new PublicVehicleTypeResponseDto({
      id: vt.id,
      name: vt.name,
      capacity: vt.capacity,
      luggageCap: vt.luggageCap,
      imageUrl: vt.imageUrl,
    });
  }

  /**
   * Admin: List all vehicle types with associated vehicle & booking counters.
   */
  async findAllForAdmin(query: VehicleTypeQueryDto): Promise<AdminVehicleTypeResponseDto[]> {
    const list = await this.vehicleTypesRepository.findAllForAdmin({
      search: query.search,
      isActive: query.isActive,
    });

    return list.map(
      (vt) =>
        new AdminVehicleTypeResponseDto({
          id: vt.id,
          name: vt.name,
          capacity: vt.capacity,
          luggageCap: vt.luggageCap,
          imageUrl: vt.imageUrl,
          isActive: vt.isActive,
          vehiclesCount: vt._count.vehicles,
          bookingsCount: vt._count.bookings,
          createdAt: vt.createdAt,
          updatedAt: vt.updatedAt,
        }),
    );
  }

  /**
   * Admin: Create a new vehicle type with case-insensitive unique name validation and optional image upload.
   */
  async create(
    dto: CreateVehicleTypeDto,
    file?: Express.Multer.File,
  ): Promise<AdminVehicleTypeResponseDto> {
    const trimmedName = dto.name.trim();

    const existing = await this.vehicleTypesRepository.findByName(trimmedName);
    if (existing) {
      throw new ConflictException(`Vehicle type with name '${trimmedName}' already exists`);
    }

    let imageUrl = dto.imageUrl;
    if (file) {
      const uploadResult = await this.cloudinaryService.uploadImage(file, 'vehicle-types');
      imageUrl = uploadResult.url;
    }

    const created = await this.vehicleTypesRepository.create({
      name: trimmedName,
      capacity: dto.capacity,
      luggageCap: dto.luggageCap,
      imageUrl,
      isActive: dto.isActive,
    });

    this.logger.log(`Vehicle type created: ${created.name} (Capacity: ${created.capacity})`);

    return new AdminVehicleTypeResponseDto({
      id: created.id,
      name: created.name,
      capacity: created.capacity,
      luggageCap: created.luggageCap,
      imageUrl: created.imageUrl,
      isActive: created.isActive,
      vehiclesCount: 0,
      bookingsCount: 0,
      createdAt: created.createdAt,
      updatedAt: created.updatedAt,
    });
  }

  /**
   * Admin: Update vehicle type details with image retention.
   */
  async update(
    id: number,
    dto: UpdateVehicleTypeDto,
    file?: Express.Multer.File,
  ): Promise<AdminVehicleTypeResponseDto> {
    const existing = await this.vehicleTypesRepository.findByIdWithCounts(id);
    if (!existing) {
      throw new NotFoundException(`Vehicle category with ID ${id} not found`);
    }

    if (dto.name) {
      const trimmedName = dto.name.trim();
      const duplicate = await this.vehicleTypesRepository.findByName(trimmedName);
      if (duplicate && duplicate.id !== id) {
        throw new ConflictException(`Vehicle type with name '${trimmedName}' already exists`);
      }
    }

    let imageUrl: string | undefined = undefined;
    if (file) {
      const uploadResult = await this.cloudinaryService.uploadImage(file, 'vehicle-types');
      imageUrl = uploadResult.url;
    } else if (dto.imageUrl !== undefined) {
      imageUrl = dto.imageUrl;
    }

    const updated = await this.vehicleTypesRepository.update(id, {
      name: dto.name,
      capacity: dto.capacity,
      luggageCap: dto.luggageCap,
      ...(imageUrl !== undefined && { imageUrl }),
      isActive: dto.isActive,
    });

    this.logger.log(`Vehicle type updated: ID ${id} (${updated.name})`);

    return new AdminVehicleTypeResponseDto({
      id: updated.id,
      name: updated.name,
      capacity: updated.capacity,
      luggageCap: updated.luggageCap,
      imageUrl: updated.imageUrl,
      isActive: updated.isActive,
      vehiclesCount: existing._count.vehicles,
      bookingsCount: existing._count.bookings,
      createdAt: updated.createdAt,
      updatedAt: updated.updatedAt,
    });
  }

  /**
   * Admin: Update active status (soft activation / deactivation).
   */
  async updateStatus(
    id: number,
    dto: UpdateVehicleTypeStatusDto,
  ): Promise<AdminVehicleTypeResponseDto> {
    const existing = await this.vehicleTypesRepository.findByIdWithCounts(id);
    if (!existing) {
      throw new NotFoundException(`Vehicle category with ID ${id} not found`);
    }

    const updated = await this.vehicleTypesRepository.update(id, {
      isActive: dto.isActive,
    });

    this.logger.log(`Vehicle type status updated: ID ${id} (isActive: ${dto.isActive})`);

    return new AdminVehicleTypeResponseDto({
      id: updated.id,
      name: updated.name,
      capacity: updated.capacity,
      luggageCap: updated.luggageCap,
      imageUrl: updated.imageUrl,
      isActive: updated.isActive,
      vehiclesCount: existing._count.vehicles,
      bookingsCount: existing._count.bookings,
      createdAt: updated.createdAt,
      updatedAt: updated.updatedAt,
    });
  }

  /**
   * Admin: Hard delete with foreign key & usage protection.
   */
  async delete(id: number): Promise<MessageResponseDto> {
    const existing = await this.vehicleTypesRepository.findByIdWithCounts(id);
    if (!existing) {
      throw new NotFoundException(`Vehicle category with ID ${id} not found`);
    }

    const vehiclesCount = existing._count.vehicles;
    const bookingsCount = existing._count.bookings;

    if (vehiclesCount > 0 || bookingsCount > 0) {
      throw new ConflictException(
        `Cannot delete vehicle type '${existing.name}'. It is currently linked to ${vehiclesCount} vehicle(s) and ${bookingsCount} booking(s). Deactivate it (set isActive = false) instead.`,
      );
    }

    await this.vehicleTypesRepository.delete(id);

    this.logger.log(`Vehicle type deleted: ID ${id} (${existing.name})`);

    return new MessageResponseDto(`Vehicle type '${existing.name}' deleted successfully`);
  }

  /**
   * Service-to-Service: Capacity & existence validator for BookingsModule / FleetModule.
   */
  async validateCapacityForBooking(vehicleTypeId: number, totalGuests: number): Promise<boolean> {
    const vt = await this.vehicleTypesRepository.findById(vehicleTypeId);
    if (!vt || !vt.isActive) {
      return false;
    }
    return vt.capacity >= totalGuests;
  }
}
