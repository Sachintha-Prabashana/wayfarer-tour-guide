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
import { DestinationsService } from './destinations.service.js';
import { Public, Roles } from '../../common/decorators/index.js';
import {
  CreateDestinationDto,
  UpdateDestinationDto,
  DestinationQueryDto,
} from './dto/requests/index.js';
import {
  DestinationResponseDto,
  DestinationDetailResponseDto,
  PaginatedDestinationsResponseDto,
  UploadImageResponseDto,
} from './dto/response/index.js';
import { MessageResponseDto } from '../users/dto/response/index.js';

@Controller('destinations')
export class DestinationsController {
  constructor(private readonly destinationsService: DestinationsService) {}

  @Public()
  @Get()
  async getAll(
    @Query() query: DestinationQueryDto,
  ): Promise<PaginatedDestinationsResponseDto> {
    return this.destinationsService.findAll(query);
  }

  @Public()
  @Get('featured')
  async getFeatured(
    @Query('limit', new ParseIntPipe({ optional: true })) limit?: number,
  ): Promise<DestinationResponseDto[]> {
    return this.destinationsService.findFeatured(limit || 6);
  }

  @Public()
  @Get(':slug')
  async getBySlug(@Param('slug') slug: string): Promise<DestinationDetailResponseDto> {
    return this.destinationsService.findBySlug(slug);
  }

  @Roles('ADMIN')
  @Post('upload-image')
  @UseInterceptors(FileInterceptor('image'))
  @HttpCode(HttpStatus.OK)
  async uploadImage(
    @UploadedFile() file: Express.Multer.File,
  ): Promise<UploadImageResponseDto> {
    return this.destinationsService.uploadDestinationImage(file);
  }

  @Roles('ADMIN')
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateDestinationDto): Promise<DestinationResponseDto> {
    return this.destinationsService.create(dto);
  }

  @Roles('ADMIN')
  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateDestinationDto,
  ): Promise<DestinationResponseDto> {
    return this.destinationsService.update(id, dto);
  }

  @Roles('ADMIN')
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async delete(@Param('id', ParseIntPipe) id: number): Promise<MessageResponseDto> {
    return this.destinationsService.delete(id);
  }
}
