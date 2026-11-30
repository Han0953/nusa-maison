'use client';

import { Trash } from '@phosphor-icons/react';
import { useMemo } from 'react';
import { AppImage } from '@/components/adapters/AppImage';
import { AppLink } from '@/components/adapters/AppLink';
import { IconButton } from '@/components/ui/Button';
import { EmptyState, PriceTag } from '@/components/ui/Feedback';
import { SlideDrawer } from '@/components/ui/Overlays';
import { getProductPrimaryMedia } from '@/lib/repository';
import { toggleWishlistAction, useDemoStore } from '@/lib/store';
import { useOverlayUI, usePreferences } from '@/providers/AppProviders';

export function WishlistDrawer() {
  const { activeOverlay, closeOverlay } = useOverlayUI();
  const { locale, pick, t } = usePreferences();
  const { state, hydrated } = useDemoStore();
  const open = activeOverlay.type === 'wishlist';

  const savedProducts = useMemo(
    () =>
      state.products.filter(
        (p) => p.status === 'published' && state.wishlist.includes(p.id)
      ),
    [state.products, state.wishlist]
  );

  return (
    <SlideDrawer
      open={open}
      onClose={closeOverlay}
      side="right"
      title={`${t('navWishlist')} (${savedProducts.length})`}
      closeLabel={t('navCloseMenu')}
    >
      {!hydrated ? (
        <div className="h-32 bg-surface animate-pulse" />
      ) : savedProducts.length === 0 ? (
        <div className="flex flex-col gap-5">
          <EmptyState body={t('emptyWishlistText')} />
          <AppLink
            href="/collections"
            onClick={closeOverlay}
            className="inline-flex items-center justify-center min-h-11 px-5 py-3 border border-control rounded-[2px] text-sm font-medium text-ink hover:bg-surface"
          >
            {t('backToCollections')}
          </AppLink>
        </div>
      ) : (
        <ul className="divide-y divide-line border-t border-b border-line">
          {savedProducts.map((product) => {
            const media = getProductPrimaryMedia(product);
            return (
              <li key={product.id} className="py-4 flex items-center gap-4">
                <AppLink
                  href={`/products/${product.slug}`}
                  onClick={closeOverlay}
                  className="w-16 shrink-0 bg-surface"
                >
                  <AppImage
                    src={media.src}
                    alt={pick(media.alt)}
                    width={media.width}
                    height={media.height}
                    className="w-full h-auto object-cover"
                  />
                </AppLink>
                <div className="flex-1 min-w-0">
                  <AppLink
                    href={`/products/${product.slug}`}
                    onClick={closeOverlay}
                    className="font-serif text-base text-ink hover:text-accent block truncate"
                  >
                    {pick(product.name)}
                  </AppLink>
                  <PriceTag amount={product.price} className="text-xs text-ink-muted" />
                </div>
                <IconButton
                  ariaLabel={`${t('removeFromWishlist')}: ${pick(product.name)}`}
                  onClick={() => toggleWishlistAction(product.id)}
                >
                  <Trash size={16} weight="light" aria-hidden="true" />
                </IconButton>
              </li>
            );
          })}
          {locale && null}
        </ul>
      )}
    </SlideDrawer>
  );
}
