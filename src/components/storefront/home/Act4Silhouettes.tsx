'use client';

import { Plus } from '@phosphor-icons/react';
import { clsx } from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import { useMemo } from 'react';
import { AppImage } from '@/components/adapters/AppImage';
import { AppLink } from '@/components/adapters/AppLink';
import { Button } from '@/components/ui/Button';
import { SPRING_TACTILE } from '@/lib/motion';
import { useDemoStore } from '@/lib/store';
import { useOverlayUI, usePreferences } from '@/providers/AppProviders';

export function Act4Silhouettes() {
  const { state } = useDemoStore();
  const { locale, pick, t } = usePreferences();
  const { openLook } = useOverlayUI();
  const reducedMotion = Boolean(useReducedMotion());

  const plates = useMemo(() => {
    const selected = state.cms.silhouetteAct.plateIds
      .map((id) => state.lookbooks.find((l) => l.id === id))
      .filter((l): l is NonNullable<typeof l> => Boolean(l));
    return selected.length > 0 ? selected : state.lookbooks.slice(0, 3);
  }, [state.cms.silhouetteAct.plateIds, state.lookbooks]);

  return (
    <section
      aria-labelledby="act4-heading"
      className="relative border-b border-line bg-canvas"
    >
      <div className="nm-loom-seam-h h-px w-full bg-border-subtle origin-left" aria-hidden="true" />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-14 py-16 sm:py-24 lg:py-28 flex flex-col gap-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-8">
          <div className="flex flex-col gap-2.5 max-w-2xl">
            <p className="t-eyebrow text-accent">
              {locale === 'en' ? 'CHAPTER IV · LOOKBOOK IN PLACE' : 'BAB IV · STUDI RUANG & GERAK'}
            </p>
            <h2 id="act4-heading" className="t-display text-ink">
              {pick(state.cms.silhouetteAct.title)}
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              {locale === 'en'
                ? 'Photographed under overcast daylight to observe how unbleached raw silk, heavy cotton twill, and 340 gsm ATBM lurik react over limestone surfaces.'
                : 'Dipotret di bawah cahaya mendung terbuka untuk melihat bagaimana sutra alam, twill katun berat, dan lurik 340 gsm merespons langkah dan bidang batu kapur.'}
            </p>
          </div>
          <AppLink
            href="/lookbook"
            className="text-sm font-medium text-ink border-b border-accent pb-1 hover:text-accent w-fit shrink-0"
          >
            {locale === 'en' ? 'Open Seasonal Lookbook' : 'Buka Lookbook Musiman'}
          </AppLink>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {plates.map((plate, index) => {
            const colSpan =
              index === 0
                ? 'lg:col-span-7'
                : index === 1
                  ? 'lg:col-span-5 lg:mt-16'
                  : 'lg:col-span-12 lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center pt-6 border-t border-line';

            return (
              <article
                key={plate.id}
                className={clsx('nm-act4-card flex flex-col gap-4', colSpan)}
              >
                <div
                  className={clsx(
                    'relative bg-surface overflow-hidden',
                    index === 2 && 'lg:col-span-7'
                  )}
                >
                  <AppImage
                    src={plate.imageSrc}
                    alt={pick(plate.imageAlt)}
                    width={plate.width}
                    height={plate.height}
                    className="w-full h-auto object-cover transition-transform duration-700 ease-out hover:scale-[1.015]"
                  />

                  {/* Desktop Interactive Hotspot Pins (>= 44x44px hit target) */}
                  <div className="hidden md:block">
                    {plate.pins.map((pin) => {
                      const product = state.products.find((p) => p.id === pin.productId);
                      if (!product) return null;
                      return (
                        <motion.button
                          key={`${plate.id}-${pin.productId}`}
                          type="button"
                          onClick={() => openLook(plate.id)}
                          aria-label={`${pick(product.name)}: ${t('ctaShopLook')}`}
                          whileHover={reducedMotion ? undefined : { scale: 1.12 }}
                          whileTap={reducedMotion ? undefined : { scale: 0.94 }}
                          transition={SPRING_TACTILE}
                          style={{
                            left: `${pin.xPercent}%`,
                            top: `${pin.yPercent}%`,
                          }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 min-w-11 min-h-11 flex items-center justify-center group"
                        >
                          <span className="w-7 h-7 rounded-full bg-canvas/95 text-ink border border-control flex items-center justify-center group-hover:border-accent group-hover:bg-elevated transition-colors">
                            <Plus size={14} weight="light" aria-hidden="true" />
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <div className={clsx('flex flex-col gap-2.5', index === 2 && 'lg:col-span-5')}>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="t-title text-ink">{pick(plate.title)}</h3>
                    <span className="t-eyebrow text-accent shrink-0">{plate.chapterCode}</span>
                  </div>
                  <p className="text-sm text-ink-muted leading-relaxed">{pick(plate.caption)}</p>
                  <div className="pt-1">
                    <Button variant="secondary" onClick={() => openLook(plate.id)}>
                      {t('ctaShopLook')}
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
