import { Injectable, NotFoundException, ConflictException, Logger } from '@nestjs/common';
import { DriversRepository } from './drivers.repository.js';
import {
  CreateDriverDto,
  UpdateDriverDto,
  UpdateDriverStatusDto,
  DriverQueryDto,
  AvailableDriverQueryDto,
} from './dto/requests/index.js';
import {
  DriverResponseDto,
  DriverDetailResponseDto,
  PaginatedDriversResponseDto,
} from './dto/response/index.js';
import { MessageResponseDto } from '../users/dto/response/index.js';

@Injectable()
export class DriversService {
  private readonly logger = new Logger(DriversService.name);

  constructor(private readonly driversRepository: DriversRepository) {}

  private mapToResponseDto(item: any): DriverResponseDto {
    return new DriverResponseDto({
      id: item.id,
      name: item.name,
      phone: item.phone,
      licenseNumber: item.licenseNumber,
      isActive: item.isActive,
      bookingsCount: item._count?.bookings ?? 0,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    });
  }

  private mapToDetailResponseDto(item: any): DriverDetailResponseDto {
    return new DriverDetailResponseDto({
      ...this.mapToResponseDto(item),
      recentBookings: item.bookings || [],
    });
  }

  async findAll(query: DriverQueryDto): Promise<PaginatedDriversResponseDto> {
    const page = query.page || 1;
    const limit = query.limit || 10;

    const { items, total } = await this.driversRepository.findManyWithPagination({
      page,
      limit,
      search: query.search,
      isActive: query.isActive,
    });

    return new PaginatedDriversResponseDto({
      data: items.map((d) => this.mapToResponseDto(d)),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  }

  async findAvailable(query: AvailableDriverQueryDto): Promise<DriverResponseDto[]> {
    const start = new Date(query.startDate);
    start.setUTCHours(0, 0, 0, 0);

    const end = query.endDate ? new Date(query.endDate) : new Date(start);
    end.setUTCHours(23, 59, 59, 999);

    const drivers = await this.driversRepository.findAvailable(start, end);
    return drivers.map((d) => this.mapToResponseDto(d));
  }

  async findById(id: number): Promise<DriverDetailResponseDto> {
    const driver = await this.driversRepository.findById(id);
    if (!driver) {
      throw new NotFoundException(`Driver with ID ${id} not found`);
    }
    return this.mapToDetailResponseDto(driver);
  }

  async create(dto: CreateDriverDto): Promise<DriverDetailResponseDto> {
    const existingByPhone = await this.driversRepository.findByPhone(dto.phone);
    if (existingByPhone) {
      throw new ConflictException(`Driver with phone '${dto.phone}' already exists`);
    }

    const created = await this.driversRepository.create(dto);
    this.logger.log(`Driver created: ${created.name} (${created.phone})`);
    return this.mapToDetailResponseDto(created);
  }

  async update(id: number, dto: UpdateDriverDto): Promise<DriverDetailResponseDto> {
    const existing = await this.driversRepository.findById(id);
    if (!existing) {
      throw new NotFoundException(`Driver with ID ${id} not found`);
    }

    if (dto.phone && dto.phone !== existing.phone) {
      const duplicatePhone = await this.driversRepository.findByPhone(dto.phone);
      if (duplicatePhone && duplicatePhone.id !== id) {
        throw new ConflictException(`Driver with phone '${dto.phone}' already exists`);
      }
    }

    const updated = await this.driversRepository.update(id, dto);
    this.logger.log(`Driver updated: ID ${id} (${updated.name})`);
    return this.mapToDetailResponseDto(updated);
  }

  async updateStatus(id: number, dto: UpdateDriverStatusDto): Promise<DriverDetailResponseDto> {
    const existing = await this.driversRepository.findById(id);
    if (!existing) {
      throw new NotFoundException(`Driver with ID ${id} not found`);
    }

    const updated = await this.driversRepository.update(id, { isActive: dto.isActive });
    this.logger.log(`Driver status updated: ID ${id} -> isActive: ${dto.isActive}`);
    return this.mapToDetailResponseDto(updated);
  }

  async delete(id: number): Promise<MessageResponseDto> {
    const existing = await this.driversRepository.findById(id);
    if (!existing) {
      throw new NotFoundException(`Driver with ID ${id} not found`);
    }

    const bookingsCount = existing._count?.bookings ?? 0;
    if (bookingsCount > 0) {
      throw new ConflictException(
        `Cannot delete driver '${existing.name}'. They are linked to ${bookingsCount} booking(s). Deactivate the driver (set isActive = false) instead.`,
      );
    }

    await this.driversRepository.delete(id);
    this.logger.log(`Driver deleted: ID ${id} (${existing.name})`);
    return new MessageResponseDto(`Driver '${existing.name}' deleted successfully`);
  }
}
