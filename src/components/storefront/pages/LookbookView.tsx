'use client';

import { Plus } from '@phosphor-icons/react';
import { clsx } from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import { AppImage } from '@/components/adapters/AppImage';
import { Button } from '@/components/ui/Button';
import { EASE_OUT_EDITORIAL } from '@/lib/motion';
import { useDemoStore } from '@/lib/store';
import { useOverlayUI, usePreferences } from '@/providers/AppProviders';

export function LookbookView() {
  const { state } = useDemoStore();
  const { locale, pick, t } = usePreferences();
  const { openLook } = useOverlayUI();
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-12 lg:py-20 flex flex-col gap-16 lg:gap-24">
      <header className="max-w-2xl flex flex-col gap-3 border-b border-line pb-8">
        <p className="t-meta uppercase text-accent">ARSIP AW26 · LOOKBOOK</p>
        <h1 className="t-display text-ink">{t('navLookbook')}</h1>
        <p className="t-body text-ink-muted">
          {locale === 'en'
            ? 'Five full-length seasonal studies photographed in natural overcast daylight across our Jakarta travertine courtyard. Select any pin or button to inspect individual garments.'
            : 'Lima studi siluet musiman yang dipotret di bawah cahaya alami mendung di halaman travertin Jakarta. Pilih pin atau tombol di bawah foto untuk meninjau tiap busana.'}
        </p>
      </header>

      <div className="flex flex-col gap-20 lg:gap-28">
        {state.lookbooks.map((plate, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <motion.article
              key={plate.id}
              initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EDITORIAL }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div
                className={clsx(
                  'relative bg-surface overflow-hidden',
                  isEven ? 'lg:col-span-7' : 'lg:col-span-7 lg:order-2'
                )}
              >
                <AppImage
                  src={plate.imageSrc}
                  alt={pick(plate.imageAlt)}
                  width={plate.width}
                  height={plate.height}
                  priority={idx === 0 ? 'eager' : 'default'}
                  className="w-full h-auto object-cover"
                />

                <div className="hidden md:block">
                  {plate.pins.map((pin) => {
                    const product = state.products.find((p) => p.id === pin.productId);
                    if (!product) return null;
                    return (
                      <button
                        key={`${plate.id}-${pin.productId}`}
                        type="button"
                        onClick={() => openLook(plate.id)}
                        aria-label={`${pick(product.name)} · ${t('ctaShopLook')}`}
                        style={{
                          left: `${pin.xPercent}%`,
                          top: `${pin.yPercent}%`,
                        }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 min-w-11 min-h-11 flex items-center justify-center group"
                      >
                        <span className="w-7 h-7 rounded-full bg-canvas/95 text-ink border border-control flex items-center justify-center transition-transform duration-150 group-hover:scale-110 group-hover:border-accent">
                          <Plus size={14} weight="light" aria-hidden="true" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                className={clsx(
                  'flex flex-col items-start gap-4',
                  isEven ? 'lg:col-span-5' : 'lg:col-span-5 lg:order-1'
                )}
              >
                <p className="t-meta uppercase text-accent">{plate.chapterCode}</p>
                <h2 className="t-display text-ink">{pick(plate.title)}</h2>
                <p className="t-body text-ink-muted">{pick(plate.caption)}</p>
                <div className="pt-2">
                  <Button variant="secondary" onClick={() => openLook(plate.id)}>
                    {t('ctaShopLook')}
                  </Button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
