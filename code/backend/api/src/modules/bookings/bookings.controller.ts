import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { BookingsService } from './bookings.service.js';
import { Public, Roles, CurrentUser, OptionalAuth } from '../../common/decorators/index.js';
import {
  CreateBookingDto,
  AdminQuoteBookingDto,
  AdminAssignFleetDto,
  AdminUpdateBookingStatusDto,
  BookingQueryDto,
  GuestLookupQueryDto,
  GuestCancelBookingDto,
} from './dto/requests/index.js';
import {
  BookingResponseDto,
  BookingDetailResponseDto,
  PaginatedBookingsResponseDto,
} from './dto/response/index.js';

@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  // ==========================================
  // 1. Static & Public / Tourist Routes First
  // ==========================================

  @OptionalAuth()
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() dto: CreateBookingDto,
    @CurrentUser() user?: any,
  ): Promise<BookingDetailResponseDto> {
    return this.bookingsService.create(dto, user);
  }

  @Public()
  @Get('lookup')
  async lookupGuest(@Query() query: GuestLookupQueryDto): Promise<BookingDetailResponseDto> {
    return this.bookingsService.lookupGuestBooking(query);
  }

  @Public()
  @Patch('guest-cancel')
  async cancelByGuest(@Body() dto: GuestCancelBookingDto): Promise<BookingDetailResponseDto> {
    return this.bookingsService.cancelByGuest(dto);
  }

  @Get('my-bookings')
  async getMyBookings(@CurrentUser('id') userId: number): Promise<BookingResponseDto[]> {
    return this.bookingsService.findMyBookings(userId);
  }

  // ==========================================
  // 2. Admin Operations Routes
  // ==========================================

  @Roles('ADMIN')
  @Get('admin/all')
  async getAllAdmin(@Query() query: BookingQueryDto): Promise<PaginatedBookingsResponseDto> {
    return this.bookingsService.findAllAdmin(query);
  }

  @Roles('ADMIN')
  @Get('admin/:id')
  async getByIdAdmin(@Param('id', ParseIntPipe) id: number): Promise<BookingDetailResponseDto> {
    return this.bookingsService.findByIdAdmin(id);
  }

  @Roles('ADMIN')
  @Patch('admin/:id/quote')
  async quoteBooking(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: AdminQuoteBookingDto,
  ): Promise<BookingDetailResponseDto> {
    return this.bookingsService.quoteBooking(id, dto);
  }

  @Roles('ADMIN')
  @Patch('admin/:id/confirm')
  async confirmBooking(@Param('id', ParseIntPipe) id: number): Promise<BookingDetailResponseDto> {
    return this.bookingsService.confirmBooking(id);
  }

  @Roles('ADMIN')
  @Patch('admin/:id/assign-fleet')
  async assignFleet(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: AdminAssignFleetDto,
  ): Promise<BookingDetailResponseDto> {
    return this.bookingsService.assignFleet(id, dto);
  }

  @Roles('ADMIN')
  @Patch('admin/:id/status')
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: AdminUpdateBookingStatusDto,
  ): Promise<BookingDetailResponseDto> {
    return this.bookingsService.updateStatus(id, dto);
  }

  // ==========================================
  // 3. Dynamic Param Routes (:id)
  // ==========================================

  @Patch(':id/cancel')
  async cancelByTourist(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') userId: number,
  ): Promise<BookingDetailResponseDto> {
    return this.bookingsService.cancelByTourist(id, userId);
  }
}
