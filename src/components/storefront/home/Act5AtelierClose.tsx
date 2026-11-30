'use client';

import { AppImage } from '@/components/adapters/AppImage';
import { AppLink } from '@/components/adapters/AppLink';
import { useDemoStore } from '@/lib/store';
import { usePreferences } from '@/providers/AppProviders';

export function Act5AtelierClose() {
  const { state } = useDemoStore();
  const { locale, pick, t } = usePreferences();
  const { atelierClose } = state.cms;

  return (
    <section
      aria-labelledby="act5-heading"
      className="relative bg-surface text-ink"
    >
      <div className="nm-loom-seam-h h-px w-full bg-border-subtle origin-left" aria-hidden="true" />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-14 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 bg-canvas overflow-hidden">
            <AppImage
              src={atelierClose.imageSrc}
              alt={
                locale === 'en'
                  ? 'Minimalist NUSA MAISON fitting room rack displaying five seasonal silhouettes'
                  : 'Rel besi ruang pas NUSA MAISON menampilkan lima siluet koleksi musim ini'
              }
              width={1920}
              height={1200}
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col items-start gap-5">
            <h2 id="act5-heading" className="t-display text-ink">
              {pick(atelierClose.title)}
            </h2>
            <p className="t-body text-ink-muted">{pick(atelierClose.body)}</p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <AppLink
                href={atelierClose.ctaHref}
                className="inline-flex items-center justify-center min-h-11 px-7 py-3.5 bg-ink text-canvas border border-ink hover:bg-accent hover:border-accent hover:text-accent-ink rounded-[2px] text-sm font-medium tracking-[0.02em] transition-colors duration-150"
              >
                {pick(atelierClose.ctaLabel)}
              </AppLink>
              <AppLink
                href="/atelier"
                className="inline-flex items-center min-h-11 border-b border-accent text-sm font-medium text-ink hover:text-accent"
              >
                {t('ctaProvenance')}
              </AppLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
