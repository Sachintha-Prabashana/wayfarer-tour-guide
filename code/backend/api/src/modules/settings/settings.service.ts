import { Injectable, OnModuleInit } from '@nestjs/common';
import { SettingsRepository } from './settings.repository.js';
import { AgencyProfileDto, BookingPoliciesDto, DispatchRulesDto } from './dto/settings.dto.js';

@Injectable()
export class SettingsService implements OnModuleInit {
  constructor(private readonly repository: SettingsRepository) {}

  async onModuleInit() {
    await this.seedDefaultSettingsIfEmpty();
  }

  private async seedDefaultSettingsIfEmpty() {
    try {
      const existing = await this.repository.findByKey('agency_profile');
      if (!existing) {
        await this.repository.upsert('general', 'agency_profile', {
          companyName: 'Wayfarer Ceylon Private Ltd',
          tagline: 'Bespoke Sri Lankan Journeys & Chauffeured Travel',
          sltdaLicenseNo: 'SLTDA/SQA/PRO/01294',
          primaryPhone: '+94 77 123 4567',
          whatsappNumber: '+94 77 123 4567',
          inquiryEmail: 'concierge@wayfarer.lk',
          supportEmail: 'support@wayfarer.lk',
          officeAddress: 'Level 14, West Tower, World Trade Center, Colombo 01, Sri Lanka',
          businessHours: '24/7 Operations & Concierge Desk',
          instagramUrl: 'https://instagram.com/wayfarer_ceylon',
          tripAdvisorUrl: 'https://tripadvisor.com/wayfarer_ceylon',
        });

        await this.repository.upsert('operations', 'booking_policies', {
          depositPercentage: 20,
          quoteExpiryDays: 7,
          minAdvanceBookingHours: 24,
          taxPercentage: 18,
          tourismLevyPercentage: 1,
          defaultCurrency: 'USD',
          supportedCurrencies: ['USD', 'LKR', 'EUR', 'GBP', 'AUD'],
          freeCancellationDaysThreshold: 14,
        });

        await this.repository.upsert('operations', 'dispatch_rules', {
          vehicleRequestExpiryHours: 24,
          autoNotifyPartnersOnBooking: true,
          autoSendVoucherOnPayment: true,
          adminNotificationEmail: 'ops@wayfarer.lk',
        });
      }
    } catch (err) {
      // Avoid crash on boot if database is still running migration
      console.warn('System settings seed skipped or deferred:', err);
    }
  }

  async getAllSettings(): Promise<Record<string, any>> {
    const records = await this.repository.findAll();
    const result: Record<string, any> = {};
    for (const item of records) {
      result[item.key] = item.value;
    }
    return result;
  }

  async getPublicSettings() {
    const profile = await this.repository.findByKey('agency_profile');
    const policies = await this.repository.findByKey('booking_policies');
    return {
      agencyProfile: profile?.value || {},
      currencies: (policies?.value as any)?.supportedCurrencies || ['USD', 'LKR', 'EUR', 'GBP', 'AUD'],
      defaultCurrency: (policies?.value as any)?.defaultCurrency || 'USD',
    };
  }

  async updateSetting(key: string, group: string, value: any, updatedBy?: number) {
    return this.repository.upsert(group, key, value, updatedBy);
  }
}
