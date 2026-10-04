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
import { DriversService } from './drivers.service.js';
import { Roles } from '../../common/decorators/index.js';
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

@Roles('ADMIN')
@Controller('drivers')
export class DriversController {
  constructor(private readonly driversService: DriversService) {}

  // 1. Static Routes First
  @Get()
  async getAll(@Query() query: DriverQueryDto): Promise<PaginatedDriversResponseDto> {
    return this.driversService.findAll(query);
  }

  @Get('available')
  async getAvailable(@Query() query: AvailableDriverQueryDto): Promise<DriverResponseDto[]> {
    return this.driversService.findAvailable(query);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateDriverDto): Promise<DriverDetailResponseDto> {
    return this.driversService.create(dto);
  }

  // 2. Dynamic Param Routes (:id)
  @Get(':id')
  async getById(@Param('id', ParseIntPipe) id: number): Promise<DriverDetailResponseDto> {
    return this.driversService.findById(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateDriverDto,
  ): Promise<DriverDetailResponseDto> {
    return this.driversService.update(id, dto);
  }

  @Patch(':id/status')
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateDriverStatusDto,
  ): Promise<DriverDetailResponseDto> {
    return this.driversService.updateStatus(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async delete(@Param('id', ParseIntPipe) id: number): Promise<MessageResponseDto> {
    return this.driversService.delete(id);
  }
}
