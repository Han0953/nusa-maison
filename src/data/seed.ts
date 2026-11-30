import { SEED_CATEGORIES } from '@/data/categories';
import { SEED_CMS } from '@/data/cms';
import { SEED_LOOKBOOKS } from '@/data/lookbooks';
import { SEED_ORDERS } from '@/data/orders';
import { SEED_PRODUCTS } from '@/data/products';
import { SEED_PROMOS } from '@/data/promos';
import { SEED_SETTINGS } from '@/data/settings';
import type { DemoStoreState } from '@/lib/types';

export function createSeedState(): DemoStoreState {
  return structuredClone({
    version: 1,
    products: SEED_PRODUCTS,
    categories: SEED_CATEGORIES,
    lookbooks: SEED_LOOKBOOKS,
    cms: SEED_CMS,
    promos: SEED_PROMOS,
    orders: SEED_ORDERS,
    settings: SEED_SETTINGS,
    cart: [],
    wishlist: [],
    giftPackaging: false,
  });
}

export const INITIAL_SEED_STATE: DemoStoreState = createSeedState();
