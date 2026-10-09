import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { PricingService } from './pricing.service.js';
import { Public } from '../../common/decorators/index.js';
import { CalculateQuoteDto } from './dto/calculate-quote.dto.js';
import { QuoteResponseDto } from './dto/quote-response.dto.js';

@Controller('pricing')
export class PricingController {
  constructor(private readonly pricingService: PricingService) {}

  @Public()
  @Post('calculate-quote')
  @HttpCode(HttpStatus.OK)
  async calculateQuote(@Body() dto: CalculateQuoteDto): Promise<QuoteResponseDto> {
    return this.pricingService.calculateQuote(dto);
  }
}
