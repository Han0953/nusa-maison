import type { StoreSettings } from '@/lib/types';

export const SEED_SETTINGS: StoreSettings = {
  defaultCurrency: 'IDR',
  idrPerUsd: 15600,
  freeShippingThreshold: { idr: 4500000, usd: 290 },
  standardRate: { idr: 150000, usd: 10 },
  expressRate: { idr: 350000, usd: 22 },
  conciergeWhatsapp: '',
  themePreference: 'system',
};
