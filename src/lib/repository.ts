import {
  addMoney,
  idrToMoney,
  multiplyMoney,
  percentOfMoney,
  subtractMoney,
  zeroMoney,
} from '@/lib/currency';
import type {
  CartLine,
  Currency,
  DeliveryTier,
  DemoStoreState,
  Locale,
  MaterialTag,
  MoneyAmount,
  Order,
  OrderItem,
  Product,
  ProductCategorySlug,
  ProductColorway,
  ProductMedia,
  ProductVariant,
  PromoCode,
} from '@/lib/types';

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc';

export interface CatalogFilterInput {
  category?: ProductCategorySlug | 'all';
  sizes?: string[];
  colors?: string[];
  materials?: MaterialTag[];
  sort?: SortOption;
}

export interface EnrichedCartLine {
  line: CartLine;
  product: Product;
  variant: ProductVariant;
  colorway: ProductColorway;
  thumbnail: ProductMedia;
  lineTotal: MoneyAmount;
}

export interface PromoValidationResult {
  valid: boolean;
  promo: PromoCode | null;
  errorReason: 'empty' | 'unknown_or_inactive' | 'below_minimum' | null;
}

export interface OrderPricingSummary {
  subtotal: MoneyAmount;
  discount: MoneyAmount;
  shippingCost: MoneyAmount;
  total: MoneyAmount;
  qualifiesFreeShipping: boolean;
  amountToFreeShipping: MoneyAmount;
  freeShippingProgressPercent: number;
  promoResult: PromoValidationResult;
}

export function getPublishedProducts(products: Product[]): Product[] {
  return products.filter((p) => p.status === 'published');
}

export function findProductBySlug(products: Product[], slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function findProductById(products: Product[], id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductPrimaryMedia(product: Product, colorCode?: string): ProductMedia {
  const colorway = colorCode
    ? product.colorways.find((c) => c.code === colorCode)
    : product.colorways[0];

  if (colorway) {
    const firstId = colorway.mediaIds[0];
    const match = product.media.find((m) => m.id === firstId);
    if (match) return match;
  }

  return (
    product.media.find((m) => m.role === 'primary') ??
    product.media[0] ?? {
      id: `${product.id}-fallback`,
      src: '/images/products/soga-beskap-coat-01.webp',
      alt: product.name,
      role: 'primary',
      width: 960,
      height: 1280,
    }
  );
}

export function getProductHoverMedia(product: Product, colorCode?: string): ProductMedia | undefined {
  const colorway = colorCode
    ? product.colorways.find((c) => c.code === colorCode)
    : product.colorways[0];

  if (colorway && colorway.mediaIds[1]) {
    const match = product.media.find((m) => m.id === colorway.mediaIds[1]);
    if (match) return match;
  }
  return product.media.find((m) => m.role === 'hover') ?? product.media[1];
}

export function getProductTotalStock(product: Product): number {
  return product.variants.reduce((acc, v) => acc + Math.max(0, v.stock), 0);
}

export function filterAndSortProducts(
  products: Product[],
  filter: CatalogFilterInput
): Product[] {
  const published = getPublishedProducts(products);

  const filtered = published.filter((product) => {
    if (filter.category && filter.category !== 'all' && product.category !== filter.category) {
      return false;
    }

    if (filter.colors && filter.colors.length > 0) {
      const hasColor = product.colorways.some((c) => filter.colors?.includes(c.code));
      if (!hasColor) return false;
    }

    if (filter.materials && filter.materials.length > 0) {
      const hasMat = product.materialTags.some((m) => filter.materials?.includes(m));
      if (!hasMat) return false;
    }

    if (filter.sizes && filter.sizes.length > 0) {
      const hasAvailableSize = product.variants.some(
        (v) => filter.sizes?.includes(v.size) && v.stock > 0
      );
      if (!hasAvailableSize) return false;
    }

    return true;
  });

  const sort = filter.sort ?? 'featured';
  const sorted = [...filtered];
  sorted.sort((a, b) => {
    if (sort === 'price-asc') return a.price.idr - b.price.idr;
    if (sort === 'price-desc') return b.price.idr - a.price.idr;
    if (sort === 'newest') return b.createdAt.localeCompare(a.createdAt);
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return b.createdAt.localeCompare(a.createdAt);
  });

  return sorted;
}

export function searchPublishedProducts(
  products: Product[],
  query: string,
  locale: Locale
): Product[] {
  const q = query.trim().toLowerCase();
  const published = getPublishedProducts(products);
  if (!q) return published.slice(0, 6);

  return published.filter((p) => {
    const haystack = [
      p.name.id,
      p.name.en,
      p.subtitle.id,
      p.subtitle.en,
      p.description.id,
      p.description.en,
      p.originNote[locale],
      p.category,
      p.skuPrefix,
      ...p.materialTags,
      ...p.colorways.flatMap((c) => [c.label.id, c.label.en]),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function enrichCartLines(state: DemoStoreState): EnrichedCartLine[] {
  const result: EnrichedCartLine[] = [];

  for (const line of state.cart) {
    const product = state.products.find(
      (p) => p.id === line.productId && p.status === 'published'
    );
    if (!product) continue;

    const variant = product.variants.find((v) => v.sku === line.sku);
    if (!variant) continue;

    const colorway =
      product.colorways.find((c) => c.code === variant.colorCode) ?? product.colorways[0];
    if (!colorway) continue;

    const thumbnail = getProductPrimaryMedia(product, colorway.code);
    const safeQty = Math.max(1, Math.min(line.quantity, Math.max(1, variant.stock)));

    result.push({
      line: { ...line, quantity: safeQty },
      product,
      variant,
      colorway,
      thumbnail,
      lineTotal: multiplyMoney(product.price, safeQty),
    });
  }

  return result;
}

export function validatePromoCode(
  codeInput: string | undefined,
  promos: PromoCode[],
  subtotal: MoneyAmount
): PromoValidationResult {
  const code = codeInput?.trim().toUpperCase() ?? '';
  if (!code) {
    return { valid: false, promo: null, errorReason: 'empty' };
  }

  const found = promos.find((p) => p.code.toUpperCase() === code && p.active);
  if (!found) {
    return { valid: false, promo: null, errorReason: 'unknown_or_inactive' };
  }

  if (subtotal.idr < found.minSubtotalIdr) {
    return { valid: false, promo: found, errorReason: 'below_minimum' };
  }

  return { valid: true, promo: found, errorReason: null };
}

export function computeOrderPricing(params: {
  lines: EnrichedCartLine[];
  state: DemoStoreState;
  currency: Currency;
  promoCode?: string;
  deliveryTier: DeliveryTier;
}): OrderPricingSummary {
  const subtotal = params.lines.reduce(
    (acc, item) => addMoney(acc, item.lineTotal),
    zeroMoney()
  );

  const threshold = params.state.settings.freeShippingThreshold;
  const promoResult = params.promoCode
    ? validatePromoCode(params.promoCode, params.state.promos, subtotal)
    : { valid: false, promo: null, errorReason: null };

  let discount = zeroMoney();
  if (promoResult.valid && promoResult.promo) {
    if (promoResult.promo.type === 'percentage') {
      discount = percentOfMoney(subtotal, promoResult.promo.value);
    } else {
      const fixedMoney = idrToMoney(promoResult.promo.value, params.state.settings.idrPerUsd);
      discount = {
        idr: Math.min(subtotal.idr, fixedMoney.idr),
        usd: Math.min(subtotal.usd, fixedMoney.usd),
      };
    }
  }

  const afterDiscount = subtractMoney(subtotal, discount);

  const qualifiesFreeShipping =
    params.currency === 'USD'
      ? afterDiscount.usd >= threshold.usd
      : afterDiscount.idr >= threshold.idr;

  const amountToFreeShipping: MoneyAmount = {
    idr: Math.max(0, threshold.idr - afterDiscount.idr),
    usd: Math.max(0, threshold.usd - afterDiscount.usd),
  };

  const progressRatio =
    params.currency === 'USD'
      ? threshold.usd > 0
        ? afterDiscount.usd / threshold.usd
        : 1
      : threshold.idr > 0
        ? afterDiscount.idr / threshold.idr
        : 1;

  const freeShippingProgressPercent = Math.min(100, Math.max(0, Math.round(progressRatio * 100)));

  let shippingCost = zeroMoney();
  if (params.lines.length > 0) {
    if (params.deliveryTier === 'express_white_glove') {
      shippingCost = params.state.settings.expressRate;
    } else if (!qualifiesFreeShipping) {
      shippingCost = params.state.settings.standardRate;
    }
  }

  const total = addMoney(afterDiscount, shippingCost);

  return {
    subtotal,
    discount,
    shippingCost,
    total,
    qualifiesFreeShipping,
    amountToFreeShipping,
    freeShippingProgressPercent,
    promoResult,
  };
}

export function getCartSuggestionProduct(state: DemoStoreState): Product | undefined {
  const inCartIds = new Set(state.cart.map((l) => l.productId));
  const published = getPublishedProducts(state.products);

  for (const line of state.cart) {
    const product = published.find((p) => p.id === line.productId);
    if (!product) continue;
    for (const pairedId of product.pairedProductIds) {
      if (inCartIds.has(pairedId)) continue;
      const candidate = published.find(
        (p) => p.id === pairedId && getProductTotalStock(p) > 0
      );
      if (candidate) return candidate;
    }
  }

  return published.find((p) => !inCartIds.has(p.id) && getProductTotalStock(p) > 0);
}

export interface LowStockEntry {
  product: Product;
  variant: ProductVariant;
  colorway: ProductColorway;
}

export function getLowStockVariants(products: Product[], maxThreshold = 3): LowStockEntry[] {
  const list: LowStockEntry[] = [];
  for (const product of products) {
    if (product.status === 'archived') continue;
    for (const variant of product.variants) {
      if (variant.stock <= maxThreshold) {
        const colorway =
          product.colorways.find((c) => c.code === variant.colorCode) ?? product.colorways[0];
        if (colorway) {
          list.push({ product, variant, colorway });
        }
      }
    }
  }
  return list.sort((a, b) => a.variant.stock - b.variant.stock);
}

export function generateNextOrderNumber(orders: Order[]): string {
  let maxSeq = 1;
  for (const order of orders) {
    const match = order.orderNumber.match(/^NM-\d{4}-(\d{4,})$/);
    if (match && match[1]) {
      const parsed = Number.parseInt(match[1], 10);
      if (!Number.isNaN(parsed) && parsed > maxSeq) {
        maxSeq = parsed;
      }
    }
  }
  const next = String(maxSeq + 1).padStart(4, '0');
  return `NM-2026-${next}`;
}

export function buildOrderItemsFromCart(lines: EnrichedCartLine[]): OrderItem[] {
  return lines.map((item) => ({
    productId: item.product.id,
    sku: item.variant.sku,
    name: item.product.name,
    colorLabel: item.colorway.label,
    size: item.variant.size,
    quantity: item.line.quantity,
    unitPrice: item.product.price,
    thumbnailSrc: item.thumbnail.src,
  }));
}
