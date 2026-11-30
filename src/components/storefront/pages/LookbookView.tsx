'use client';

import { clsx } from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import { AppImage } from '@/components/adapters/AppImage';
import { LookbookHotspotPin } from '@/components/storefront/LookbookHotspotPin';
import { Button } from '@/components/ui/Button';
import { DURATIONS, EASE_OUT_EDITORIAL } from '@/lib/motion';
import { useDemoStore } from '@/lib/store';
import { useOverlayUI, usePreferences } from '@/providers/AppProviders';

export function LookbookView() {
  const { state } = useDemoStore();
  const { locale, pick, t } = usePreferences();
  const { openLook } = useOverlayUI();
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-12 lg:py-20 flex flex-col gap-16 lg:gap-24">
      <motion.header
        initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATIONS.reveal, ease: EASE_OUT_EDITORIAL }}
        className="max-w-2xl flex flex-col gap-3 border-b border-line pb-8"
      >
        <p className="t-eyebrow text-accent">ARSIP AW26 · LOOKBOOK</p>
        <h1 className="t-display text-ink">{t('navLookbook')}</h1>
        <p className="t-lead text-ink-muted">
          {locale === 'en'
            ? 'Five full-length seasonal studies photographed in natural overcast daylight across our Jakarta travertine courtyard. Hover any pin or click below to inspect individual garments.'
            : 'Lima studi siluet musiman yang dipotret di bawah cahaya alami mendung di halaman travertin Jakarta. Arahkan kursor ke ikon tambah untuk meninjau busana tertuju atau buka seluruh tampilan.'}
        </p>
      </motion.header>

      <div className="flex flex-col gap-20 lg:gap-28">
        {state.lookbooks.map((plate, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <motion.article
              key={plate.id}
              initial={reducedMotion ? undefined : { opacity: 0, y: 28 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: DURATIONS.reveal, ease: EASE_OUT_EDITORIAL }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div
                className={clsx(
                  'relative bg-surface overflow-visible',
                  isEven ? 'lg:col-span-7' : 'lg:col-span-7 lg:order-2'
                )}
              >
                <div className="overflow-hidden bg-surface">
                  <AppImage
                    src={plate.imageSrc}
                    alt={pick(plate.imageAlt)}
                    width={plate.width}
                    height={plate.height}
                    priority={idx === 0 ? 'eager' : 'default'}
                    className="w-full h-auto object-cover transition-transform duration-700 ease-out hover:scale-[1.015]"
                  />
                </div>

                <div className="hidden md:block">
                  {plate.pins.map((pin) => {
                    const product = state.products.find((p) => p.id === pin.productId);
                    if (!product) return null;
                    return (
                      <LookbookHotspotPin
                        key={`${plate.id}-${pin.productId}`}
                        pin={pin}
                        product={product}
                        plateId={plate.id}
                        onInspectLook={openLook}
                      />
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
                <p className="t-eyebrow text-accent">{plate.chapterCode}</p>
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
