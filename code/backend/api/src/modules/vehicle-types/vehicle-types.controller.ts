import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UploadedFile,
  UseInterceptors,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import 'multer';
import { VehicleTypesService } from './vehicle-types.service.js';
import { Public, Roles } from '../../common/decorators/index.js';
import {
  CreateVehicleTypeDto,
  UpdateVehicleTypeDto,
  UpdateVehicleTypeStatusDto,
  VehicleTypeQueryDto,
} from './dto/requests/index.js';
import { PublicVehicleTypeResponseDto, AdminVehicleTypeResponseDto } from './dto/response/index.js';
import { MessageResponseDto } from '../users/dto/response/index.js';

@Controller('vehicle-types')
export class VehicleTypesController {
  constructor(private readonly vehicleTypesService: VehicleTypesService) {}

  // =========================================================================
  // 1. Static Routes (Must be declared BEFORE parameter routes like ':id')
  // =========================================================================

  @Public()
  @Get()
  async getPublicVehicleTypes(): Promise<PublicVehicleTypeResponseDto[]> {
    return this.vehicleTypesService.findActiveForPublic();
  }

  @Roles('ADMIN')
  @Get('admin/all')
  async getAllForAdmin(
    @Query() query: VehicleTypeQueryDto,
  ): Promise<AdminVehicleTypeResponseDto[]> {
    return this.vehicleTypesService.findAllForAdmin(query);
  }

  @Roles('ADMIN')
  @Post()
  @UseInterceptors(FileInterceptor('image'))
  @HttpCode(HttpStatus.CREATED)
  async createVehicleType(
    @Body() dto: CreateVehicleTypeDto,
    @UploadedFile() file?: Express.Multer.File,
  ): Promise<AdminVehicleTypeResponseDto> {
    return this.vehicleTypesService.create(dto, file);
  }

  // =========================================================================
  // 2. Dynamic Parameter Routes (':id')
  // =========================================================================

  @Public()
  @Get(':id')
  async getPublicVehicleTypeById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PublicVehicleTypeResponseDto> {
    return this.vehicleTypesService.findByIdPublic(id);
  }

  @Roles('ADMIN')
  @Patch(':id')
  @UseInterceptors(FileInterceptor('image'))
  async updateVehicleType(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateVehicleTypeDto,
    @UploadedFile() file?: Express.Multer.File,
  ): Promise<AdminVehicleTypeResponseDto> {
    return this.vehicleTypesService.update(id, dto, file);
  }

  @Roles('ADMIN')
  @Patch(':id/status')
  async updateVehicleTypeStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateVehicleTypeStatusDto,
  ): Promise<AdminVehicleTypeResponseDto> {
    return this.vehicleTypesService.updateStatus(id, dto);
  }

  @Roles('ADMIN')
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async deleteVehicleType(@Param('id', ParseIntPipe) id: number): Promise<MessageResponseDto> {
    return this.vehicleTypesService.delete(id);
  }
}
