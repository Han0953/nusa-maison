'use client';

import { ArrowRight, Plus } from '@phosphor-icons/react';
import { clsx } from 'clsx';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useRef, useState } from 'react';
import { AppImage } from '@/components/adapters/AppImage';
import { AppLink } from '@/components/adapters/AppLink';
import { PriceTag } from '@/components/ui/Feedback';
import { DURATIONS, EASE_OUT_EDITORIAL, SPRING_TACTILE } from '@/lib/motion';
import { getProductPrimaryMedia } from '@/lib/repository';
import type { LookbookPin, Product } from '@/lib/types';
import { usePreferences } from '@/providers/AppProviders';

export function LookbookHotspotPin({
  pin,
  product,
  plateId,
  onInspectLook,
}: {
  pin: LookbookPin;
  product: Product;
  plateId: string;
  onInspectLook: (plateId: string) => void;
}) {
  const { locale, pick, t } = usePreferences();
  const [hovered, setHovered] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reducedMotion = Boolean(useReducedMotion());

  const media = getProductPrimaryMedia(product);
  const horizontalAlign = pin.xPercent > 56 ? 'right-full mr-3' : 'left-full ml-3';
  const verticalAlign =
    pin.yPercent > 68
      ? 'bottom-0'
      : pin.yPercent < 25
        ? 'top-0'
        : 'top-1/2 -translate-y-1/2';

  const openPreview = () => {
    if (closeTimerRef.current) {
      globalThis.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setHovered(true);
  };

  const scheduleClosePreview = () => {
    if (closeTimerRef.current) {
      globalThis.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = globalThis.setTimeout(() => {
      setHovered(false);
    }, 150);
  };

  return (
    <div
      style={{
        left: `${pin.xPercent}%`,
        top: `${pin.yPercent}%`,
      }}
      onMouseEnter={openPreview}
      onMouseLeave={scheduleClosePreview}
      onFocus={openPreview}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setHovered(false);
        }
      }}
      className={clsx(
        'absolute -translate-x-1/2 -translate-y-1/2',
        hovered ? 'z-30' : 'z-10'
      )}
    >
      <motion.button
        type="button"
        onClick={() => onInspectLook(plateId)}
        aria-label={`${pick(product.name)}: ${t('ctaShopLook')}`}
        aria-expanded={hovered}
        whileHover={reducedMotion ? undefined : { scale: 1.14 }}
        whileTap={reducedMotion ? undefined : { scale: 0.92 }}
        transition={SPRING_TACTILE}
        className="min-w-11 min-h-11 flex items-center justify-center group"
      >
        <span
          className={clsx(
            'w-7 h-7 rounded-full border flex items-center justify-center transition-colors duration-300',
            hovered
              ? 'bg-accent text-accent-ink border-accent'
              : 'bg-canvas/95 text-ink border-control group-hover:border-accent'
          )}
        >
          <Plus size={14} weight="light" aria-hidden="true" />
        </span>
      </motion.button>

      <AnimatePresence>
        {hovered && (
          <motion.div
            role="region"
            aria-label={pick(product.name)}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.95, y: 6 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.95, y: 4 }
            }
            transition={{ duration: DURATIONS.hover, ease: EASE_OUT_EDITORIAL }}
            style={{ boxShadow: 'var(--shadow-float)' }}
            className={clsx(
              'absolute w-64 bg-elevated text-ink border border-control rounded-[2px] p-2.5 flex items-center gap-3 z-40',
              horizontalAlign,
              verticalAlign
            )}
          >
            <AppLink
              href={`/products/${product.slug}`}
              className="w-14 h-[72px] bg-surface overflow-hidden shrink-0 block"
            >
              <AppImage
                src={media.src}
                alt={pick(media.alt)}
                width={media.width}
                height={media.height}
                className="w-full h-full object-cover"
              />
            </AppLink>

            <div className="min-w-0 flex-1 flex flex-col gap-1">
              <AppLink
                href={`/products/${product.slug}`}
                className="font-serif text-base leading-tight text-ink hover:text-accent transition-colors truncate block"
              >
                {pick(product.name)}
              </AppLink>
              <p className="text-[11px] text-ink-muted truncate">{pick(product.subtitle)}</p>
              <PriceTag amount={product.price} className="text-xs font-medium text-ink pt-0.5" />
              <AppLink
                href={`/products/${product.slug}`}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-accent hover:text-ink pt-0.5 transition-colors w-fit"
              >
                <span>{locale === 'en' ? 'View Piece' : 'Lihat Busana'}</span>
                <ArrowRight size={11} weight="light" aria-hidden="true" />
              </AppLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
