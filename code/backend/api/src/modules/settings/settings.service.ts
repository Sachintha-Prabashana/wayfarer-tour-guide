import { Injectable } from '@nestjs/common';
import { SettingsRepository } from './settings.repository.js';

@Injectable()
export class SettingsService {
  constructor(private readonly repository: SettingsRepository) {}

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
