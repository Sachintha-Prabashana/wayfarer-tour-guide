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
import { ReviewsService } from './reviews.service.js';
import { Public, Roles } from '../../common/decorators/index.js';
import {
  CreateReviewDto,
  AdminReplyDto,
  UpdateReviewStatusDto,
  ToggleFeaturedDto,
} from './dto/create-review.dto.js';
import { ReviewQueryDto } from './dto/review-query.dto.js';

@Controller()
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  // =========================================================================
  // Public Client Endpoints
  // =========================================================================

  @Public()
  @Get('tours/:tourId/reviews')
  async getTourReviewsPublic(
    @Param('tourId', ParseIntPipe) tourId: number,
    @Query() query: ReviewQueryDto,
  ) {
    return this.reviewsService.getTourReviewsPublic(tourId, query);
  }

  @Public()
  @Get('reviews/featured')
  async getFeaturedPublic(
    @Query('limit', new ParseIntPipe({ optional: true })) limit?: number,
  ) {
    return this.reviewsService.getFeaturedPublic(limit || 6);
  }

  @Public()
  @Post('tours/:tourId/reviews')
  @UseInterceptors(FilesInterceptor('images', 5))
  @HttpCode(HttpStatus.CREATED)
  async submitReview(
    @Param('tourId', ParseIntPipe) tourId: number,
    @Body() body: CreateReviewDto,
    @UploadedFiles() files?: Express.Multer.File[],
  ) {
    return this.reviewsService.submitReview({ ...body, tourId }, files);
  }

  // =========================================================================
  // Admin Moderation Endpoints
  // =========================================================================

  @Roles('ADMIN')
  @Get('admin/reviews')
  async getAdminReviews(@Query() query: ReviewQueryDto) {
    return this.reviewsService.getAdminReviews(query);
  }

  @Roles('ADMIN')
  @Get('admin/reviews/stats')
  async getAdminCounters() {
    return this.reviewsService.getAdminCounters();
  }

  @Roles('ADMIN')
  @Patch('admin/reviews/:id/status')
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateReviewStatusDto,
  ) {
    return this.reviewsService.updateStatus(id, body.status);
  }

  @Roles('ADMIN')
  @Patch('admin/reviews/:id/feature')
  async toggleFeatured(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: ToggleFeaturedDto,
  ) {
    return this.reviewsService.toggleFeatured(id, body.isFeatured ?? true);
  }

  @Roles('ADMIN')
  @Post('admin/reviews/:id/reply')
  async submitAdminReply(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: AdminReplyDto,
  ) {
    return this.reviewsService.submitAdminReply(id, body.reply);
  }

  @Roles('ADMIN')
  @Delete('admin/reviews/:id')
  async deleteReview(@Param('id', ParseIntPipe) id: number) {
    return this.reviewsService.deleteReview(id);
  }
}
