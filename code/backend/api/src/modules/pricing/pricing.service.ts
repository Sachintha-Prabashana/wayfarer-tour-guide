import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import * as crypto from 'crypto';
import { PrismaService } from '../../core/database/prisma.service.js';
import { BookingType } from '../../common/enums/index.js';
import { CalculateQuoteDto } from './dto/calculate-quote.dto.js';
import { QuoteResponseDto, QuoteLineItem, QuoteBreakdown } from './dto/quote-response.dto.js';

@Injectable()
export class PricingService {
  private readonly logger = new Logger(PricingService.name);

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Generates a deterministic, server-authoritative quote for any booking type
   */
  async calculateQuote(dto: CalculateQuoteDto): Promise<QuoteResponseDto> {
    const adults = Math.max(1, dto.adultsCount || 1);
    const children = Math.max(0, dto.childrenCount || 0);
    const totalGuests = adults + children;

    const startDate = new Date(dto.startDate);
    if (isNaN(startDate.getTime())) {
      throw new BadRequestException('Invalid startDate provided');
    }

    if (dto.bookingType === BookingType.STANDARD_TOUR) {
      return this.calculateTourQuote(dto, startDate, adults, children, totalGuests);
    } else if (dto.bookingType === BookingType.VEHICLE_ONLY) {
      return this.calculateFleetQuote(dto, startDate, adults, children, totalGuests);
    } else {
      return this.calculateCustomQuote(dto, startDate, adults, children, totalGuests);
    }
  }

  /**
   * 1. Standard Tour Quote Calculation
   */
  private async calculateTourQuote(
    dto: CalculateQuoteDto,
    startDate: Date,
    adults: number,
    children: number,
    totalGuests: number,
  ): Promise<QuoteResponseDto> {
    if (!dto.tourId) {
      throw new BadRequestException('tourId is required for STANDARD_TOUR quotation');
    }

    const tour = await this.prisma.tour.findUnique({
      where: { id: dto.tourId },
    });

    if (!tour || tour.status !== 'PUBLISHED') {
      throw new NotFoundException(`Tour #${dto.tourId} not found or is inactive`);
    }

    const durationDays = Math.max(1, tour.durationDays || 1);
    const rawPrice = Number(tour.basePrice || 700);

    // Hotel Tier Pricing
    const isLuxury5Star = dto.hotelTier !== 'premium-4star' && dto.hotelTier !== 'standard-3star';
    const isPremium4Star = dto.hotelTier === 'premium-4star';
    const hotelTierDelta = isPremium4Star ? -Math.round(rawPrice * 0.15) : isLuxury5Star ? 0 : -Math.round(rawPrice * 0.25);
    const adultBasePricePerPerson = rawPrice + hotelTierDelta;

    // Vehicle Class Delta
    const isPradoUpgrade = dto.vehicleChoice === 'prado-suv';
    const vehicleUpgradePerPerson = isPradoUpgrade ? 85 : 0;

    const effectiveAdultRate = adultBasePricePerPerson + vehicleUpgradePerPerson;
    const childRate = Math.round(effectiveAdultRate * 0.6);

    const adultsTotalUSD = effectiveAdultRate * adults;
    const childrenTotalUSD = childRate * children;
    const baseTotalUSD = rawPrice * adults;

    // Addons
    let addonsTotalUSD = 0;
    const lineItems: QuoteLineItem[] = [
      {
        code: 'TOUR_ADULT_BASE',
        description: `${tour.title} (${adults} Adult${adults > 1 ? 's' : ''} × $${rawPrice})`,
        unitAmountUSD: rawPrice,
        quantity: adults,
        totalAmountUSD: baseTotalUSD,
      },
    ];

    if (hotelTierDelta !== 0) {
      lineItems.push({
        code: 'HOTEL_TIER_ADJUSTMENT',
        description: `Accommodation Tier: ${isPremium4Star ? '4★ Premium (-15%)' : '3★ Standard (-25%)'}`,
        unitAmountUSD: hotelTierDelta,
        quantity: adults,
        totalAmountUSD: hotelTierDelta * adults,
      });
    }

    if (vehicleUpgradePerPerson > 0) {
      lineItems.push({
        code: 'VEHICLE_CLASS_UPGRADE',
        description: 'Toyota Prado 4x4 Luxury SUV Upgrade',
        unitAmountUSD: vehicleUpgradePerPerson,
        quantity: adults,
        totalAmountUSD: vehicleUpgradePerPerson * adults,
      });
    }

    if (children > 0) {
      lineItems.push({
        code: 'CHILD_TRAVELER',
        description: `Child Traveler (${children} Child${children > 1 ? 'ren' : ''} @ 60% standard rate)`,
        unitAmountUSD: childRate,
        quantity: children,
        totalAmountUSD: childrenTotalUSD,
      });
    }

    // Process Addons
    if (dto.addons && dto.addons.length > 0) {
      for (const addon of dto.addons) {
        if (addon.code === 'CHILD_SEAT_ISOFIX') {
          const seatCost = 5 * durationDays * (addon.quantity || 1);
          addonsTotalUSD += seatCost;
          lineItems.push({
            code: 'CHILD_SEAT_ISOFIX',
            description: `ISOFIX Child Safety Seat (${durationDays} Days)`,
            unitAmountUSD: 5 * durationDays,
            quantity: addon.quantity || 1,
            totalAmountUSD: seatCost,
          });
        }
      }
    }

    const grandTotalUSD = adultsTotalUSD + childrenTotalUSD + addonsTotalUSD;
    const depositRequiredUSD = Math.round(grandTotalUSD * 0.3);

    const breakdown: QuoteBreakdown = {
      baseRateUSD: baseTotalUSD,
      vehicleUpgradeUSD: vehicleUpgradePerPerson * adults,
      hotelTierDeltaUSD: hotelTierDelta * adults,
      addonsUSD: addonsTotalUSD,
      childDiscountUSD: children > 0 ? (effectiveAdultRate - childRate) * children : 0,
      subtotalUSD: grandTotalUSD,
      taxesAndFeesUSD: 0,
      grandTotalUSD,
      depositRequiredUSD,
    };

    const notesSummary = [
      `Package: ${tour.title} (${durationDays} Days)`,
      `Hotel Tier: ${isLuxury5Star ? '5★ Luxury' : isPremium4Star ? '4★ Premium' : '3★ Standard'}`,
      `Vehicle: ${isPradoUpgrade ? 'Toyota Prado 4x4' : 'Toyota KDH VIP Van'}`,
      `Guests: ${adults} Adults${children > 0 ? `, ${children} Children` : ''}`,
      addonsTotalUSD > 0 ? 'Includes ISOFIX Child Seat' : null,
    ]
      .filter(Boolean)
      .join(' | ');

    return this.buildQuoteResponse(grandTotalUSD, durationDays, totalGuests, breakdown, lineItems, notesSummary);
  }

  /**
   * 2. Fleet Vehicle Charter Quote Calculation
   */
  private async calculateFleetQuote(
    dto: CalculateQuoteDto,
    startDate: Date,
    adults: number,
    children: number,
    totalGuests: number,
  ): Promise<QuoteResponseDto> {
    if (!dto.vehicleTypeId) {
      throw new BadRequestException('vehicleTypeId is required for VEHICLE_ONLY quotation');
    }

    const vehicleType = await this.prisma.vehicleType.findUnique({
      where: { id: dto.vehicleTypeId },
    });

    if (!vehicleType || !vehicleType.isActive) {
      throw new NotFoundException(`Vehicle Type #${dto.vehicleTypeId} not found or inactive`);
    }

    // Determine Duration
    let durationDays = 1;
    if (dto.endDate) {
      const endDate = new Date(dto.endDate);
      const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
      durationDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
    }

    // Calculate Daily Rate from capacity & vehicle name
    const dailyRateUSD = this.getVehicleDailyRate(vehicleType);
    const vehicleTotalUSD = dailyRateUSD * durationDays;

    let addonsTotalUSD = 0;
    const lineItems: QuoteLineItem[] = [
      {
        code: 'VEHICLE_CHARTER_BASE',
        description: `${vehicleType.name} Private Chauffeur Charter (${durationDays} Days × $${dailyRateUSD}/day)`,
        unitAmountUSD: dailyRateUSD,
        quantity: durationDays,
        totalAmountUSD: vehicleTotalUSD,
      },
    ];

    if (dto.addons && dto.addons.length > 0) {
      for (const addon of dto.addons) {
        if (addon.code === 'CHILD_SEAT_ISOFIX') {
          const seatCost = 5 * durationDays * (addon.quantity || 1);
          addonsTotalUSD += seatCost;
          lineItems.push({
            code: 'CHILD_SEAT_ISOFIX',
            description: `ISOFIX Child Safety Seat Add-on (${durationDays} Days)`,
            unitAmountUSD: 5 * durationDays,
            quantity: addon.quantity || 1,
            totalAmountUSD: seatCost,
          });
        }
      }
    }

    const grandTotalUSD = vehicleTotalUSD + addonsTotalUSD;
    const depositRequiredUSD = Math.round(grandTotalUSD * 0.3);

    const breakdown: QuoteBreakdown = {
      baseRateUSD: vehicleTotalUSD,
      vehicleUpgradeUSD: 0,
      hotelTierDeltaUSD: 0,
      addonsUSD: addonsTotalUSD,
      childDiscountUSD: 0,
      subtotalUSD: grandTotalUSD,
      taxesAndFeesUSD: 0,
      grandTotalUSD,
      depositRequiredUSD,
    };

    const notesSummary = [
      `Service: Private Chauffeur Charter`,
      `Vehicle: ${vehicleType.name}`,
      `Duration: ${durationDays} Days`,
      `Guests: ${adults} Adults${children > 0 ? `, ${children} Children` : ''}`,
      addonsTotalUSD > 0 ? 'Includes ISOFIX Child Seat' : null,
    ]
      .filter(Boolean)
      .join(' | ');

    return this.buildQuoteResponse(grandTotalUSD, durationDays, totalGuests, breakdown, lineItems, notesSummary);
  }

  /**
   * 3. Custom Tour Baseline Quote Calculation
   */
  private async calculateCustomQuote(
    dto: CalculateQuoteDto,
    startDate: Date,
    adults: number,
    children: number,
    totalGuests: number,
  ): Promise<QuoteResponseDto> {
    let durationDays = 1;
    if (dto.endDate) {
      const endDate = new Date(dto.endDate);
      const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
      durationDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
    }

    // Baseline custom pricing estimate: $140 per adult/day, $85 per child/day
    const adultRatePerDay = 140;
    const childRatePerDay = 85;
    const grandTotalUSD = (adultRatePerDay * adults + childRatePerDay * children) * durationDays;
    const depositRequiredUSD = Math.round(grandTotalUSD * 0.3);

    const breakdown: QuoteBreakdown = {
      baseRateUSD: grandTotalUSD,
      vehicleUpgradeUSD: 0,
      hotelTierDeltaUSD: 0,
      addonsUSD: 0,
      childDiscountUSD: 0,
      subtotalUSD: grandTotalUSD,
      taxesAndFeesUSD: 0,
      grandTotalUSD,
      depositRequiredUSD,
    };

    const lineItems: QuoteLineItem[] = [
      {
        code: 'CUSTOM_ITINERARY_ESTIMATE',
        description: `Custom Curated Sri Lanka Itinerary (${durationDays} Days for ${totalGuests} Guests)`,
        unitAmountUSD: Math.round(grandTotalUSD / durationDays),
        quantity: durationDays,
        totalAmountUSD: grandTotalUSD,
      },
    ];

    const notesSummary = `Custom Curated Tour Estimate: ${durationDays} Days for ${totalGuests} Guests. Final quote confirmed by travel specialist.`;

    return this.buildQuoteResponse(grandTotalUSD, durationDays, totalGuests, breakdown, lineItems, notesSummary);
  }

  /**
   * Resolves vehicle daily rate in USD based on capacity & category name
   */
  private getVehicleDailyRate(vt: { name: string; capacity: number }): number {
    const lower = vt.name.toLowerCase();
    if (lower.includes('luxury') || lower.includes('prado') || lower.includes('lexus') || lower.includes('safari')) {
      return 115;
    }
    if (lower.includes('van') || lower.includes('kdh') || lower.includes('hiace') || vt.capacity >= 7) {
      return 145;
    }
    if (lower.includes('bus') || lower.includes('coach') || vt.capacity >= 14) {
      return 220;
    }
    if (lower.includes('sedan') || lower.includes('prius') || lower.includes('premio')) {
      return 85;
    }
    return Math.max(75, Math.round(55 + vt.capacity * 10));
  }

  /**
   * Wraps calculation result in structured response with security token
   */
  private buildQuoteResponse(
    grandTotalUSD: number,
    durationDays: number,
    totalGuests: number,
    breakdown: QuoteBreakdown,
    lineItems: QuoteLineItem[],
    notesSummary: string,
  ): QuoteResponseDto {
    const quoteToken = `qte_${crypto.randomBytes(8).toString('hex')}`;
    const expiresAt = new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(); // 2 hours validity

    return new QuoteResponseDto({
      success: true,
      quoteToken,
      expiresAt,
      currency: 'USD',
      exchangeRate: 1.0,
      durationDays,
      totalGuests,
      breakdown,
      lineItems,
      notesSummary,
    });
  }
}
