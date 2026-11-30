export type Locale = 'id' | 'en';
export type Currency = 'IDR' | 'USD';
export type ThemePreference = 'system' | 'light' | 'dark';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface MoneyAmount {
  idr: number;
  usd: number;
}

export type ProductCategorySlug =
  | 'outerwear'
  | 'tailoring-tops'
  | 'trousers'
  | 'leather-objects';

export type GarmentSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'OS';

export type MaterialTag =
  | 'lurik-atbm'
  | 'sutra-alam'
  | 'linen-wol'
  | 'katun-poplin'
  | 'wol-katun'
  | 'katun-twill'
  | 'kulit-nabati';

export interface Category {
  slug: ProductCategorySlug;
  name: LocalizedText;
  description: LocalizedText;
  imageSrc: string;
  width: number;
  height: number;
}

export interface ProductMedia {
  id: string;
  src: string;
  alt: LocalizedText;
  role: 'primary' | 'hover' | 'detail' | 'lookbook';
  width: number;
  height: number;
}

export interface ProductColorway {
  code: string;
  label: LocalizedText;
  hex: string;
  mediaIds: string[];
}

export interface ProductVariant {
  sku: string;
  colorCode: string;
  size: GarmentSize;
  stock: number;
}

export interface Product {
  id: string;
  slug: string;
  skuPrefix: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  category: ProductCategorySlug;
  collectionTag: string;
  materialTags: MaterialTag[];
  price: MoneyAmount;
  status: 'published' | 'draft' | 'archived';
  featured: boolean;
  description: LocalizedText;
  composition: LocalizedText;
  careInstructions: LocalizedText;
  originNote: LocalizedText;
  modelFitNote: LocalizedText;
  measurementsCm: Record<string, Record<string, number>>;
  colorways: ProductColorway[];
  variants: ProductVariant[];
  media: ProductMedia[];
  pairedProductIds: string[];
  createdAt: string;
}

export interface LookbookPin {
  productId: string;
  xPercent: number;
  yPercent: number;
}

export interface LookbookPlate {
  id: string;
  slug: string;
  chapterCode: string;
  title: LocalizedText;
  caption: LocalizedText;
  imageSrc: string;
  imageAlt: LocalizedText;
  width: number;
  height: number;
  pins: LookbookPin[];
}

export interface CmsHomepageConfig {
  announcementBar: {
    enabled: boolean;
    text: LocalizedText;
    href?: string;
  };
  hero: {
    seasonLabel: LocalizedText;
    headline: LocalizedText;
    subheadline: LocalizedText;
    ctaLabel: LocalizedText;
    ctaHref: string;
    desktopImageSrc: string;
    mobileImageSrc: string;
  };
  provenanceAct: {
    title: LocalizedText;
    body: LocalizedText;
    materialCaption: LocalizedText;
    imageSrc: string;
  };
  collectionAct: {
    title: LocalizedText;
    body: LocalizedText;
  };
  silhouetteAct: {
    title: LocalizedText;
    plateIds: string[];
  };
  atelierClose: {
    title: LocalizedText;
    body: LocalizedText;
    ctaLabel: LocalizedText;
    ctaHref: string;
    imageSrc: string;
  };
}

export type OrderStatus = 'pending' | 'confirmed' | 'packed' | 'shipped' | 'cancelled';
export type DeliveryTier = 'standard_insured' | 'express_white_glove';
export type PaymentMethod = 'card_simulation' | 'qris_va_simulation' | 'concierge_whatsapp';

export interface OrderItem {
  productId: string;
  sku: string;
  name: LocalizedText;
  colorLabel: LocalizedText;
  size: GarmentSize;
  quantity: number;
  unitPrice: MoneyAmount;
  thumbnailSrc: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  isDemoSample: boolean;
  status: OrderStatus;
  currency: Currency;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    addressLine: string;
    city: string;
    postalCode: string;
    country: string;
  };
  deliveryTier: DeliveryTier;
  giftPackaging: boolean;
  giftNote?: string;
  paymentMethod: PaymentMethod;
  promoCode?: string;
  subtotal: MoneyAmount;
  discount: MoneyAmount;
  shippingCost: MoneyAmount;
  total: MoneyAmount;
  items: OrderItem[];
  createdAt: string;
}

export interface PromoCode {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minSubtotalIdr: number;
  active: boolean;
  description: LocalizedText;
}

export interface CartLine {
  productId: string;
  sku: string;
  quantity: number;
}

export interface StoreSettings {
  defaultCurrency: Currency;
  idrPerUsd: number;
  freeShippingThreshold: MoneyAmount;
  standardRate: MoneyAmount;
  expressRate: MoneyAmount;
  conciergeWhatsapp: string;
  themePreference: ThemePreference;
}

export interface DemoStoreState {
  version: 1;
  products: Product[];
  categories: Category[];
  lookbooks: LookbookPlate[];
  cms: CmsHomepageConfig;
  promos: PromoCode[];
  orders: Order[];
  settings: StoreSettings;
  cart: CartLine[];
  wishlist: string[];
  giftPackaging: boolean;
}
