import { Injectable, NotFoundException, ConflictException, Logger } from '@nestjs/common';
import { PartnersRepository } from './partners.repository.js';
import {
  CreatePartnerDto,
  UpdatePartnerDto,
  UpdatePartnerStatusDto,
  PartnerQueryDto,
} from './dto/requests/index.js';
import {
  PartnerResponseDto,
  PartnerDetailResponseDto,
  PaginatedPartnersResponseDto,
} from './dto/response/index.js';
import { MessageResponseDto } from '../users/dto/response/index.js';

@Injectable()
export class PartnersService {
  private readonly logger = new Logger(PartnersService.name);

  constructor(private readonly partnersRepository: PartnersRepository) {}

  private mapToResponseDto(item: any): PartnerResponseDto {
    return new PartnerResponseDto({
      id: item.id,
      name: item.name,
      phone: item.phone,
      email: item.email,
      companyName: item.companyName,
      address: item.address,
      isActive: item.isActive,
      vehiclesCount: item._count?.vehicles ?? 0,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    });
  }

  private mapToDetailResponseDto(item: any): PartnerDetailResponseDto {
    return new PartnerDetailResponseDto({
      ...this.mapToResponseDto(item),
      vehicles: item.vehicles || [],
    });
  }

  async findAll(query: PartnerQueryDto): Promise<PaginatedPartnersResponseDto> {
    const page = query.page || 1;
    const limit = query.limit || 10;

    const { items, total } = await this.partnersRepository.findManyWithPagination({
      page,
      limit,
      search: query.search,
      isActive: query.isActive,
    });

    return new PaginatedPartnersResponseDto({
      data: items.map((p) => this.mapToResponseDto(p)),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  }

  async findById(id: number): Promise<PartnerDetailResponseDto> {
    const partner = await this.partnersRepository.findById(id);
    if (!partner) {
      throw new NotFoundException(`Partner with ID ${id} not found`);
    }
    return this.mapToDetailResponseDto(partner);
  }

  async create(dto: CreatePartnerDto): Promise<PartnerDetailResponseDto> {
    const existingByPhone = await this.partnersRepository.findByPhone(dto.phone);
    if (existingByPhone) {
      throw new ConflictException(`Partner with phone '${dto.phone}' already exists`);
    }

    if (dto.email) {
      const existingByEmail = await this.partnersRepository.findByEmail(dto.email);
      if (existingByEmail) {
        throw new ConflictException(`Partner with email '${dto.email}' already exists`);
      }
    }

    const created = await this.partnersRepository.create(dto);
    this.logger.log(`Partner created: ${created.name} (${created.phone})`);
    return this.mapToDetailResponseDto(created);
  }

  async update(id: number, dto: UpdatePartnerDto): Promise<PartnerDetailResponseDto> {
    const existing = await this.partnersRepository.findById(id);
    if (!existing) {
      throw new NotFoundException(`Partner with ID ${id} not found`);
    }

    if (dto.phone && dto.phone !== existing.phone) {
      const duplicatePhone = await this.partnersRepository.findByPhone(dto.phone);
      if (duplicatePhone && duplicatePhone.id !== id) {
        throw new ConflictException(`Partner with phone '${dto.phone}' already exists`);
      }
    }

    if (dto.email && dto.email !== existing.email) {
      const duplicateEmail = await this.partnersRepository.findByEmail(dto.email);
      if (duplicateEmail && duplicateEmail.id !== id) {
        throw new ConflictException(`Partner with email '${dto.email}' already exists`);
      }
    }

    const updated = await this.partnersRepository.update(id, dto);
    this.logger.log(`Partner updated: ID ${id} (${updated.name})`);
    return this.mapToDetailResponseDto(updated);
  }

  async updateStatus(id: number, dto: UpdatePartnerStatusDto): Promise<PartnerDetailResponseDto> {
    const existing = await this.partnersRepository.findById(id);
    if (!existing) {
      throw new NotFoundException(`Partner with ID ${id} not found`);
    }

    const updated = await this.partnersRepository.update(id, { isActive: dto.isActive });
    this.logger.log(`Partner status updated: ID ${id} -> isActive: ${dto.isActive}`);
    return this.mapToDetailResponseDto(updated);
  }

  async delete(id: number): Promise<MessageResponseDto> {
    const existing = await this.partnersRepository.findById(id);
    if (!existing) {
      throw new NotFoundException(`Partner with ID ${id} not found`);
    }

    const vehiclesCount = existing._count?.vehicles ?? 0;
    if (vehiclesCount > 0) {
      throw new ConflictException(
        `Cannot delete partner '${existing.name}'. They currently have ${vehiclesCount} vehicle(s) registered. Deactivate the partner (set isActive = false) instead.`,
      );
    }

    await this.partnersRepository.delete(id);
    this.logger.log(`Partner deleted: ID ${id} (${existing.name})`);
    return new MessageResponseDto(`Partner '${existing.name}' deleted successfully`);
  }
}
