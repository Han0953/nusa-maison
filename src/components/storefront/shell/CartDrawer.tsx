'use client';

import { Minus, Plus, Trash } from '@phosphor-icons/react';
import { useMemo, useState } from 'react';
import { AppImage } from '@/components/adapters/AppImage';
import { AppLink } from '@/components/adapters/AppLink';
import { Button, IconButton } from '@/components/ui/Button';
import { EmptyState, ErrorBanner, PriceTag } from '@/components/ui/Feedback';
import { SlideDrawer } from '@/components/ui/Overlays';
import { formatMoney } from '@/lib/currency';
import {
  computeOrderPricing,
  enrichCartLines,
  getCartSuggestionProduct,
  getProductPrimaryMedia,
} from '@/lib/repository';
import {
  clearStorageErrorAction,
  removeFromCartAction,
  setGiftPackagingAction,
  updateCartQtyAction,
  useDemoStore,
} from '@/lib/store';
import { useOverlayUI, usePreferences } from '@/providers/AppProviders';

export function CartDrawer() {
  const { activeOverlay, closeOverlay } = useOverlayUI();
  const { currency, locale, pick, t } = usePreferences();
  const { state, hydrated, storageError } = useDemoStore();
  const [qtyErrorSku, setQtyErrorSku] = useState<string | null>(null);

  const open = activeOverlay.type === 'cart';

  const lines = useMemo(() => enrichCartLines(state), [state]);
  const pricing = useMemo(
    () =>
      computeOrderPricing({
        lines,
        state,
        currency,
        deliveryTier: 'standard_insured',
      }),
    [lines, state, currency]
  );

  const suggestion = useMemo(() => getCartSuggestionProduct(state), [state]);

  return (
    <SlideDrawer
      open={open}
      onClose={closeOverlay}
      side="right"
      title={`${t('navBag')} (${lines.reduce((s, l) => s + l.line.quantity, 0)})`}
      closeLabel={t('navCloseMenu')}
      footer={
        lines.length > 0 ? (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink-muted">{t('subtotalLabel')}</span>
              <PriceTag amount={pricing.subtotal} className="font-medium text-ink" />
            </div>
            <AppLink
              href="/checkout"
              onClick={closeOverlay}
              className="inline-flex items-center justify-center w-full min-h-11 px-6 py-3 bg-ink text-canvas border border-ink hover:bg-accent hover:border-accent hover:text-accent-ink rounded-[2px] text-sm font-medium tracking-[0.02em] transition-colors duration-150"
            >
              {t('ctaCheckout')}
            </AppLink>
          </div>
        ) : null
      }
    >
      {storageError && (
        <div className="mb-4">
          <ErrorBanner
            message={storageError}
            actionLabel={t('announcementDismiss')}
            onAction={clearStorageErrorAction}
          />
        </div>
      )}

      {!hydrated ? (
        <div className="flex flex-col gap-4 py-2">
          <p className="text-xs text-ink-muted">{t('loadingBag')}</p>
          <div className="flex gap-4 animate-pulse">
            <div className="w-20 aspect-[3/4] bg-surface" />
            <div className="flex-1 flex flex-col gap-2">
              <div className="h-4 w-2/3 bg-surface" />
              <div className="h-3 w-1/3 bg-surface" />
            </div>
          </div>
        </div>
      ) : lines.length === 0 ? (
        <div className="flex flex-col gap-6">
          <EmptyState body={t('emptyBagText')} />
          <AppLink
            href="/collections"
            onClick={closeOverlay}
            className="inline-flex items-center justify-center min-h-11 px-5 py-3 border border-control rounded-[2px] text-sm font-medium text-ink hover:bg-surface"
          >
            {t('backToCollections')}
          </AppLink>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {/* Free Shipping Progress */}
          <div className="bg-surface/70 border border-line p-3.5 flex flex-col gap-2">
            <p className="text-xs text-ink leading-relaxed">
              {pricing.qualifiesFreeShipping
                ? t('freeShippingUnlocked')
                : `${t('freeShippingRemainingPrefix')} ${formatMoney(pricing.amountToFreeShipping, currency)} ${t('freeShippingRemainingSuffix')}`}
            </p>
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pricing.freeShippingProgressPercent}
              aria-label={t('shippingLabel')}
              className="w-full h-1 bg-line overflow-hidden"
            >
              <div
                className="h-full bg-accent transition-[width] duration-300"
                style={{ width: `${pricing.freeShippingProgressPercent}%` }}
              />
            </div>
          </div>

          {/* Bag Items */}
          <ul className="divide-y divide-line border-t border-b border-line">
            {lines.map((entry) => {
              const atMaxStock = entry.line.quantity >= entry.variant.stock;
              return (
                <li key={entry.variant.sku} className="py-4 flex gap-4">
                  <AppLink
                    href={`/products/${entry.product.slug}`}
                    onClick={closeOverlay}
                    className="w-20 shrink-0 bg-surface"
                  >
                    <AppImage
                      src={entry.thumbnail.src}
                      alt={pick(entry.thumbnail.alt)}
                      width={entry.thumbnail.width}
                      height={entry.thumbnail.height}
                      className="w-full h-auto object-cover"
                    />
                  </AppLink>

                  <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <AppLink
                          href={`/products/${entry.product.slug}`}
                          onClick={closeOverlay}
                          className="font-serif text-base text-ink hover:text-accent block truncate"
                        >
                          {pick(entry.product.name)}
                        </AppLink>
                        <p className="text-xs text-ink-muted mt-0.5">
                          {pick(entry.colorway.label)} · {entry.variant.size}
                        </p>
                      </div>
                      <IconButton
                        ariaLabel={`${locale === 'en' ? 'Remove' : 'Hapus'} ${pick(entry.product.name)}`}
                        onClick={() => {
                          setQtyErrorSku(null);
                          removeFromCartAction(entry.variant.sku);
                        }}
                        className="-mr-2 -mt-1 text-ink-muted hover:text-danger"
                      >
                        <Trash size={16} weight="light" aria-hidden="true" />
                      </IconButton>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-control rounded-[2px]">
                        <button
                          type="button"
                          aria-label={locale === 'en' ? 'Decrease quantity' : 'Kurangi jumlah'}
                          onClick={() => {
                            setQtyErrorSku(null);
                            updateCartQtyAction(entry.variant.sku, entry.line.quantity - 1);
                          }}
                          className="min-w-10 min-h-10 flex items-center justify-center text-ink hover:bg-surface"
                        >
                          <Minus size={14} weight="light" aria-hidden="true" />
                        </button>
                        <span className="min-w-8 text-center text-xs tabular-nums">
                          {entry.line.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={locale === 'en' ? 'Increase quantity' : 'Tambah jumlah'}
                          onClick={() => {
                            const res = updateCartQtyAction(
                              entry.variant.sku,
                              entry.line.quantity + 1
                            );
                            setQtyErrorSku(res.ok ? null : entry.variant.sku);
                          }}
                          className="min-w-10 min-h-10 flex items-center justify-center text-ink hover:bg-surface"
                        >
                          <Plus size={14} weight="light" aria-hidden="true" />
                        </button>
                      </div>

                      <PriceTag amount={entry.lineTotal} className="text-sm font-medium text-ink" />
                    </div>

                    {(qtyErrorSku === entry.variant.sku || atMaxStock) && (
                      <p className="text-xs text-accent">
                        {locale === 'en'
                          ? `Maximum available atelier stock: ${entry.variant.stock}`
                          : `Stok maksimum tersedia: ${entry.variant.stock} potong`}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Linen Gift Packaging */}
          <label className="flex items-start gap-3 py-1 select-none">
            <input
              type="checkbox"
              checked={state.giftPackaging}
              onChange={(e) => setGiftPackagingAction(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[var(--accent)]"
            />
            <span className="text-xs text-ink leading-relaxed">{t('giftPackagingOption')}</span>
          </label>

          {/* Paired Suggestion */}
          {suggestion && (
            <div className="border-t border-line pt-4 flex flex-col gap-3">
              <p className="t-meta uppercase text-ink-muted">{t('completeSilhouette')}</p>
              {(() => {
                const thumb = getProductPrimaryMedia(suggestion);
                return (
                  <div className="flex items-center gap-3 bg-surface/50 p-3 border border-line">
                    <AppImage
                      src={thumb.src}
                      alt={pick(thumb.alt)}
                      width={thumb.width}
                      height={thumb.height}
                      className="w-14 h-auto object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-sm text-ink truncate">{pick(suggestion.name)}</p>
                      <PriceTag amount={suggestion.price} className="text-xs text-ink-muted" />
                    </div>
                    <AppLink
                      href={`/products/${suggestion.slug}`}
                      onClick={closeOverlay}
                      className="shrink-0"
                    >
                      <Button variant="secondary" className="px-3 py-2 text-xs">
                        {locale === 'en' ? 'View' : 'Lihat'}
                      </Button>
                    </AppLink>
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      )}
    </SlideDrawer>
  );
}
