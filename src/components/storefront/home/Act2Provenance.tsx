'use client';

import { AppImage } from '@/components/adapters/AppImage';
import { AppLink } from '@/components/adapters/AppLink';
import { useDemoStore } from '@/lib/store';
import { usePreferences } from '@/providers/AppProviders';

export function Act2Provenance() {
  const { state } = useDemoStore();
  const { locale, pick, t } = usePreferences();
  const { provenanceAct } = state.cms;

  return (
    <section
      aria-labelledby="act2-heading"
      className="relative border-b border-line bg-canvas"
    >
      <div className="nm-loom-seam-h h-px w-full bg-border-subtle origin-left" aria-hidden="true" />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-14 py-16 sm:py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Narrative */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col items-start gap-5">
            <h2 id="act2-heading" className="t-display text-ink">
              {pick(provenanceAct.title)}
            </h2>
            <p className="t-body text-ink-muted">{pick(provenanceAct.body)}</p>

            <div className="pt-2">
              <AppLink
                href="/atelier"
                className="inline-flex items-center min-h-11 border-b border-accent text-sm font-medium text-ink hover:text-accent transition-colors"
              >
                {t('ctaProvenance')}
              </AppLink>
            </div>

            {/* Secondary Provenance Studies */}
            <div className="w-full pt-8 mt-4 border-t border-line grid grid-cols-2 gap-4">
              <figure className="flex flex-col gap-2">
                <div className="bg-surface overflow-hidden">
                  <AppImage
                    src="/images/editorial/provenance-raw-silk-macro.webp"
                    alt={
                      locale === 'en'
                        ? 'Unbleached Garut raw silk texture'
                        : 'Tekstur sutra alam Garut tanpa pemutih'
                    }
                    width={1440}
                    height={1080}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <figcaption className="text-xs text-ink-muted">
                  {locale === 'en' ? 'Garut Wild Raw Silk' : 'Sutra Alam Garut'}
                </figcaption>
              </figure>

              <figure className="flex flex-col gap-2">
                <div className="bg-surface overflow-hidden">
                  <AppImage
                    src="/images/editorial/provenance-leather-macro.webp"
                    alt={
                      locale === 'en'
                        ? 'Vegetable-tanned leather saddle stitch macro'
                        : 'Makro jahitan tangan kulit samak nabati'
                    }
                    width={1440}
                    height={1080}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <figcaption className="text-xs text-ink-muted">
                  {locale === 'en' ? 'Vegetable-Tanned Calfskin' : 'Kulit Samak Nabati'}
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Right Clip-Reveal Textile Plate */}
          <figure className="lg:col-span-7 flex flex-col gap-3">
            <div className="nm-provenance-reveal bg-surface overflow-hidden">
              <AppImage
                src={provenanceAct.imageSrc}
                alt={pick(provenanceAct.materialCaption)}
                width={1440}
                height={1080}
                className="w-full h-auto object-cover"
              />
            </div>
            <figcaption className="t-meta text-ink-muted">
              {pick(provenanceAct.materialCaption)}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
