'use client';

import { BookmarkSimple } from '@phosphor-icons/react';
import { useMemo } from 'react';
import { AppImage } from '@/components/adapters/AppImage';
import { AppLink } from '@/components/adapters/AppLink';
import { EmptyState, PriceTag } from '@/components/ui/Feedback';
import { SlideDrawer } from '@/components/ui/Overlays';
import { getProductPrimaryMedia } from '@/lib/repository';
import { toggleWishlistAction, useDemoStore } from '@/lib/store';
import { useOverlayUI, usePreferences } from '@/providers/AppProviders';

export function LookShopDrawer() {
  const { activeOverlay, closeOverlay } = useOverlayUI();
  const { locale, pick, t } = usePreferences();
  const { state } = useDemoStore();

  const open = activeOverlay.type === 'look';
  const plateId = activeOverlay.type === 'look' ? activeOverlay.plateId : '';

  const plate = useMemo(
    () => state.lookbooks.find((l) => l.id === plateId),
    [state.lookbooks, plateId]
  );

  const pinnedProducts = useMemo(() => {
    if (!plate) return [];
    const seen = new Set<string>();
    return plate.pins
      .map((pin) => state.products.find((p) => p.id === pin.productId && p.status === 'published'))
      .filter((p): p is NonNullable<typeof p> => {
        if (!p || seen.has(p.id)) return false;
        seen.add(p.id);
        return true;
      });
  }, [plate, state.products]);

  return (
    <SlideDrawer
      open={open}
      onClose={closeOverlay}
      side="right"
      title={plate ? `${plate.chapterCode} · ${pick(plate.title)}` : t('ctaShopLook')}
      closeLabel={t('navCloseMenu')}
    >
      {!plate ? (
        <EmptyState body={t('emptyFilterText')} />
      ) : (
        <div className="flex flex-col gap-6">
          <div className="bg-surface">
            <AppImage
              src={plate.imageSrc}
              alt={pick(plate.imageAlt)}
              width={plate.width}
              height={plate.height}
              className="w-full h-auto object-cover"
            />
          </div>
          <p className="text-sm text-ink-muted leading-relaxed">{pick(plate.caption)}</p>

          <ul className="divide-y divide-line border-t border-b border-line">
            {pinnedProducts.map((product) => {
              const media = getProductPrimaryMedia(product);
              const saved = state.wishlist.includes(product.id);
              return (
                <li key={product.id} className="py-4 flex items-center gap-3.5">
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
                    <PriceTag amount={product.price} className="text-xs text-ink-muted block mt-0.5" />
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      aria-label={saved ? t('removeFromWishlist') : t('saveToWishlist')}
                      onClick={() => toggleWishlistAction(product.id)}
                      className="min-w-11 min-h-11 inline-flex items-center justify-center rounded-[2px] border border-line hover:border-control text-ink"
                    >
                      <BookmarkSimple
                        size={17}
                        weight={saved ? 'fill' : 'light'}
                        aria-hidden="true"
                      />
                    </button>
                    <AppLink
                      href={`/products/${product.slug}`}
                      onClick={closeOverlay}
                      className="min-h-11 px-3.5 inline-flex items-center justify-center bg-ink text-canvas hover:bg-accent hover:text-accent-ink rounded-[2px] text-xs font-medium"
                    >
                      {locale === 'en' ? 'Select' : 'Pilih'}
                    </AppLink>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </SlideDrawer>
  );
}
