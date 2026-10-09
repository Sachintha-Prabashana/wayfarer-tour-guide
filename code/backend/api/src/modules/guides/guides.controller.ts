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
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import 'multer';
import { GuidesService } from './guides.service.js';
import { Roles, Public } from '../../common/decorators/index.js';
import {
  CreateGuideDto,
  UpdateGuideDto,
  UpdateGuideStatusDto,
  GuideQueryDto,
  AvailableGuideQueryDto,
  PublicGuideQueryDto,
} from './dto/requests/index.js';
import {
  GuideResponseDto,
  GuideDetailResponseDto,
  PaginatedGuidesResponseDto,
} from './dto/response/index.js';
import { UploadImageResponseDto } from '../destinations/dto/response/index.js';
import { MessageResponseDto } from '../users/dto/response/index.js';

@Roles('ADMIN')
@Controller('guides')
export class GuidesController {
  constructor(private readonly guidesService: GuidesService) {}

  // 1. Static & Public Routes First
  @Public()
  @Get('public')
  async getPublicGuides(@Query() query: PublicGuideQueryDto) {
    return this.guidesService.findPublic(query);
  }

  @Get()
  async getAll(@Query() query: GuideQueryDto): Promise<PaginatedGuidesResponseDto> {
    return this.guidesService.findAll(query);
  }

  @Get('available')
  async getAvailable(@Query() query: AvailableGuideQueryDto): Promise<GuideResponseDto[]> {
    return this.guidesService.findAvailable(query);
  }

  @Post('upload-avatar')
  @UseInterceptors(FileInterceptor('avatar'))
  @HttpCode(HttpStatus.OK)
  async uploadAvatar(
    @UploadedFile() file: Express.Multer.File,
  ): Promise<UploadImageResponseDto> {
    return this.guidesService.uploadAvatar(file);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateGuideDto): Promise<GuideDetailResponseDto> {
    return this.guidesService.create(dto);
  }

  // 2. Dynamic Param Routes (:id)
  @Get(':id')
  async getById(@Param('id', ParseIntPipe) id: number): Promise<GuideDetailResponseDto> {
    return this.guidesService.findById(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateGuideDto,
  ): Promise<GuideDetailResponseDto> {
    return this.guidesService.update(id, dto);
  }

  @Patch(':id/status')
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateGuideStatusDto,
  ): Promise<GuideDetailResponseDto> {
    return this.guidesService.updateStatus(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async delete(@Param('id', ParseIntPipe) id: number): Promise<MessageResponseDto> {
    return this.guidesService.delete(id);
  }
}
