'use client';

import { clsx } from 'clsx';
import { AppImage } from '@/components/adapters/AppImage';
import { AppLink } from '@/components/adapters/AppLink';
import { PROVENANCE_STAGES } from '@/data/story-chapters';
import { useDemoStore } from '@/lib/store';
import { usePreferences } from '@/providers/AppProviders';

export function Act2Provenance() {
  const { state } = useDemoStore();
  const { locale, pick, t } = usePreferences();
  const { provenanceAct } = state.cms;

  return (
    <section
      id="asal-material"
      aria-labelledby="act2-heading"
      className="relative border-b border-line bg-canvas"
    >
      <div className="nm-loom-seam-h h-px w-full bg-border-subtle origin-left" aria-hidden="true" />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-14 py-16 sm:py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Chronicle Lead */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col items-start gap-5">
            <p className="t-eyebrow text-accent">
              {locale === 'en' ? 'MATERIAL PROVENANCE · JAVA' : 'HULU MATERIAL · NUSANTARA'}
            </p>
            <h2 id="act2-heading" className="t-display text-ink">
              {pick(provenanceAct.title)}
            </h2>
            <p className="t-body t-dropcap text-ink-muted">{pick(provenanceAct.body)}</p>

            {/* 3-Stage Story Index */}
            <nav
              aria-label={locale === 'en' ? 'Origin chapters' : 'Tahapan asal bahan'}
              className="w-full pt-4 mt-2 border-t border-line flex flex-col divide-y divide-line"
            >
              {PROVENANCE_STAGES.map((stage) => (
                <a
                  key={stage.roman}
                  href={`#hulu-${stage.roman.toLowerCase()}`}
                  className="group py-3 flex items-baseline justify-between gap-4 text-left hover:text-accent transition-colors duration-150"
                >
                  <span className="flex items-baseline gap-3 min-w-0">
                    <span className="t-index text-lg text-accent w-5 shrink-0">{stage.roman}</span>
                    <span className="text-xs sm:text-sm font-medium text-ink group-hover:text-accent truncate">
                      {pick(stage.title)}
                    </span>
                  </span>
                  <span className="text-[11px] text-ink-muted shrink-0 hidden sm:inline">
                    {pick(stage.spec).split('·')[0]?.trim()}
                  </span>
                </a>
              ))}
            </nav>

            <div className="pt-3">
              <AppLink
                href="/atelier"
                className="nm-link-sweep inline-flex items-center min-h-11 border-b border-accent/60 text-sm font-medium text-ink hover:text-accent transition-colors"
              >
                {t('ctaProvenance')}
              </AppLink>
            </div>
          </div>

          {/* Right Documentary Textile Chronicle (3 Extended Material Stages) */}
          <div className="lg:col-span-7 flex flex-col gap-16 sm:gap-20">
            {PROVENANCE_STAGES.map((stage, idx) => {
              const imageSrc = idx === 0 ? provenanceAct.imageSrc : stage.imageSrc;
              const caption = idx === 0 ? pick(provenanceAct.materialCaption) : pick(stage.spec);

              return (
                <article
                  key={stage.roman}
                  id={`hulu-${stage.roman.toLowerCase()}`}
                  className={clsx(
                    'nm-provenance-stage scroll-mt-28 flex flex-col gap-5',
                    idx > 0 && 'pt-10 border-t border-line'
                  )}
                >
                  <figure className="flex flex-col gap-3">
                    <div className="nm-provenance-reveal bg-surface overflow-hidden">
                      <AppImage
                        src={imageSrc}
                        alt={pick(stage.imageAlt)}
                        width={1440}
                        height={1080}
                        className="nm-provenance-img w-full h-auto object-cover"
                      />
                    </div>
                    <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                      <span className="t-eyebrow text-accent">{pick(stage.code)}</span>
                      <span className="t-meta">{caption}</span>
                    </figcaption>
                  </figure>

                  <div className="flex flex-col gap-2.5 max-w-2xl">
                    <h3 className="t-title text-ink">
                      <span className="t-index text-accent mr-2.5">{stage.roman}.</span>
                      {pick(stage.title)}
                    </h3>
                    <p className="t-body text-ink-muted">{pick(stage.body)}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
