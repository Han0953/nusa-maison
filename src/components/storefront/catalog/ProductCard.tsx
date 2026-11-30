'use client';

import { BookmarkSimple } from '@phosphor-icons/react';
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
}: {
  product: Product;
  className?: string;
}) {
  const { locale, pick, t } = usePreferences();
  const { state } = useDemoStore();
  const primary = getProductPrimaryMedia(product);
  const hover = getProductHoverMedia(product);
  const totalStock = getProductTotalStock(product);
  const isSaved = state.wishlist.includes(product.id);
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <article className={clsx('group flex flex-col gap-3', className)}>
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
            className="w-full h-auto object-cover"
          />
          {hover && (
            <AppImage
              src={hover.src}
              alt={pick(hover.alt)}
              width={hover.width}
              height={hover.height}
              priority="low-hidden"
              className="product-card-hover-img absolute inset-0 w-full h-full object-cover opacity-0 transition-[opacity,transform] duration-300 ease-out"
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
          whileTap={reducedMotion ? undefined : { scale: 0.9 }}
          transition={SPRING_TACTILE}
          onClick={() => toggleWishlistAction(product.id)}
          aria-label={isSaved ? `${t('removeFromWishlist')}: ${pick(product.name)}` : `${t('saveToWishlist')}: ${pick(product.name)}`}
          aria-pressed={isSaved}
          className="absolute top-1.5 right-1.5 z-10 min-w-11 min-h-11 flex items-center justify-center rounded-[2px] bg-canvas/85 text-ink hover:bg-canvas transition-colors"
        >
          <motion.span
            key={isSaved ? 'saved' : 'unsaved'}
            initial={reducedMotion ? undefined : { scale: 0.8 }}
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

      <div className="flex flex-col gap-1">
        <div className="flex items-baseline justify-between gap-3">
          <AppLink
            href={`/products/${product.slug}`}
            className="font-serif text-lg text-ink hover:text-accent transition-colors leading-snug"
          >
            {pick(product.name)}
          </AppLink>
          <PriceTag amount={product.price} className="text-sm text-ink shrink-0" />
        </div>
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs text-ink-muted truncate">{pick(product.subtitle)}</p>
          <div className="flex items-center gap-1 shrink-0" aria-label={locale === 'en' ? 'Colorways' : 'Pilihan warna'}>
            {product.colorways.map((cw) => (
              <span
                key={cw.code}
                title={pick(cw.label)}
                className="w-2.5 h-2.5 rounded-full border border-control/60 inline-block"
                style={{ backgroundColor: cw.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
