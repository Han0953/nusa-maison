import { z } from 'zod';

export function isSafeHref(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) {
    return !trimmed.startsWith('//');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isWebpAssetPath(value: string): boolean {
  return /^\/images\/[a-zA-Z0-9/_-]+\.webp$/.test(value.trim());
}

export const localizedTextSchema = z.object({
  id: z.string().trim().min(1, 'Teks Bahasa Indonesia wajib diisi'),
  en: z.string().trim().min(1, 'English text is required'),
});

export const moneyAmountSchema = z.object({
  idr: z.number().int().min(0),
  usd: z.number().int().min(0),
});

export const safeHrefSchema = z
  .string()
  .trim()
  .refine(isSafeHref, 'Tautan harus berupa jalur relatif / atau URL https://');

export const webpPathSchema = z
  .string()
  .trim()
  .refine(isWebpAssetPath, 'Jalur gambar harus berupa file .webp di dalam /images/');

export const loginSchema = z.object({
  email: z.string().trim().email('Format email tidak valid'),
  password: z.string().min(1, 'Kata sandi wajib diisi'),
});

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, 'Nama lengkap minimal 2 karakter').max(100),
  email: z.string().trim().email('Alamat email tidak valid'),
  phone: z
    .string()
    .trim()
    .regex(/^[+0-9\s()-]{8,20}$/, 'Nomor telepon harus 8 sampai 20 digit'),
  addressLine: z.string().trim().min(6, 'Alamat lengkap minimal 6 karakter').max(220),
  city: z.string().trim().min(2, 'Kota wajib diisi').max(80),
  postalCode: z.string().trim().min(3, 'Kode pos minimal 3 karakter').max(16),
  country: z.string().trim().min(2, 'Negara wajib diisi').max(80),
  deliveryTier: z.enum(['standard_insured', 'express_white_glove']),
  giftPackaging: z.boolean(),
  giftNote: z.string().trim().max(160, 'Catatan kartu ucapan maksimal 160 karakter').optional(),
  paymentMethod: z.enum(['card_simulation', 'qris_va_simulation', 'concierge_whatsapp']),
});

export const productVariantSchema = z.object({
  sku: z.string().trim().min(3).max(40),
  colorCode: z.string().trim().min(1),
  size: z.enum(['XS', 'S', 'M', 'L', 'XL', 'OS']),
  stock: z.number().int().min(0).max(9999),
});

export const productColorwaySchema = z.object({
  code: z.string().trim().min(1),
  label: localizedTextSchema,
  hex: z.string().trim().regex(/^#[0-9A-Fa-f]{6}$/, 'Format warna hex harus #RRGGBB'),
  mediaIds: z.array(z.string().trim().min(1)).min(1),
});

export const productEditorSchema = z.object({
  id: z.string().trim().min(1),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/, 'Slug hanya boleh huruf kecil, angka, dan tanda hubung'),
  skuPrefix: z.string().trim().min(2).max(24),
  name: localizedTextSchema,
  subtitle: localizedTextSchema,
  category: z.enum(['outerwear', 'tailoring-tops', 'trousers', 'leather-objects']),
  collectionTag: z.string().trim().min(2).max(40),
  materialTags: z
    .array(
      z.enum([
        'lurik-atbm',
        'sutra-alam',
        'linen-wol',
        'katun-poplin',
        'wol-katun',
        'katun-twill',
        'kulit-nabati',
      ])
    )
    .min(1),
  price: moneyAmountSchema,
  status: z.enum(['published', 'draft', 'archived']),
  featured: z.boolean(),
  description: localizedTextSchema,
  composition: localizedTextSchema,
  careInstructions: localizedTextSchema,
  originNote: localizedTextSchema,
  modelFitNote: localizedTextSchema,
  colorways: z.array(productColorwaySchema).min(1),
  variants: z.array(productVariantSchema).min(1),
  pairedProductIds: z.array(z.string()).max(3),
});

export const cmsHomepageSchema = z.object({
  announcementBar: z.object({
    enabled: z.boolean(),
    text: localizedTextSchema,
    href: z
      .string()
      .trim()
      .optional()
      .refine((v) => !v || isSafeHref(v), 'Tautan pengumuman tidak valid'),
  }),
  hero: z.object({
    seasonLabel: localizedTextSchema,
    headline: localizedTextSchema,
    subheadline: localizedTextSchema,
    ctaLabel: localizedTextSchema,
    ctaHref: safeHrefSchema,
    desktopImageSrc: webpPathSchema,
    mobileImageSrc: webpPathSchema,
  }),
  provenanceAct: z.object({
    title: localizedTextSchema,
    body: localizedTextSchema,
    materialCaption: localizedTextSchema,
    imageSrc: webpPathSchema,
  }),
  collectionAct: z.object({
    title: localizedTextSchema,
    body: localizedTextSchema,
  }),
  silhouetteAct: z.object({
    title: localizedTextSchema,
    plateIds: z.array(z.string().min(1)).min(1).max(4),
  }),
  atelierClose: z.object({
    title: localizedTextSchema,
    body: localizedTextSchema,
    ctaLabel: localizedTextSchema,
    ctaHref: safeHrefSchema,
    imageSrc: webpPathSchema,
  }),
});

export const promoCodeSchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9_-]{3,20}$/, 'Kode promo hanya huruf kapital, angka, dan -/_'),
  type: z.enum(['percentage', 'fixed']),
  value: z.number().int().min(1),
  minSubtotalIdr: z.number().int().min(0),
  active: z.boolean(),
  description: localizedTextSchema,
});

export const settingsSchema = z.object({
  defaultCurrency: z.enum(['IDR', 'USD']),
  idrPerUsd: z.number().int().min(1000).max(100000),
  freeShippingThreshold: moneyAmountSchema,
  standardRate: moneyAmountSchema,
  expressRate: moneyAmountSchema,
  conciergeWhatsapp: z
    .string()
    .trim()
    .refine((v) => !v || /^[0-9]{8,16}$/.test(v), 'Nomor WhatsApp hanya angka 8-16 digit (contoh: 62812...)'),
  themePreference: z.enum(['system', 'light', 'dark']),
});
