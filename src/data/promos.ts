import type { PromoCode } from '@/lib/types';

export const SEED_PROMOS: PromoCode[] = [
  {
    code: 'ATELIER10',
    type: 'percentage',
    value: 10,
    minSubtotalIdr: 0,
    active: true,
    description: {
      id: 'Potongan 10% untuk pengenalan arsip musim ini.',
      en: '10% introductory reduction for the seasonal archive.',
    },
  },
  {
    code: 'SOGA500',
    type: 'fixed',
    value: 500000,
    minSubtotalIdr: 5000000,
    active: false,
    description: {
      id: 'Potongan Rp 500.000 dengan minimal belanja Rp 5.000.000 (nonaktif bawaan).',
      en: 'Rp 500,000 reduction on orders above Rp 5,000,000 (inactive by default).',
    },
  },
];
