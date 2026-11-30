'use client';

import { ArrowRight, BookmarkSimple } from '@phosphor-icons/react';
import { clsx } from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import { AppImage } from '@/components/adapters/AppImage';
import { AppLink } from '@/components/adapters/AppLink';
import { PriceTag, StatusBadge } from '@/components/ui/Feedback';
import { SPRING_TACTILE } from '@/lib/motion';
import {
  getProductHoverMedia,
  getProductPrimaryMedia,
  getProductTotalStock,
} from '@/lib/repository';
import { toggleWishlistAction, useDemoStore } from '@/lib/store';
import type { Product } from '@/lib/types';
import { usePreferences } from '@/providers/AppProviders';

export function ProductCard({
  product,
  className,
  featuredLead = false,
}: {
  product: Product;
  className?: string;
  featuredLead?: boolean;
}) {
  const { locale, pick, t } = usePreferences();
  const { state } = useDemoStore();
  const primary = getProductPrimaryMedia(product);
  const hover = getProductHoverMedia(product);
  const totalStock = getProductTotalStock(product);
  const isSaved = state.wishlist.includes(product.id);
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <article
      className={clsx(
        'group flex flex-col gap-3.5 transition-transform duration-500 ease-out md:hover:-translate-y-0.5',
        className
      )}
    >
      <div className="relative bg-surface overflow-hidden">
        {/* Desktop & Fine-Pointer Hover Swap */}
        <AppLink
          href={`/products/${product.slug}`}
          className="product-card-media hidden md:block relative overflow-hidden"
        >
          <AppImage
            src={primary.src}
            alt={pick(primary.alt)}
            width={primary.width}
            height={primary.height}
            className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
          {hover && (
            <AppImage
              src={hover.src}
              alt={pick(hover.alt)}
              width={hover.width}
              height={hover.height}
              priority="low-hidden"
              className="product-card-hover-img absolute inset-0 w-full h-full object-cover opacity-0 transition-[opacity,transform] duration-700 ease-out"
            />
          )}
        </AppLink>

        {/* Mobile Touch Swipe Dual-Image Snap */}
        <div className="md:hidden carousel-snap-track" aria-label={pick(product.name)}>
          <AppLink href={`/products/${product.slug}`} className="w-full shrink-0 snap-center block">
            <AppImage
              src={primary.src}
              alt={pick(primary.alt)}
              width={primary.width}
              height={primary.height}
              className="w-full h-auto object-cover"
            />
          </AppLink>
          {hover && (
            <AppLink href={`/products/${product.slug}`} className="w-full shrink-0 snap-center block">
              <AppImage
                src={hover.src}
                alt={pick(hover.alt)}
                width={hover.width}
                height={hover.height}
                className="w-full h-auto object-cover"
              />
            </AppLink>
          )}
        </div>

        {/* Wishlist Action (>= 44x44 touch target) */}
        <motion.button
          type="button"
          whileHover={reducedMotion ? undefined : { scale: 1.06 }}
          whileTap={reducedMotion ? undefined : { scale: 0.9 }}
          transition={SPRING_TACTILE}
          onClick={() => toggleWishlistAction(product.id)}
          aria-label={
            isSaved
              ? `${t('removeFromWishlist')}: ${pick(product.name)}`
              : `${t('saveToWishlist')}: ${pick(product.name)}`
          }
          aria-pressed={isSaved}
          className="absolute top-2 right-2 z-10 min-w-11 min-h-11 flex items-center justify-center rounded-[2px] bg-canvas/88 text-ink border border-line/60 hover:bg-canvas hover:border-control transition-colors duration-200"
        >
          <motion.span
            key={isSaved ? 'saved' : 'unsaved'}
            initial={reducedMotion ? undefined : { scale: 0.78 }}
            animate={{ scale: 1 }}
            transition={SPRING_TACTILE}
            className="inline-flex items-center justify-center"
          >
            <BookmarkSimple size={17} weight={isSaved ? 'fill' : 'light'} aria-hidden="true" />
          </motion.span>
        </motion.button>

        {totalStock === 0 && (
          <div className="absolute bottom-2.5 left-2.5 z-10">
            <StatusBadge tone="error" label={t('stockOut')} />
          </div>
        )}
      </div>

      {/* Audited Luxury Card Typography Hierarchy */}
      <div className="flex flex-col gap-1.5 pt-0.5">
        <div className="flex items-center justify-between gap-2">
          <span className="t-eyebrow text-[10px] text-ink-muted truncate">
            {product.collectionTag}
          </span>
          <div
            className="flex items-center gap-1.5 shrink-0"
            aria-label={locale === 'en' ? 'Colorways' : 'Pilihan warna'}
          >
            {product.colorways.map((cw) => (
              <span
                key={cw.code}
                title={pick(cw.label)}
                className="w-2.5 h-2.5 rounded-full border border-control/70 inline-block"
                style={{ backgroundColor: cw.hex }}
              />
            ))}
          </div>
        </div>

        <AppLink
          href={`/products/${product.slug}`}
          className={clsx(
            'font-serif font-normal leading-[1.18] tracking-[-0.012em] text-ink hover:text-accent transition-colors duration-300',
            featuredLead ? 'text-xl sm:text-2xl' : 'text-lg sm:text-[1.25rem]'
          )}
        >
          {pick(product.name)}
        </AppLink>

        <p className="text-xs text-ink-muted leading-relaxed truncate">{pick(product.subtitle)}</p>

        <div className="flex items-center justify-between gap-3 pt-1 border-t border-line/60 mt-0.5">
          <PriceTag amount={product.price} className="text-sm font-medium text-ink tabular-nums" />
          <AppLink
            href={`/products/${product.slug}`}
            tabIndex={-1}
            aria-hidden="true"
            className="hidden md:inline-flex items-center gap-1 text-[11px] font-medium text-ink-muted group-hover:text-accent transition-[color,transform] duration-300 group-hover:translate-x-0.5"
          >
            <span>{locale === 'en' ? 'View' : 'Lihat'}</span>
            <ArrowRight size={11} weight="light" />
          </AppLink>
        </div>
      </div>
    </article>
  );
}
