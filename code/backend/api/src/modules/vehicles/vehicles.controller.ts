import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UploadedFiles,
  UseInterceptors,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import 'multer';
import { VehiclesService } from './vehicles.service.js';
import { Roles } from '../../common/decorators/index.js';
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

@Roles('ADMIN')
@Controller('vehicles')
export class VehiclesController {
  constructor(private readonly vehiclesService: VehiclesService) {}

  // 1. Static Routes First
  @Get()
  async getAll(@Query() query: VehicleQueryDto): Promise<PaginatedVehiclesResponseDto> {
    return this.vehiclesService.findAll(query);
  }

  @Get('available')
  async getAvailable(@Query() query: AvailableVehicleQueryDto): Promise<VehicleResponseDto[]> {
    return this.vehiclesService.findAvailable(query);
  }

  @Post()
  @UseInterceptors(FilesInterceptor('images', 10))
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() dto: CreateVehicleDto,
    @UploadedFiles() files?: Express.Multer.File[],
  ): Promise<VehicleDetailResponseDto> {
    return this.vehiclesService.create(dto, files);
  }

  // 2. Dynamic Param Routes (:id)
  @Get(':id')
  async getById(@Param('id', ParseIntPipe) id: number): Promise<VehicleDetailResponseDto> {
    return this.vehiclesService.findById(id);
  }

  @Patch(':id')
  @UseInterceptors(FilesInterceptor('images', 10))
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateVehicleDto,
    @UploadedFiles() files?: Express.Multer.File[],
  ): Promise<VehicleDetailResponseDto> {
    return this.vehiclesService.update(id, dto, files);
  }

  @Patch(':id/status')
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateVehicleStatusDto,
  ): Promise<VehicleDetailResponseDto> {
    return this.vehiclesService.updateStatus(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async delete(@Param('id', ParseIntPipe) id: number): Promise<MessageResponseDto> {
    return this.vehiclesService.delete(id);
  }
}
