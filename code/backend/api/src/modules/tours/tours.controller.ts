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
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import 'multer';
import { ToursService } from './tours.service.js';
import { Public, Roles } from '../../common/decorators/index.js';
import {
  CreateTourDto,
  UpdateTourDto,
  UpdateTourStatusDto,
  TourQueryDto,
} from './dto/requests/index.js';
import {
  TourResponseDto,
  TourDetailResponseDto,
  AdminTourResponseDto,
  PaginatedToursResponseDto,
} from './dto/response/index.js';
import { MessageResponseDto } from '../users/dto/response/index.js';

@Controller('tours')
export class ToursController {
  constructor(private readonly toursService: ToursService) {}

  // =========================================================================
  // 1. Static Routes (Declared first to avoid parameter collision)
  // =========================================================================

  @Public()
  @Get()
  async getPublicTours(@Query() query: TourQueryDto): Promise<PaginatedToursResponseDto> {
    return this.toursService.findAllPublic(query);
  }

  @Public()
  @Get('featured')
  async getFeaturedTours(
    @Query('limit', new ParseIntPipe({ optional: true })) limit?: number,
  ): Promise<TourResponseDto[]> {
    return this.toursService.findFeaturedPublic(limit || 6);
  }

  @Roles('ADMIN')
  @Get('admin/all')
  async getAllForAdmin(@Query() query: TourQueryDto): Promise<PaginatedToursResponseDto> {
    return this.toursService.findAllAdmin(query);
  }

  @Roles('ADMIN')
  @Get('admin/:id')
  async getByIdForAdmin(@Param('id', ParseIntPipe) id: number): Promise<AdminTourResponseDto> {
    return this.toursService.findByIdAdmin(id);
  }

  @Roles('ADMIN')
  @Post()
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'coverImage', maxCount: 1 },
      { name: 'galleryImages', maxCount: 10 },
    ]),
  )
  @HttpCode(HttpStatus.CREATED)
  async createTour(
    @Body() dto: CreateTourDto,
    @UploadedFiles()
    files?: {
      coverImage?: Express.Multer.File[];
      galleryImages?: Express.Multer.File[];
    },
  ): Promise<AdminTourResponseDto> {
    const coverFile = files?.coverImage?.[0];
    const galleryFiles = files?.galleryImages;
    return this.toursService.create(dto, coverFile, galleryFiles);
  }

  // =========================================================================
  // 2. Dynamic Routes (':slug' / ':id')
  // =========================================================================

  @Public()
  @Get(':slug')
  async getTourBySlug(@Param('slug') slug: string): Promise<TourDetailResponseDto> {
    return this.toursService.findBySlugPublic(slug);
  }

  @Roles('ADMIN')
  @Patch(':id')
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'coverImage', maxCount: 1 },
      { name: 'galleryImages', maxCount: 10 },
    ]),
  )
  async updateTour(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTourDto,
    @UploadedFiles()
    files?: {
      coverImage?: Express.Multer.File[];
      galleryImages?: Express.Multer.File[];
    },
  ): Promise<AdminTourResponseDto> {
    const coverFile = files?.coverImage?.[0];
    const galleryFiles = files?.galleryImages;
    return this.toursService.update(id, dto, coverFile, galleryFiles);
  }

  @Roles('ADMIN')
  @Patch(':id/publish')
  async updateTourStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTourStatusDto,
  ): Promise<AdminTourResponseDto> {
    return this.toursService.updateStatus(id, dto);
  }

  @Roles('ADMIN')
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async deleteTour(@Param('id', ParseIntPipe) id: number): Promise<MessageResponseDto> {
    return this.toursService.delete(id);
  }
}
