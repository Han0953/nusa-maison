'use client';

import { BookmarkSimple, MagnifyingGlassPlus, Ruler } from '@phosphor-icons/react';
import { clsx } from 'clsx';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useMemo, useRef, useState } from 'react';
import { AppImage } from '@/components/adapters/AppImage';
import { AppLink } from '@/components/adapters/AppLink';
import { ProductCard } from '@/components/storefront/catalog/ProductCard';
import { Accordion } from '@/components/ui/InteractiveControls';
import { SegmentedControl } from '@/components/ui/InteractiveControls';
import { Button } from '@/components/ui/Button';
import { EmptyState, PriceTag, StatusBadge } from '@/components/ui/Feedback';
import { ModalDialog } from '@/components/ui/Overlays';
import {
  DURATIONS,
  EASE_OUT_EDITORIAL,
  ERROR_SHAKE_KEYFRAMES,
  sectionRevealProps,
  SPRING_PILL,
  SPRING_TACTILE,
} from '@/lib/motion';
import {
  addToCartAction,
  toggleWishlistAction,
  useDemoStore,
} from '@/lib/store';
import type { GarmentSize, ProductMedia } from '@/lib/types';
import { useOverlayUI, usePreferences } from '@/providers/AppProviders';

const SIZE_ORDER: GarmentSize[] = ['XS', 'S', 'M', 'L', 'XL', 'OS'];

const MEASUREMENT_LABELS: Record<string, { id: string; en: string }> = {
  chest: { id: 'Lingkar Dada', en: 'Chest' },
  shoulder: { id: 'Lebar Bahu', en: 'Shoulder' },
  sleeve: { id: 'Panjang Lengan', en: 'Sleeve' },
  length: { id: 'Panjang Badan', en: 'Length' },
  waist: { id: 'Lingkar Pinggang', en: 'Waist' },
  hip: { id: 'Lingkar Pinggul', en: 'Hip' },
  inseam: { id: 'Panjang Dalam', en: 'Inseam' },
  hemWidth: { id: 'Lebar Bukaan Kaki', en: 'Hem Width' },
  width: { id: 'Lebar', en: 'Width' },
  height: { id: 'Tinggi', en: 'Height' },
  depth: { id: 'Tebal', en: 'Depth' },
  handleDrop: { id: 'Tinggi Tali', en: 'Handle Drop' },
};

export function ProductDetailView({ slug }: { slug: string }) {
  const { locale, pick, t } = usePreferences();
  const { openCart, announce } = useOverlayUI();
  const { state, hydrated } = useDemoStore();

  const product = useMemo(
    () => state.products.find((p) => p.slug === slug && p.status === 'published'),
    [state.products, slug]
  );

  const [selectedColorCode, setSelectedColorCode] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<GarmentSize | null>(null);
  const [sizeReminder, setSizeReminder] = useState(false);
  const [sizeShakeTick, setSizeShakeTick] = useState(0);
  const [stockError, setStockError] = useState<string | null>(null);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [measureUnit, setMeasureUnit] = useState<'cm' | 'in'>('cm');
  const [zoomMedia, setZoomMedia] = useState<ProductMedia | null>(null);
  const [mobileSlideIndex, setMobileSlideIndex] = useState(0);

  const firstAvailableSizeRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = Boolean(useReducedMotion());

  if (!hydrated && !product) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-12 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-7 aspect-[3/4] bg-surface animate-pulse" />
        <div className="md:col-span-5 flex flex-col gap-4 animate-pulse">
          <div className="h-8 w-2/3 bg-surface" />
          <div className="h-4 w-1/2 bg-surface" />
          <div className="h-24 w-full bg-surface" />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16">
        <EmptyState
          title={locale === 'en' ? 'Garment Not Found' : 'Busana Tidak Ditemukan'}
          body={
            locale === 'en'
              ? 'This garment may have been archived or removed from the seasonal catalog.'
              : 'Busana ini mungkin sudah diarsipkan atau dihapus dari katalog musim ini.'
          }
        />
        <div className="mt-6">
          <AppLink
            href="/collections"
            className="inline-flex items-center justify-center min-h-11 px-5 py-3 border border-control rounded-[2px] text-sm font-medium text-ink hover:bg-surface"
          >
            {t('backToCollections')}
          </AppLink>
        </div>
      </div>
    );
  }

  const activeColorway =
    product.colorways.find((c) => c.code === selectedColorCode) ?? product.colorways[0];

  const orderedMedia: ProductMedia[] = activeColorway
    ? activeColorway.mediaIds
        .map((id) => product.media.find((m) => m.id === id))
        .filter((m): m is ProductMedia => Boolean(m))
    : product.media;

  const galleryMedia = orderedMedia.length > 0 ? orderedMedia : product.media;

  const variantsForColor = product.variants
    .filter((v) => v.colorCode === activeColorway?.code)
    .sort((a, b) => SIZE_ORDER.indexOf(a.size) - SIZE_ORDER.indexOf(b.size));

  const effectiveSize =
    selectedSize ?? (variantsForColor.length === 1 ? variantsForColor[0]?.size ?? null : null);

  const activeVariant = effectiveSize
    ? variantsForColor.find((v) => v.size === effectiveSize)
    : undefined;

  const categoryMeta = state.categories.find((c) => c.slug === product.category);
  const isSaved = state.wishlist.includes(product.id);

  const pairedProducts = product.pairedProductIds
    .map((id) => state.products.find((p) => p.id === id && p.status === 'published'))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const measurementSizes = Object.keys(product.measurementsCm);
  const measurementKeys =
    measurementSizes[0] && product.measurementsCm[measurementSizes[0]]
      ? Object.keys(product.measurementsCm[measurementSizes[0]] ?? {})
      : [];

  const handleAddToBag = () => {
    setStockError(null);
    if (!effectiveSize) {
      setSizeReminder(true);
      setSizeShakeTick((n) => n + 1);
      firstAvailableSizeRef.current?.focus();
      return;
    }

    const variant = variantsForColor.find((v) => v.size === effectiveSize);
    if (!variant || variant.stock <= 0) {
      setStockError(t('ctaSizeUnavailable'));
      return;
    }

    const res = addToCartAction(product.id, variant.sku, 1);
    if (!res.ok) {
      setStockError(
        locale === 'en'
          ? `Maximum atelier stock (${variant.stock}) is already in your bag.`
          : `Stok maksimum (${variant.stock} potong) sudah berada di tas belanja Anda.`
      );
      return;
    }

    setSizeReminder(false);
    announce(t('addedToBagAnnouncement'));
    openCart();
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-8 lg:py-14 flex flex-col gap-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
        <AppLink href="/collections" className="hover:text-ink py-1">
          {t('navCollections')}
        </AppLink>
        <span aria-hidden="true">/</span>
        {categoryMeta && (
          <>
            <AppLink href={`/collections/${categoryMeta.slug}`} className="hover:text-ink py-1">
              {pick(categoryMeta.name)}
            </AppLink>
            <span aria-hidden="true">/</span>
          </>
        )}
        <span className="text-ink">{pick(product.name)}</span>
      </nav>

      {/* Main Split Gallery + Purchase Column */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-start">
        {/* Left: Gallery */}
        <div className="md:col-span-7">
          {/* Mobile Snap Gallery */}
          <div className="md:hidden flex flex-col gap-3">
            <div
              className="carousel-snap-track"
              onScroll={(e) => {
                const el = e.currentTarget;
                const idx = Math.round(el.scrollLeft / Math.max(1, el.clientWidth));
                setMobileSlideIndex(idx);
              }}
            >
              {galleryMedia.map((media, idx) => (
                <button
                  key={media.id}
                  type="button"
                  onClick={() => setZoomMedia(media)}
                  aria-label={`${pick(media.alt)}: ${locale === 'en' ? 'Zoom image' : 'Perbesar foto'}`}
                  className="w-full shrink-0 snap-center bg-surface relative text-left"
                >
                  <AppImage
                    src={media.src}
                    alt={pick(media.alt)}
                    width={media.width}
                    height={media.height}
                    priority={idx === 0 ? 'high' : 'default'}
                    className="w-full h-auto object-cover"
                  />
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between text-xs text-ink-muted tabular-nums">
              <span>
                {mobileSlideIndex + 1} / {galleryMedia.length}
              </span>
              <span>{locale === 'en' ? 'Tap image to zoom' : 'Ketuk foto untuk memperbesar'}</span>
            </div>
          </div>

          {/* Desktop Vertical Editorial Stack */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeColorway?.code ?? 'default'}
              initial={reducedMotion ? undefined : { opacity: 0.45, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0.45 }}
              transition={{ duration: DURATIONS.swap, ease: EASE_OUT_EDITORIAL }}
              className="hidden md:flex flex-col gap-5"
            >
              {galleryMedia.map((media, idx) => (
                <button
                  key={media.id}
                  type="button"
                  onClick={() => setZoomMedia(media)}
                  aria-label={`${pick(media.alt)}: ${locale === 'en' ? 'Zoom image' : 'Perbesar foto'}`}
                  className="group relative bg-surface overflow-hidden text-left"
                >
                  <AppImage
                    src={media.src}
                    alt={pick(media.alt)}
                    width={media.width}
                    height={media.height}
                    priority={idx === 0 ? 'high' : 'default'}
                    className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 bg-canvas/90 border border-line text-ink opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <MagnifyingGlassPlus size={16} weight="light" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Sticky Purchase Column */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATIONS.reveal, ease: EASE_OUT_EDITORIAL }}
          className="md:col-span-5 md:sticky md:top-24 flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2 border-b border-line pb-5">
            <p className="t-eyebrow text-accent">{product.collectionTag}</p>
            <h1 className="t-display text-ink">{pick(product.name)}</h1>
            <p className="text-sm text-ink-muted">{pick(product.subtitle)}</p>
            <PriceTag amount={product.price} className="text-lg font-medium text-ink pt-1" />
          </div>

          {/* Colorway Selector */}
          {activeColorway && (
            <div className="flex flex-col gap-2.5">
              <p className="text-xs text-ink-muted">
                {t('filterColor')}: <span className="text-ink font-medium">{pick(activeColorway.label)}</span>
              </p>
              <div role="radiogroup" aria-label={t('filterColor')} className="flex flex-wrap gap-2">
                {product.colorways.map((cw) => {
                  const active = cw.code === activeColorway.code;
                  return (
                    <motion.button
                      key={cw.code}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      aria-label={pick(cw.label)}
                      whileTap={reducedMotion ? undefined : { scale: 0.92 }}
                      transition={SPRING_TACTILE}
                      onClick={() => {
                        setSelectedColorCode(cw.code);
                        setSelectedSize(null);
                      }}
                      className={clsx(
                        'relative min-w-11 min-h-11 flex items-center justify-center rounded-full border transition-colors',
                        active ? 'border-transparent' : 'border-transparent hover:border-control'
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="pdp-color-ring"
                          transition={reducedMotion ? { duration: 0 } : SPRING_PILL}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full border border-accent"
                        />
                      )}
                      <span
                        aria-hidden="true"
                        className="relative z-10 w-7 h-7 rounded-full border border-control"
                        style={{ backgroundColor: cw.hex }}
                      />
                    </motion.button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Size Selector + Size Guide */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-ink-muted">
                {t('filterSize')}:{' '}
                <span className="text-ink font-medium">{effectiveSize ?? '-'}</span>
              </span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 min-h-10 px-2 text-xs text-ink hover:text-accent underline underline-offset-4 decoration-accent"
              >
                <Ruler size={15} weight="light" aria-hidden="true" />
                <span>{t('ctaSizeGuide')}</span>
              </button>
            </div>

            <div role="radiogroup" aria-label={t('filterSize')} className="flex flex-wrap gap-2">
              {(() => {
                const firstAvailableSku = variantsForColor.find((v) => v.stock > 0)?.sku;
                return variantsForColor.map((variant) => {
                  const isSelected = effectiveSize === variant.size;
                  const soldOut = variant.stock <= 0;

                  return (
                    <button
                      key={variant.sku}
                      ref={variant.sku === firstAvailableSku ? firstAvailableSizeRef : undefined}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={soldOut}
                      aria-label={
                        soldOut
                          ? `${variant.size} (${t('stockOut')})`
                          : variant.size
                      }
                      onClick={() => {
                        setSelectedSize(variant.size);
                        setSizeReminder(false);
                        setStockError(null);
                      }}
                      className={clsx(
                        'relative min-w-12 min-h-11 px-3.5 border rounded-[2px] text-xs font-medium transition-colors',
                        soldOut
                          ? 'border-line text-ink-muted/50 line-through bg-surface/50'
                          : isSelected
                            ? 'text-canvas border-ink'
                            : 'border-control text-ink hover:border-ink hover:bg-surface'
                      )}
                    >
                      {isSelected && !soldOut && (
                        <motion.span
                          layoutId="pdp-size-pill"
                          transition={reducedMotion ? { duration: 0 } : SPRING_PILL}
                          aria-hidden="true"
                          className="absolute inset-0 bg-ink"
                        />
                      )}
                      <span className="relative z-10">{variant.size}</span>
                    </button>
                  );
                });
              })()}
            </div>

            {sizeReminder && (
              <motion.p
                key={sizeShakeTick}
                role="alert"
                animate={reducedMotion ? undefined : { x: ERROR_SHAKE_KEYFRAMES }}
                transition={{ duration: 0.3 }}
                className="text-xs text-danger font-medium"
              >
                {t('selectSizeReminder')}
              </motion.p>
            )}

            {/* Factual Stock Readout */}
            {activeVariant && (
              <div className="pt-1">
                {activeVariant.stock === 0 ? (
                  <StatusBadge tone="error" label={t('stockOut')} />
                ) : activeVariant.stock <= 3 ? (
                  <StatusBadge
                    tone="accent"
                    label={`${t('stockLimitedPrefix')} ${activeVariant.stock} ${t('stockLimitedUnit')}`}
                  />
                ) : (
                  <StatusBadge tone="success" label={t('stockAvailable')} />
                )}
              </div>
            )}

            <p className="text-xs text-ink-muted pt-1">{pick(product.modelFitNote)}</p>
          </div>

          {stockError && (
            <p role="alert" className="text-xs text-danger font-medium">
              {stockError}
            </p>
          )}

          {/* Primary Actions */}
          <div className="flex items-stretch gap-3">
            <Button
              variant="primary"
              fullWidth
              disabled={Boolean(activeVariant && activeVariant.stock <= 0)}
              onClick={handleAddToBag}
            >
              {activeVariant && activeVariant.stock <= 0
                ? t('ctaSizeUnavailable')
                : t('ctaAddToBag')}
            </Button>
            <Button
              variant="secondary"
              aria-label={isSaved ? t('removeFromWishlist') : t('saveToWishlist')}
              aria-pressed={isSaved}
              onClick={() => toggleWishlistAction(product.id)}
              className="shrink-0 px-3.5"
            >
              <BookmarkSimple
                size={19}
                weight={isSaved ? 'fill' : 'light'}
                aria-hidden="true"
              />
            </Button>
          </div>

          {/* Product Description */}
          <p className="t-body text-sm text-ink-muted pt-2">{pick(product.description)}</p>

          {/* Editorial Specification Accordions */}
          <Accordion
            defaultOpenId="composition"
            items={[
              {
                id: 'composition',
                title: t('compositionCare'),
                content: (
                  <div className="flex flex-col gap-2">
                    <p>{pick(product.composition)}</p>
                    <p>{pick(product.careInstructions)}</p>
                  </div>
                ),
              },
              {
                id: 'origin',
                title: t('cutProportion'),
                content: (
                  <div className="flex flex-col gap-2">
                    <p>{pick(product.originNote)}</p>
                    <p>{pick(product.modelFitNote)}</p>
                  </div>
                ),
              },
              {
                id: 'shipping',
                title: t('shippingReturns'),
                content: (
                  <p>
                    {locale === 'en'
                      ? 'Complimentary insured courier on orders above $290. Unworn garments with atelier tags intact may be returned or exchanged within 14 days.'
                      : 'Gratis pengiriman berasuransi untuk pesanan di atas Rp 4.500.000. Busana yang belum dipakai dengan label utuh dapat ditukar atau dikembalikan dalam 14 hari.'}
                  </p>
                ),
              },
            ]}
          />
        </motion.div>
      </div>

      {/* Paired Garments: Lengkapi Siluet */}
      {pairedProducts.length > 0 && (
        <motion.section
          {...sectionRevealProps(reducedMotion)}
          aria-labelledby="paired-heading"
          className="border-t border-line pt-12 flex flex-col gap-8"
        >
          <h2 id="paired-heading" className="t-display text-ink">
            {t('completeSilhouette')}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-7">
            {pairedProducts.map((paired) => (
              <ProductCard key={paired.id} product={paired} />
            ))}
          </div>
        </motion.section>
      )}

      {/* Size Guide Modal */}
      <ModalDialog
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        title={`${t('ctaSizeGuide')} · ${pick(product.name)}`}
        closeLabel={t('navCloseMenu')}
      >
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs text-ink-muted">{pick(product.modelFitNote)}</p>
            <SegmentedControl
              ariaLabel={locale === 'en' ? 'Measurement unit' : 'Satuan ukuran'}
              value={measureUnit}
              options={[
                { value: 'cm', label: 'CM' },
                { value: 'in', label: 'IN' },
              ]}
              onChange={setMeasureUnit}
              compact
            />
          </div>

          <div className="overflow-x-auto nm-scroll border border-line">
            <table className="w-full text-left text-xs tabular-nums">
              <thead className="bg-surface text-ink-muted border-b border-line">
                <tr>
                  <th className="px-4 py-3 font-medium">{t('filterSize')}</th>
                  {measurementKeys.map((key) => {
                    const labelObj = MEASUREMENT_LABELS[key];
                    return (
                      <th key={key} className="px-4 py-3 font-medium">
                        {labelObj ? pick(labelObj) : key} ({measureUnit})
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {measurementSizes.map((sz) => (
                  <tr key={sz}>
                    <td className="px-4 py-3 font-medium text-ink">{sz}</td>
                    {measurementKeys.map((key) => {
                      const valCm = product.measurementsCm[sz]?.[key] ?? 0;
                      const formatted =
                        measureUnit === 'in' ? (valCm / 2.54).toFixed(1) : String(valCm);
                      return (
                        <td key={key} className="px-4 py-3 text-ink-muted">
                          {formatted}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </ModalDialog>

      {/* Gallery Zoom Modal */}
      <ModalDialog
        open={Boolean(zoomMedia)}
        onClose={() => setZoomMedia(null)}
        title={pick(product.name)}
        closeLabel={t('navCloseMenu')}
        maxWidthClassName="max-w-3xl"
      >
        {zoomMedia && (
          <div className="bg-surface">
            <AppImage
              src={zoomMedia.src}
              alt={pick(zoomMedia.alt)}
              width={zoomMedia.width}
              height={zoomMedia.height}
              priority="eager"
              className="w-full h-auto object-cover"
            />
          </div>
        )}
      </ModalDialog>
    </div>
  );
}
