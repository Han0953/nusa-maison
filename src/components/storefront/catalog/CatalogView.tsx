'use client';

import { FadersHorizontal, X } from '@phosphor-icons/react';
import { clsx } from 'clsx';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useMemo, useState } from 'react';
import { AppImage } from '@/components/adapters/AppImage';
import { AppLink } from '@/components/adapters/AppLink';
import { useAppPathname, useAppRouter, useAppSearchParams } from '@/components/adapters/navigation';
import { ProductCard } from '@/components/storefront/catalog/ProductCard';
import { Button } from '@/components/ui/Button';
import { CustomSelect } from '@/components/ui/CustomSelect';
import { EmptyState, ErrorBanner, SkeletonCardGrid } from '@/components/ui/Feedback';
import { SlideDrawer } from '@/components/ui/Overlays';
import { DURATIONS, EASE_OUT_EDITORIAL } from '@/lib/motion';
import {
  filterAndSortProducts,
  type SortOption,
} from '@/lib/repository';
import { clearStorageErrorAction, useDemoStore } from '@/lib/store';
import type { GarmentSize, MaterialTag, ProductCategorySlug } from '@/lib/types';
import { usePreferences } from '@/providers/AppProviders';

const SIZES: GarmentSize[] = ['XS', 'S', 'M', 'L', 'XL', 'OS'];

const COLOR_OPTIONS = [
  { code: 'soga-earth', hex: '#8C4A27', label: { id: 'Tanah Soga', en: 'Soga Earth' } },
  { code: 'obsidian', hex: '#1C1B1A', label: { id: 'Jelaga', en: 'Obsidian' } },
  { code: 'raw-ecru', hex: '#ECE6DA', label: { id: 'Kapur Alami', en: 'Raw Ecru' } },
  { code: 'deep-indigo', hex: '#2B4861', label: { id: 'Nila Tarum', en: 'Deep Indigo' } },
];

const MATERIAL_OPTIONS: Array<{ tag: MaterialTag; label: { id: string; en: string } }> = [
  { tag: 'lurik-atbm', label: { id: 'Lurik ATBM', en: 'ATBM Lurik' } },
  { tag: 'sutra-alam', label: { id: 'Sutra Alam', en: 'Raw Silk' } },
  { tag: 'linen-wol', label: { id: 'Linen-Wol', en: 'Linen-Wool' } },
  { tag: 'katun-poplin', label: { id: 'Katun Poplin', en: 'Cotton Poplin' } },
  { tag: 'wol-katun', label: { id: 'Wol-Katun', en: 'Wool-Cotton' } },
  { tag: 'katun-twill', label: { id: 'Katun Twill', en: 'Cotton Twill' } },
  { tag: 'kulit-nabati', label: { id: 'Kulit Nabati', en: 'Veg-Tanned Leather' } },
];

function desktopGridSpan(index: number): string {
  const pos = index % 6;
  if (pos === 0) return 'lg:col-span-6';
  if (pos === 1 || pos === 2) return 'lg:col-span-3';
  return 'lg:col-span-4';
}

export function CatalogView({
  fixedCategory,
}: {
  fixedCategory?: ProductCategorySlug;
}) {
  const router = useAppRouter();
  const pathname = useAppPathname();
  const searchParams = useAppSearchParams();
  const { locale, pick, t } = usePreferences();
  const { state, hydrated, storageError } = useDemoStore();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const reducedMotion = Boolean(useReducedMotion());

  const selectedSizes = useMemo(
    () => (searchParams.get('size')?.split(',').filter(Boolean) ?? []),
    [searchParams]
  );
  const selectedColors = useMemo(
    () => (searchParams.get('color')?.split(',').filter(Boolean) ?? []),
    [searchParams]
  );
  const selectedMaterials = useMemo(
    () =>
      (searchParams.get('material')?.split(',').filter(Boolean) ?? []) as MaterialTag[],
    [searchParams]
  );
  const sort = (searchParams.get('sort') as SortOption | null) ?? 'featured';

  const activeCategoryMeta = useMemo(
    () =>
      fixedCategory
        ? state.categories.find((c) => c.slug === fixedCategory)
        : undefined,
    [fixedCategory, state.categories]
  );

  const updateQueryParam = useCallback(
    (key: string, values: string[] | string | null) => {
      const next = new URLSearchParams(searchParams.toString());
      if (Array.isArray(values)) {
        if (values.length === 0) {
          next.delete(key);
        } else {
          next.set(key, values.join(','));
        }
      } else if (!values || values === 'featured') {
        next.delete(key);
      } else {
        next.set(key, values);
      }
      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const toggleMultiParam = (key: string, current: string[], value: string) => {
    const exists = current.includes(value);
    const updated = exists ? current.filter((v) => v !== value) : [...current, value];
    updateQueryParam(key, updated);
  };

  const clearAllFilters = () => {
    router.replace(pathname, { scroll: false });
  };

  const products = useMemo(
    () =>
      filterAndSortProducts(state.products, {
        category: fixedCategory ?? 'all',
        sizes: selectedSizes,
        colors: selectedColors,
        materials: selectedMaterials,
        sort,
      }),
    [state.products, fixedCategory, selectedSizes, selectedColors, selectedMaterials, sort]
  );

  const activeFilterCount =
    selectedSizes.length + selectedColors.length + selectedMaterials.length;

  const filterControls = (
    <div className="flex flex-col gap-6">
      {/* Category Links */}
      <div className="flex flex-col gap-2.5">
        <p className="t-meta uppercase text-ink-muted">{t('filterCategory')}</p>
        <div className="flex flex-wrap gap-2">
          <AppLink
            href="/collections"
            onClick={() => setMobileFilterOpen(false)}
            className={clsx(
              'min-h-10 px-3.5 py-2 border rounded-[2px] text-xs font-medium inline-flex items-center transition-colors',
              !fixedCategory
                ? 'bg-ink text-canvas border-ink'
                : 'border-control text-ink hover:bg-surface'
            )}
          >
            {t('allCategories')}
          </AppLink>
          {state.categories.map((cat) => (
            <AppLink
              key={cat.slug}
              href={`/collections/${cat.slug}`}
              onClick={() => setMobileFilterOpen(false)}
              className={clsx(
                'min-h-10 px-3.5 py-2 border rounded-[2px] text-xs font-medium inline-flex items-center transition-colors',
                fixedCategory === cat.slug
                  ? 'bg-ink text-canvas border-ink'
                  : 'border-control text-ink hover:bg-surface'
              )}
            >
              {pick(cat.name)}
            </AppLink>
          ))}
        </div>
      </div>

      {/* Size Filter */}
      <div className="flex flex-col gap-2.5">
        <p className="t-meta uppercase text-ink-muted">{t('filterSize')}</p>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((sz) => {
            const active = selectedSizes.includes(sz);
            return (
              <button
                key={sz}
                type="button"
                aria-pressed={active}
                onClick={() => toggleMultiParam('size', selectedSizes, sz)}
                className={clsx(
                  'min-w-11 min-h-11 px-3 border rounded-[2px] text-xs font-medium transition-colors',
                  active
                    ? 'bg-ink text-canvas border-ink'
                    : 'border-control text-ink hover:bg-surface'
                )}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Swatch Filter */}
      <div className="flex flex-col gap-2.5">
        <p className="t-meta uppercase text-ink-muted">{t('filterColor')}</p>
        <div className="flex flex-wrap gap-2">
          {COLOR_OPTIONS.map((c) => {
            const active = selectedColors.includes(c.code);
            return (
              <button
                key={c.code}
                type="button"
                aria-pressed={active}
                onClick={() => toggleMultiParam('color', selectedColors, c.code)}
                className={clsx(
                  'inline-flex items-center gap-2 min-h-11 px-3 border rounded-[2px] text-xs transition-colors',
                  active
                    ? 'border-accent bg-surface text-ink font-medium'
                    : 'border-control text-ink-muted hover:text-ink'
                )}
              >
                <span
                  aria-hidden="true"
                  className="w-3.5 h-3.5 rounded-full border border-control shrink-0"
                  style={{ backgroundColor: c.hex }}
                />
                <span>{pick(c.label)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Material Filter */}
      <div className="flex flex-col gap-2.5">
        <p className="t-meta uppercase text-ink-muted">{t('filterMaterial')}</p>
        <div className="flex flex-wrap gap-2">
          {MATERIAL_OPTIONS.map((m) => {
            const active = selectedMaterials.includes(m.tag);
            return (
              <button
                key={m.tag}
                type="button"
                aria-pressed={active}
                onClick={() => toggleMultiParam('material', selectedMaterials, m.tag)}
                className={clsx(
                  'min-h-10 px-3 py-2 border rounded-[2px] text-xs transition-colors',
                  active
                    ? 'bg-ink text-canvas border-ink'
                    : 'border-control text-ink-muted hover:text-ink'
                )}
              >
                {pick(m.label)}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-10 lg:py-16 flex flex-col gap-10">
      {/* Editorial Header */}
      <motion.div
        initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATIONS.reveal, ease: EASE_OUT_EDITORIAL }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-line pb-8"
      >
        <div className="lg:col-span-8 flex flex-col gap-3">
          <p className="t-eyebrow text-accent">ARSIP AW26 · JAKARTA</p>
          <h1 className="t-hero text-ink">
            {activeCategoryMeta ? pick(activeCategoryMeta.name) : t('navCollections')}
          </h1>
          <p className="t-lead text-ink-muted">
            {activeCategoryMeta
              ? pick(activeCategoryMeta.description)
              : locale === 'en'
                ? 'Seasonal ready-to-wear and vegetable-tanned leather pieces constructed in Jakarta.'
                : 'Koleksi busana siap pakai dan objek kulit samak nabati yang dirancang dan dijahit di Jakarta.'}
          </p>
        </div>

        {activeCategoryMeta && (
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <div className="w-36 bg-surface overflow-hidden border border-line">
              <AppImage
                src={activeCategoryMeta.imageSrc}
                alt={pick(activeCategoryMeta.name)}
                width={activeCategoryMeta.width}
                height={activeCategoryMeta.height}
                priority="eager"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        )}
      </motion.div>

      {storageError && (
        <ErrorBanner
          message={storageError}
          actionLabel={t('reloadCatalog')}
          onAction={() => {
            clearStorageErrorAction();
            router.refresh();
          }}
        />
      )}

      {/* Utility Filter Bar */}
      <div className="flex flex-col gap-4 border-b border-line pb-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Category Pills Desktop + Mobile Filter Trigger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="nm-interactive-chip lg:hidden inline-flex items-center gap-2 min-h-11 px-4 border border-control rounded-[2px] text-xs font-medium text-ink hover:bg-surface"
            >
              <FadersHorizontal size={16} weight="light" aria-hidden="true" />
              <span>
                {t('ctaFilterSort')}
                {activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
              </span>
            </button>

            <div className="hidden lg:flex items-center gap-2">
              <AppLink
                href="/collections"
                className={clsx(
                  'nm-interactive-chip min-h-10 px-3.5 py-2 border rounded-[2px] text-xs font-medium inline-flex items-center',
                  !fixedCategory
                    ? 'bg-ink text-canvas border-ink'
                    : 'border-line text-ink-muted hover:text-ink hover:border-control'
                )}
              >
                {t('allCategories')}
              </AppLink>
              {state.categories.map((cat) => (
                <AppLink
                  key={cat.slug}
                  href={`/collections/${cat.slug}`}
                  className={clsx(
                    'nm-interactive-chip min-h-10 px-3.5 py-2 border rounded-[2px] text-xs font-medium inline-flex items-center',
                    fixedCategory === cat.slug
                      ? 'bg-ink text-canvas border-ink'
                      : 'border-line text-ink-muted hover:text-ink hover:border-control'
                  )}
                >
                  {pick(cat.name)}
                </AppLink>
              ))}
            </div>
          </div>

          {/* Right: Desktop quick filters trigger + Sort + Count */}
          <div className="flex items-center gap-3 ml-auto">
            <span className="t-eyebrow text-ink-muted tabular-nums">
              {products.length} {t('garmentCountSuffix')}
            </span>

            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="nm-interactive-chip hidden lg:inline-flex items-center gap-2 min-h-11 px-3.5 border border-control rounded-[2px] text-xs font-medium text-ink hover:bg-surface"
            >
              <FadersHorizontal size={16} weight="light" aria-hidden="true" />
              <span>
                {t('ctaFilterSort')}
                {activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
              </span>
            </button>

            <div className="flex items-center gap-2 min-w-[175px]">
              <span id="catalog-sort-label" className="sr-only">
                {t('sortLabel')}
              </span>
              <CustomSelect
                id="catalog-sort"
                labelledBy="catalog-sort-label"
                value={sort}
                align="right"
                onChange={(val) => updateQueryParam('sort', val)}
                options={[
                  { value: 'featured', label: t('sortFeatured') },
                  { value: 'newest', label: t('sortNewest') },
                  { value: 'price-asc', label: t('sortPriceAsc') },
                  { value: 'price-desc', label: t('sortPriceDesc') },
                ]}
                className="w-full"
              />
            </div>
          </div>
        </div>

        {/* Active Filter Chips */}
        <AnimatePresence>
          {activeFilterCount > 0 && (
            <motion.div
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: DURATIONS.hover, ease: EASE_OUT_EDITORIAL }}
              className="flex flex-wrap items-center gap-2"
            >
              {selectedSizes.map((sz) => (
                <button
                  key={`chip-sz-${sz}`}
                  type="button"
                  onClick={() => toggleMultiParam('size', selectedSizes, sz)}
                  className="inline-flex items-center gap-1.5 min-h-9 px-2.5 border border-control bg-surface rounded-[2px] text-xs text-ink hover:border-ink transition-colors"
                >
                  <span>{t('filterSize')}: {sz}</span>
                  <X size={12} weight="light" aria-hidden="true" />
                </button>
              ))}
              {selectedColors.map((col) => (
                <button
                  key={`chip-col-${col}`}
                  type="button"
                  onClick={() => toggleMultiParam('color', selectedColors, col)}
                  className="inline-flex items-center gap-1.5 min-h-9 px-2.5 border border-control bg-surface rounded-[2px] text-xs text-ink hover:border-ink transition-colors"
                >
                  <span>{col}</span>
                  <X size={12} weight="light" aria-hidden="true" />
                </button>
              ))}
              {selectedMaterials.map((mat) => (
                <button
                  key={`chip-mat-${mat}`}
                  type="button"
                  onClick={() => toggleMultiParam('material', selectedMaterials, mat)}
                  className="inline-flex items-center gap-1.5 min-h-9 px-2.5 border border-control bg-surface rounded-[2px] text-xs text-ink hover:border-ink transition-colors"
                >
                  <span>{mat}</span>
                  <X size={12} weight="light" aria-hidden="true" />
                </button>
              ))}
              <button
                type="button"
                onClick={clearAllFilters}
                className="min-h-9 px-2 text-xs text-accent underline underline-offset-4"
              >
                {t('clearFilters')}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Product Grid */}
      {!hydrated ? (
        <SkeletonCardGrid count={6} />
      ) : products.length === 0 ? (
        <EmptyState
          body={t('emptyFilterText')}
          actionLabel={t('clearFilters')}
          onAction={clearAllFilters}
        />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-x-4 gap-y-10 sm:gap-x-6 lg:gap-x-7 lg:gap-y-14">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: 0.68,
                delay: reducedMotion ? 0 : Math.min(index, 5) * 0.06,
                ease: EASE_OUT_EDITORIAL,
              }}
              className={clsx('col-span-1', desktopGridSpan(index))}
            >
              <ProductCard product={product} featuredLead={index % 6 === 0} />
            </motion.div>
          ))}
        </div>
      )}

      {/* Filter & Sort Drawer */}
      <SlideDrawer
        open={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        side="right"
        title={t('ctaFilterSort')}
        closeLabel={t('navCloseMenu')}
        footer={
          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              onClick={() => {
                clearAllFilters();
                setMobileFilterOpen(false);
              }}
              className="flex-1"
            >
              {t('resetLabel')}
            </Button>
            <Button
              variant="primary"
              onClick={() => setMobileFilterOpen(false)}
              className="flex-1"
            >
              {t('applyFilters')}
            </Button>
          </div>
        }
      >
        {filterControls}
      </SlideDrawer>
    </div>
  );
}
