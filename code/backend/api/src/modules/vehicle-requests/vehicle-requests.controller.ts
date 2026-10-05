import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { VehicleRequestsService } from './vehicle-requests.service.js';
import { Public, Roles } from '../../common/decorators/index.js';
import {
  CreateVehicleRequestDto,
  RespondVehicleRequestDto,
} from './dto/requests/index.js';
import {
  VehicleRequestPublicDetailResponseDto,
  VehicleRequestAdminResponseDto,
} from './dto/response/index.js';

@Controller('vehicle-requests')
export class VehicleRequestsController {
  constructor(private readonly vehicleRequestsService: VehicleRequestsService) {}

  // ==============================================================
  // 1. PUBLIC TOKEN-PROTECTED ENDPOINTS (@Public)
  // ==============================================================

  /**
   * Partner inspects trip details via token link from WhatsApp
   */
  @Public()
  @Get('verify/:token')
  async verifyToken(
    @Param('token') token: string,
  ): Promise<VehicleRequestPublicDetailResponseDto> {
    return this.vehicleRequestsService.verifyToken(token);
  }

  /**
   * Partner submits ACCEPT or DECLINE decision
   */
  @Public()
  @Patch('respond/:token')
  async respondToRequest(
    @Param('token') token: string,
    @Body() dto: RespondVehicleRequestDto,
  ) {
    return this.vehicleRequestsService.respondToRequest(token, dto);
  }

  // ==============================================================
  // 2. ADMIN OPERATIONS ENDPOINTS (@Roles('ADMIN'))
  // ==============================================================

  /**
   * Admin creates a new vehicle sourcing request and receives WhatsApp link
   */
  @Roles('ADMIN')
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createRequest(
    @Body() dto: CreateVehicleRequestDto,
  ): Promise<VehicleRequestAdminResponseDto> {
    return this.vehicleRequestsService.createRequest(dto);
  }

  /**
   * Admin views all sourcing requests for a specific booking
   */
  @Roles('ADMIN')
  @Get('booking/:bookingId')
  async getRequestsByBooking(
    @Param('bookingId', ParseIntPipe) bookingId: number,
  ): Promise<VehicleRequestAdminResponseDto[]> {
    return this.vehicleRequestsService.findByBookingIdAdmin(bookingId);
  }

  /**
   * Admin manually cancels a pending vehicle request
   */
  @Roles('ADMIN')
  @Delete(':id')
  async cancelRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<VehicleRequestAdminResponseDto> {
    return this.vehicleRequestsService.cancelRequestByAdmin(id);
  }
}
