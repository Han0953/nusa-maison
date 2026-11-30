'use client';

import { useSyncExternalStore } from 'react';
import { INITIAL_SEED_STATE, createSeedState } from '@/data/seed';
import {
  buildOrderItemsFromCart,
  computeOrderPricing,
  enrichCartLines,
  generateNextOrderNumber,
} from '@/lib/repository';
import type {
  CmsHomepageConfig,
  Currency,
  DeliveryTier,
  DemoStoreState,
  LookbookPlate,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  PromoCode,
  StoreSettings,
} from '@/lib/types';

export const DEMO_STORAGE_KEY = 'nusa_maison_demo_v1';

export interface DemoStoreSnapshot {
  state: DemoStoreState;
  hydrated: boolean;
  storageError: string | null;
}

const SERVER_SNAPSHOT: DemoStoreSnapshot = {
  state: INITIAL_SEED_STATE,
  hydrated: false,
  storageError: null,
};

let clientSnapshot: DemoStoreSnapshot = SERVER_SNAPSHOT;
let initializedOnClient = false;
const listeners = new Set<() => void>();

function emitChange(): void {
  for (const listener of listeners) {
    listener();
  }
}

function isValidStoreShape(candidate: unknown): candidate is DemoStoreState {
  if (!candidate || typeof candidate !== 'object') return false;
  const obj = candidate as Partial<DemoStoreState>;
  return (
    obj.version === 1 &&
    Array.isArray(obj.products) &&
    Array.isArray(obj.categories) &&
    Array.isArray(obj.lookbooks) &&
    Array.isArray(obj.promos) &&
    Array.isArray(obj.orders) &&
    Array.isArray(obj.cart) &&
    Array.isArray(obj.wishlist) &&
    Boolean(obj.cms) &&
    Boolean(obj.settings)
  );
}

function readStoredDemoState(): DemoStoreState {
  if (typeof window === 'undefined') return INITIAL_SEED_STATE;
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (!raw) return createSeedState();
    const parsed: unknown = JSON.parse(raw);
    if (isValidStoreShape(parsed)) {
      return parsed;
    }
    return createSeedState();
  } catch {
    return createSeedState();
  }
}

function ensureClientInitialized(): void {
  if (initializedOnClient || typeof window === 'undefined') return;
  initializedOnClient = true;
  const loaded = readStoredDemoState();
  clientSnapshot = {
    state: loaded,
    hydrated: true,
    storageError: null,
  };
}

function commitState(updater: (prev: DemoStoreState) => DemoStoreState): void {
  ensureClientInitialized();
  const nextState = updater(clientSnapshot.state);
  let storageError: string | null = null;
  try {
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(nextState));
  } catch {
    storageError = 'Penyimpanan lokal penuh atau dibatasi oleh peramban.';
  }
  clientSnapshot = {
    state: nextState,
    hydrated: true,
    storageError,
  };
  emitChange();
}

function subscribeStore(listener: () => void): () => void {
  listeners.add(listener);

  if (typeof window !== 'undefined') {
    if (!initializedOnClient) {
      queueMicrotask(() => {
        if (!initializedOnClient) {
          ensureClientInitialized();
          emitChange();
        }
      });
    }

    const onStorage = (event: StorageEvent) => {
      if (event.key === DEMO_STORAGE_KEY) {
        const reloaded = readStoredDemoState();
        clientSnapshot = {
          state: reloaded,
          hydrated: true,
          storageError: null,
        };
        emitChange();
      }
    };
    window.addEventListener('storage', onStorage);

    return () => {
      listeners.delete(listener);
      window.removeEventListener('storage', onStorage);
    };
  }

  return () => {
    listeners.delete(listener);
  };
}

function getClientSnapshot(): DemoStoreSnapshot {
  return clientSnapshot;
}

function getServerSnapshot(): DemoStoreSnapshot {
  return SERVER_SNAPSHOT;
}

export function useDemoStore(): DemoStoreSnapshot {
  return useSyncExternalStore(subscribeStore, getClientSnapshot, getServerSnapshot);
}

export function addToCartAction(productId: string, sku: string, qty = 1): { ok: boolean; error?: string } {
  ensureClientInitialized();
  const product = clientSnapshot.state.products.find((p) => p.id === productId);
  const variant = product?.variants.find((v) => v.sku === sku);
  if (!product || !variant || variant.stock <= 0) {
    return { ok: false, error: 'out_of_stock' };
  }

  const existing = clientSnapshot.state.cart.find((c) => c.sku === sku);
  const currentQty = existing?.quantity ?? 0;
  if (currentQty + qty > variant.stock) {
    return { ok: false, error: 'exceeds_stock' };
  }

  commitState((prev) => {
    const idx = prev.cart.findIndex((c) => c.sku === sku);
    const nextCart =
      idx >= 0
        ? prev.cart.map((c, i) => (i === idx ? { ...c, quantity: c.quantity + qty } : c))
        : [...prev.cart, { productId, sku, quantity: qty }];
    return { ...prev, cart: nextCart };
  });

  return { ok: true };
}

export function updateCartQtyAction(sku: string, nextQty: number): { ok: boolean; error?: string } {
  ensureClientInitialized();
  if (nextQty <= 0) {
    removeFromCartAction(sku);
    return { ok: true };
  }

  const line = clientSnapshot.state.cart.find((c) => c.sku === sku);
  const product = line
    ? clientSnapshot.state.products.find((p) => p.id === line.productId)
    : undefined;
  const variant = product?.variants.find((v) => v.sku === sku);

  if (!variant || nextQty > variant.stock) {
    return { ok: false, error: 'exceeds_stock' };
  }

  commitState((prev) => ({
    ...prev,
    cart: prev.cart.map((c) => (c.sku === sku ? { ...c, quantity: nextQty } : c)),
  }));

  return { ok: true };
}

export function removeFromCartAction(sku: string): void {
  commitState((prev) => ({
    ...prev,
    cart: prev.cart.filter((c) => c.sku !== sku),
  }));
}

export function toggleWishlistAction(productId: string): boolean {
  ensureClientInitialized();
  const exists = clientSnapshot.state.wishlist.includes(productId);
  commitState((prev) => ({
    ...prev,
    wishlist: exists
      ? prev.wishlist.filter((id) => id !== productId)
      : [productId, ...prev.wishlist],
  }));
  return !exists;
}

export function setGiftPackagingAction(enabled: boolean): void {
  commitState((prev) => ({
    ...prev,
    giftPackaging: enabled,
  }));
}

export interface PlaceOrderInput {
  currency: Currency;
  customer: Order['customer'];
  deliveryTier: DeliveryTier;
  giftPackaging: boolean;
  giftNote?: string;
  paymentMethod: PaymentMethod;
  promoCode?: string;
}

export function placeOrderAction(input: PlaceOrderInput): Order | null {
  ensureClientInitialized();
  const prev = clientSnapshot.state;
  const enriched = enrichCartLines(prev);
  if (enriched.length === 0) return null;

  const pricing = computeOrderPricing({
    lines: enriched,
    state: prev,
    currency: input.currency,
    promoCode: input.promoCode,
    deliveryTier: input.deliveryTier,
  });

  const orderNumber = generateNextOrderNumber(prev.orders);
  const newOrder: Order = {
    id: `ord-${Date.now()}`,
    orderNumber,
    isDemoSample: false,
    status: 'pending',
    currency: input.currency,
    customer: input.customer,
    deliveryTier: input.deliveryTier,
    giftPackaging: input.giftPackaging,
    giftNote: input.giftNote?.trim() || undefined,
    paymentMethod: input.paymentMethod,
    promoCode: pricing.promoResult.valid ? pricing.promoResult.promo?.code : undefined,
    subtotal: pricing.subtotal,
    discount: pricing.discount,
    shippingCost: pricing.shippingCost,
    total: pricing.total,
    items: buildOrderItemsFromCart(enriched),
    createdAt: new Date().toISOString(),
  };

  commitState((state) => {
    const qtyBySku = new Map(enriched.map((item) => [item.variant.sku, item.line.quantity]));
    const updatedProducts = state.products.map((product) => ({
      ...product,
      variants: product.variants.map((variant) => {
        const orderedQty = qtyBySku.get(variant.sku);
        if (!orderedQty) return variant;
        return { ...variant, stock: Math.max(0, variant.stock - orderedQty) };
      }),
    }));

    return {
      ...state,
      products: updatedProducts,
      orders: [newOrder, ...state.orders],
      cart: [],
      giftPackaging: false,
    };
  });

  return newOrder;
}

export function upsertProductAction(product: Product): void {
  commitState((prev) => {
    const idx = prev.products.findIndex((p) => p.id === product.id);
    const nextProducts =
      idx >= 0
        ? prev.products.map((p, i) => (i === idx ? product : p))
        : [product, ...prev.products];
    return { ...prev, products: nextProducts };
  });
}

export function duplicateProductAction(productId: string): Product | null {
  ensureClientInitialized();
  const source = clientSnapshot.state.products.find((p) => p.id === productId);
  if (!source) return null;

  const suffix = String(Date.now()).slice(-4);
  const copy: Product = {
    ...structuredClone(source),
    id: `prod-${Date.now()}`,
    slug: `${source.slug}-salinan-${suffix}`,
    skuPrefix: `${source.skuPrefix}-${suffix}`,
    status: 'draft',
    featured: false,
    name: {
      id: `${source.name.id} (Salinan)`,
      en: `${source.name.en} (Copy)`,
    },
    variants: source.variants.map((v) => ({
      ...v,
      sku: `${v.sku}-${suffix}`,
    })),
    createdAt: new Date().toISOString(),
  };

  upsertProductAction(copy);
  return copy;
}

export function setProductStatusAction(productId: string, status: Product['status']): void {
  commitState((prev) => ({
    ...prev,
    products: prev.products.map((p) => (p.id === productId ? { ...p, status } : p)),
  }));
}

export function updateCmsAction(cms: CmsHomepageConfig): void {
  commitState((prev) => ({
    ...prev,
    cms,
  }));
}

export function upsertLookbookAction(plate: LookbookPlate): void {
  commitState((prev) => {
    const idx = prev.lookbooks.findIndex((l) => l.id === plate.id);
    const next =
      idx >= 0
        ? prev.lookbooks.map((l, i) => (i === idx ? plate : l))
        : [...prev.lookbooks, plate];
    return { ...prev, lookbooks: next };
  });
}

export function setOrderStatusAction(orderId: string, status: OrderStatus): void {
  commitState((prev) => ({
    ...prev,
    orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
  }));
}

export function upsertPromoAction(promo: PromoCode): void {
  commitState((prev) => {
    const code = promo.code.toUpperCase();
    const idx = prev.promos.findIndex((p) => p.code.toUpperCase() === code);
    const normalized = { ...promo, code };
    const next =
      idx >= 0
        ? prev.promos.map((p, i) => (i === idx ? normalized : p))
        : [normalized, ...prev.promos];
    return { ...prev, promos: next };
  });
}

export function togglePromoActiveAction(code: string): void {
  commitState((prev) => ({
    ...prev,
    promos: prev.promos.map((p) =>
      p.code.toUpperCase() === code.toUpperCase() ? { ...p, active: !p.active } : p
    ),
  }));
}

export function updateSettingsAction(settings: StoreSettings): void {
  commitState((prev) => ({
    ...prev,
    settings,
  }));
}

export function resetDemoDataAction(): void {
  try {
    localStorage.removeItem(DEMO_STORAGE_KEY);
  } catch {
    // Ignore storage restriction
  }
  initializedOnClient = true;
  clientSnapshot = {
    state: createSeedState(),
    hydrated: true,
    storageError: null,
  };
  emitChange();
}

export function clearStorageErrorAction(): void {
  clientSnapshot = {
    ...clientSnapshot,
    storageError: null,
  };
  emitChange();
}
