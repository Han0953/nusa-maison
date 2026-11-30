'use client';

import { ArrowDown } from '@phosphor-icons/react';
import { AppImage, AppPicture } from '@/components/adapters/AppImage';
import { AppLink } from '@/components/adapters/AppLink';
import { dispatchLenisScrollTo } from '@/components/ui/LenisProvider';
import { useDemoStore } from '@/lib/store';
import { usePreferences } from '@/providers/AppProviders';

function renderEditorialHeadline(raw: string) {
  const words = raw.trim().split(/\s+/);
  if (words.length <= 1) return raw;
  const lastWord = words[words.length - 1];
  const leading = words.slice(0, -1).join(' ');
  return (
    <>
      {leading}{' '}
      <span className="t-editorial-italic text-ink">{lastWord}</span>
    </>
  );
}

export function Act1Presence() {
  const { state } = useDemoStore();
  const { locale, pick } = usePreferences();
  const { hero } = state.cms;
  const headlineText = pick(hero.headline);

  return (
    <section
      aria-label={pick(hero.seasonLabel)}
      className="relative min-h-[90svh] lg:min-h-[92svh] flex items-end lg:items-center overflow-hidden border-b border-line bg-surface"
    >
      {/* Background Campaign Plate (LCP Candidate - Single fetchpriority="high") */}
      <div className="nm-hero-plate absolute inset-0 pointer-events-none">
        <AppPicture
          desktopSrc={hero.desktopImageSrc}
          mobileSrc={hero.mobileImageSrc}
          alt={headlineText}
          desktopWidth={1920}
          desktopHeight={1200}
          mobileWidth={900}
          mobileHeight={1200}
          priority="high"
          className="block w-full h-full"
          imgClassName="w-full h-full object-cover object-[72%_20%] md:object-center"
        />
      </div>

      {/* Localized Contrast Scrim */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0 pointer-events-none"
        style={{ background: 'var(--hero-scrim-desktop)' }}
      />
      <div
        aria-hidden="true"
        className="md:hidden absolute inset-0 pointer-events-none"
        style={{ background: 'var(--hero-scrim-mobile)' }}
      />

      {/* Dimensional Foreground Textile Accent Plate (Desktop wide screens) */}
      <div
        aria-hidden="true"
        className="nm-hero-fabric hidden xl:block absolute left-[48%] bottom-10 w-40 border border-line bg-canvas p-1.5 pointer-events-none"
      >
        <AppImage
          src="/images/editorial/hero-fabric-accent.webp"
          alt=""
          width={960}
          height={1280}
          priority="low-hidden"
          className="w-full h-auto object-cover"
        />
        <span className="block pt-1.5 text-[10px] tracking-[0.14em] uppercase text-ink-muted text-center">
          ATBM · 340 GSM
        </span>
      </div>

      {/* Editorial Copy Anchor */}
      <div className="relative z-10 w-full mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-14 pt-24 pb-12 md:py-24">
        <div className="max-w-xl flex flex-col items-start gap-5">
          <p className="nm-hero-eyebrow t-eyebrow text-accent">
            {pick(hero.seasonLabel)}
          </p>
          <div className="overflow-hidden">
            <h1 className="nm-hero-title t-hero text-ink">
              {renderEditorialHeadline(headlineText)}
            </h1>
          </div>
          <p className="nm-hero-sub t-lead text-ink-muted">{pick(hero.subheadline)}</p>
          <div className="nm-hero-actions pt-2 flex flex-wrap items-center gap-5">
            <AppLink
              href={hero.ctaHref}
              className="nm-btn-primary inline-flex items-center justify-center min-h-11 px-7 py-3.5 bg-ink text-canvas border border-ink rounded-[2px] text-sm font-medium tracking-[0.025em] transition-[color,border-color,transform] duration-300 active:scale-[0.97]"
            >
              <span className="relative z-10">{pick(hero.ctaLabel)}</span>
            </AppLink>
            <a
              href="#asal-material"
              onClick={(e) => {
                e.preventDefault();
                dispatchLenisScrollTo({ target: '#asal-material', offset: -64 });
              }}
              className="nm-link-sweep inline-flex items-center gap-2 min-h-11 px-1 text-sm font-medium text-ink hover:text-accent transition-colors duration-300"
            >
              <span>{locale === 'en' ? 'Read Cloth Chronicle' : 'Baca Catatan Kain'}</span>
              <ArrowDown size={14} weight="light" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
