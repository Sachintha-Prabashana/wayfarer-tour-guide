import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { PartnersService } from './partners.service.js';
import { Roles } from '../../common/decorators/index.js';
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

@Roles('ADMIN')
@Controller('partners')
export class PartnersController {
  constructor(private readonly partnersService: PartnersService) {}

  // 1. Static Routes First
  @Get()
  async getAll(@Query() query: PartnerQueryDto): Promise<PaginatedPartnersResponseDto> {
    return this.partnersService.findAll(query);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreatePartnerDto): Promise<PartnerDetailResponseDto> {
    return this.partnersService.create(dto);
  }

  // 2. Dynamic Param Routes (:id)
  @Get(':id')
  async getById(@Param('id', ParseIntPipe) id: number): Promise<PartnerDetailResponseDto> {
    return this.partnersService.findById(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePartnerDto,
  ): Promise<PartnerDetailResponseDto> {
    return this.partnersService.update(id, dto);
  }

  @Patch(':id/status')
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePartnerStatusDto,
  ): Promise<PartnerDetailResponseDto> {
    return this.partnersService.updateStatus(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async delete(@Param('id', ParseIntPipe) id: number): Promise<MessageResponseDto> {
    return this.partnersService.delete(id);
  }
}
