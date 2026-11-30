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
      className="relative bg-surface text-ink border-b border-line"
    >
      <div className="nm-loom-seam-h h-px w-full bg-border-subtle origin-left" aria-hidden="true" />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-14 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="nm-act5-plate lg:col-span-7 bg-canvas overflow-hidden border border-line">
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

          <div className="nm-act5-copy lg:col-span-5 flex flex-col items-start gap-5">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 shrink-0 border border-line bg-canvas overflow-hidden">
                <AppImage
                  src="/images/brand/brand-emblem.webp"
                  alt=""
                  width={1024}
                  height={1024}
                  priority="low-hidden"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="t-eyebrow text-accent">
                {locale === 'en' ? 'ATELIER CARE · ARCHIVE' : 'PERAWATAN & ARSIP ATELIER'}
              </p>
            </div>

            <h2 id="act5-heading" className="t-display text-ink">
              {pick(atelierClose.title)}
            </h2>
            <p className="t-body text-ink-muted">{pick(atelierClose.body)}</p>

            <dl className="w-full grid grid-cols-2 gap-4 border-y border-line py-4 text-xs">
              <div>
                <dt className="t-eyebrow text-ink-muted">
                  {locale === 'en' ? 'Jakarta Atelier' : 'Atelier Jakarta'}
                </dt>
                <dd className="text-ink mt-1 font-medium">Kemang Selatan · 10:00-18:00</dd>
              </div>
              <div>
                <dt className="t-eyebrow text-ink-muted">
                  {locale === 'en' ? 'Garment Service' : 'Layanan Jahitan'}
                </dt>
                <dd className="text-ink mt-1 font-medium">
                  {locale === 'en' ? 'Horn button & hem care' : 'Penggantian kancing & kelim'}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <AppLink
                href={atelierClose.ctaHref}
                className="nm-btn-primary inline-flex items-center justify-center min-h-11 px-7 py-3.5 bg-ink text-canvas border border-ink rounded-[2px] text-sm font-medium tracking-[0.025em] transition-[color,border-color,transform] duration-300 active:scale-[0.97]"
              >
                <span className="relative z-10">{pick(atelierClose.ctaLabel)}</span>
              </AppLink>
              <AppLink
                href="/atelier"
                className="nm-link-sweep inline-flex items-center min-h-11 border-b border-accent/60 text-sm font-medium text-ink hover:text-accent transition-colors"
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
