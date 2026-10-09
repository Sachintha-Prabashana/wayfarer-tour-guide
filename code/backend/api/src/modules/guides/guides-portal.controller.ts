import {
  Controller,
  Get,
  Patch,
  Post,
  Body,
  Param,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { GuidesService } from './guides.service.js';
import { Roles, CurrentUser } from '../../common/decorators/index.js';
import {
  UpdateMyGuideProfileDto,
  GuideTripActionDto,
} from './dto/requests/index.js';
import {
  GuideAssignmentItemDto,
  GuidePortalProfileDto,
} from './dto/response/index.js';

@Roles('GUIDE', 'ADMIN')
@Controller('guides/portal')
export class GuidesPortalController {
  constructor(private readonly guidesService: GuidesService) {}

  @Get('me')
  async getMyProfile(@CurrentUser('id') userId: number): Promise<GuidePortalProfileDto> {
    return this.guidesService.getMyProfile(userId);
  }

  @Patch('me')
  async updateMyProfile(
    @CurrentUser('id') userId: number,
    @Body() dto: UpdateMyGuideProfileDto,
  ): Promise<GuidePortalProfileDto> {
    return this.guidesService.updateMyProfile(userId, dto);
  }

  @Get('assignments')
  async getMyAssignments(
    @CurrentUser('id') userId: number,
    @Query('status') status?: string,
  ): Promise<GuideAssignmentItemDto[]> {
    return this.guidesService.getMyAssignments(userId, status);
  }

  @Get('assignments/:id')
  async getMyAssignmentDetail(
    @CurrentUser('id') userId: number,
    @Param('id', ParseIntPipe) bookingId: number,
  ): Promise<GuideAssignmentItemDto> {
    return this.guidesService.getMyAssignmentDetail(userId, bookingId);
  }

  @Post('assignments/:id/action')
  @HttpCode(HttpStatus.OK)
  async handleTripAction(
    @CurrentUser('id') userId: number,
    @Param('id', ParseIntPipe) bookingId: number,
    @Body() dto: GuideTripActionDto,
  ): Promise<GuideAssignmentItemDto> {
    return this.guidesService.handleTripAction(userId, bookingId, dto);
  }
}
