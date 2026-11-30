'use client';

import { AppImage, AppPicture } from '@/components/adapters/AppImage';
import { AppLink } from '@/components/adapters/AppLink';
import { useDemoStore } from '@/lib/store';
import { usePreferences } from '@/providers/AppProviders';

export function Act1Presence() {
  const { state } = useDemoStore();
  const { pick } = usePreferences();
  const { hero } = state.cms;

  return (
    <section
      aria-label={pick(hero.seasonLabel)}
      className="relative min-h-[88svh] lg:min-h-[90svh] flex items-end lg:items-center overflow-hidden border-b border-line bg-surface"
    >
      {/* Background Campaign Plate (LCP Candidate - Single fetchpriority="high") */}
      <div className="nm-hero-plate absolute inset-0 pointer-events-none">
        <AppPicture
          desktopSrc={hero.desktopImageSrc}
          mobileSrc={hero.mobileImageSrc}
          alt={pick(hero.headline)}
          desktopWidth={1920}
          desktopHeight={1200}
          mobileWidth={900}
          mobileHeight={1200}
          priority="high"
          className="block w-full h-full"
          imgClassName="w-full h-full object-cover object-[72%_20%] md:object-center"
        />
      </div>

      {/* Localized Contrast Scrim (R-25: keeps model clear while guaranteeing >10:1 text contrast) */}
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

      {/* Dimensional Foreground Textile Accent Plate (Desktop wide screens only, nestled in empty limestone zone) */}
      <div
        aria-hidden="true"
        className="nm-hero-fabric hidden xl:block absolute left-[46%] bottom-10 w-40 border border-line bg-canvas p-1.5 pointer-events-none"
      >
        <AppImage
          src="/images/editorial/hero-fabric-accent.webp"
          alt=""
          width={960}
          height={1280}
          priority="low-hidden"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Editorial Copy Anchor */}
      <div className="relative z-10 w-full mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-14 pt-24 pb-10 md:py-24">
        <div className="max-w-xl flex flex-col items-start gap-5">
          <p className="t-meta uppercase text-accent font-medium">
            {pick(hero.seasonLabel)}
          </p>
          <h1 className="t-hero text-ink">{pick(hero.headline)}</h1>
          <p className="t-body text-ink-muted">{pick(hero.subheadline)}</p>
          <div className="pt-2">
            <AppLink
              href={hero.ctaHref}
              className="inline-flex items-center justify-center min-h-11 px-7 py-3.5 bg-ink text-canvas border border-ink hover:bg-accent hover:border-accent hover:text-accent-ink rounded-[2px] text-sm font-medium tracking-[0.02em] transition-colors duration-150"
            >
              {pick(hero.ctaLabel)}
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
