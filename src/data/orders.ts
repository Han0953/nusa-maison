import type { Order } from '@/lib/types';

export const SEED_ORDERS: Order[] = [
  {
    id: 'ord-sample-0001',
    orderNumber: 'NM-2026-0001',
    isDemoSample: true,
    status: 'confirmed',
    currency: 'IDR',
    customer: {
      fullName: 'Pelanggan Sampel Demo',
      email: 'sampel@nusamaison.demo',
      phone: '+62 812 0000 0001',
      addressLine: 'Jl. Kemang Selatan VIII No. 14',
      city: 'Jakarta Selatan',
      postalCode: '12730',
      country: 'Indonesia',
    },
    deliveryTier: 'standard_insured',
    giftPackaging: true,
    giftNote: 'Sampel catatan kartu ucapan kemasan kado linen.',
    paymentMethod: 'qris_va_simulation',
    promoCode: 'ATELIER10',
    subtotal: { idr: 6850000, usd: 440 },
    discount: { idr: 685000, usd: 44 },
    shippingCost: { idr: 0, usd: 0 },
    total: { idr: 6165000, usd: 396 },
    items: [
      {
        productId: 'prod-soga-beskap',
        sku: 'NM-OUT-01-SOG-M',
        name: {
          id: 'Mantel Beskap Soga',
          en: 'Soga Structured Beskap Coat',
        },
        colorLabel: { id: 'Tanah Soga', en: 'Soga Earth' },
        size: 'M',
        quantity: 1,
        unitPrice: { idr: 6850000, usd: 440 },
        thumbnailSrc: '/images/products/soga-beskap-coat-01.webp',
      },
    ],
    createdAt: '2026-11-25T08:30:00Z',
  },
];
