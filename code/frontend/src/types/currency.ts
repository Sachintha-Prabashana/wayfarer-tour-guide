export type CurrencyCode =
  | 'USD'
  | 'GBP'
  | 'EUR'
  | 'AUD'
  | 'CAD'
  | 'INR'
  | 'AED'
  | 'SGD'
  | 'CHF'
  | 'LKR'

export interface CountryConfig {
  code: string
  name: string
  currency: CurrencyCode
  symbol: string
  flag: string
  locale: string
}

export interface CurrencyState {
  currentCountry: CountryConfig
  currentCurrency: CurrencyCode
  rates: Record<CurrencyCode, number>
  isLoading: boolean
  lastUpdated: number | null
  setCountry: (countryCode: string) => void
  setCurrency: (currency: CurrencyCode) => void
  convertPrice: (usdAmount: number) => number
  formatPrice: (usdAmount: number, options?: { showCode?: boolean; round?: boolean }) => string
}
