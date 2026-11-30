'use client';

import { CaretLeft, CaretRight } from '@phosphor-icons/react';
import { clsx } from 'clsx';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppImage } from '@/components/adapters/AppImage';
import { AppLink } from '@/components/adapters/AppLink';
import { IconButton } from '@/components/ui/Button';
import { PriceTag } from '@/components/ui/Feedback';
import { getProductPrimaryMedia } from '@/lib/repository';
import { useDemoStore } from '@/lib/store';
import { usePreferences } from '@/providers/AppProviders';

const ROMAN_INDICES = ['I', 'II', 'III', 'IV', 'V'];

export function Act3CollectionPeak() {
  const { state } = useDemoStore();
  const { locale, pick } = usePreferences();

  const featuredProducts = useMemo(() => {
    const published = state.products.filter((p) => p.status === 'published');
    const featured = published.filter((p) => p.featured);
    return (featured.length >= 3 ? featured : published).slice(0, 5);
  }, [state.products]);

  // Mobile/Tablet native scroll-snap carousel state
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [liveStatus, setLiveStatus] = useState('');
  const pendingIndexRef = useRef<number | null>(null);
  const settledTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const computeNearestSlide = useCallback((): number => {
    const track = trackRef.current;
    if (!track) return 0;
    const slides = Array.from(track.children) as HTMLElement[];
    if (slides.length === 0) return 0;
    const center = track.scrollLeft + track.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Number.POSITIVE_INFINITY;
    slides.forEach((el, idx) => {
      const slideCenter = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(slideCenter - center);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    return bestIdx;
  }, []);

  const scrollToSlide = useCallback(
    (targetIdx: number) => {
      const track = trackRef.current;
      if (!track || featuredProducts.length === 0) return;
      const wrapped =
        ((targetIdx % featuredProducts.length) + featuredProducts.length) %
        featuredProducts.length;
      const slideEl = track.children[wrapped] as HTMLElement | undefined;
      if (!slideEl) return;
      pendingIndexRef.current = wrapped;
      setActiveIndex(wrapped);
      track.scrollTo({
        left: slideEl.offsetLeft - 16,
        behavior: 'auto',
      });
    },
    [featuredProducts.length]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleSettled = () => {
      const idx = computeNearestSlide();
      pendingIndexRef.current = null;
      setActiveIndex(idx);
      const count = featuredProducts.length;
      setLiveStatus(
        locale === 'en' ? `Slide ${idx + 1} of ${count}` : `Siluet ${idx + 1} dari ${count}`
      );
    };

    const supportsScrollEnd = 'onscrollend' in window;
    let rafId = 0;
    const onScroll = () => {
      if (pendingIndexRef.current === null) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const nearest = computeNearestSlide();
          setActiveIndex((prev) => (prev === nearest ? prev : nearest));
        });
      }
      if (!supportsScrollEnd) {
        if (settledTimerRef.current !== null) globalThis.clearTimeout(settledTimerRef.current);
        settledTimerRef.current = globalThis.setTimeout(handleSettled, 140);
      }
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener('scrollend', handleSettled);
    }

    return () => {
      cancelAnimationFrame(rafId);
      if (settledTimerRef.current !== null) globalThis.clearTimeout(settledTimerRef.current);
      track.removeEventListener('scroll', onScroll);
      if (supportsScrollEnd) {
        track.removeEventListener('scrollend', handleSettled);
      }
    };
  }, [computeNearestSlide, featuredProducts.length, locale]);

  return (
    <section
      id="bab-koleksi"
      aria-labelledby="act3-heading"
      className="nm-act3-section relative border-b border-line bg-surface/40 overflow-hidden"
    >
      <div className="nm-loom-seam-h h-px w-full bg-border-subtle origin-left" aria-hidden="true" />

      {/* Desktop Pinned Horizontal Showcase (>= 1024px) */}
      <div className="hidden lg:flex lg:min-h-[92svh] lg:flex-col lg:justify-center py-12">
        <div className="mx-auto w-full max-w-[1440px] px-14 mb-6 flex items-end justify-between gap-8">
          <div className="max-w-lg flex flex-col gap-3">
            <p className="t-eyebrow text-accent">
              {locale === 'en' ? 'CHAPTER III · SILHOUETTE STUDY' : 'BAB III · KURASI SILUET'}
            </p>
            <h2 id="act3-heading" className="t-display text-ink">
              {pick(state.cms.collectionAct.title)}
            </h2>
            <p className="t-body text-sm text-ink-muted">{pick(state.cms.collectionAct.body)}</p>
          </div>
          <div className="flex flex-col items-end gap-2 shrink-0">
            <div className="nm-act3-counter t-eyebrow text-ink-muted tabular-nums">
              {featuredProducts.length} {locale === 'en' ? 'Featured Pieces' : 'Siluet Unggulan'}
            </div>
            <div className="w-40 h-px bg-line overflow-hidden" aria-hidden="true">
              <div className="nm-act3-progress w-full h-full bg-accent origin-left scale-x-0" />
            </div>
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <div
            className="nm-act3-track flex items-stretch gap-8 pl-14 pr-20"
            style={{ willChange: 'transform' }}
          >
            {featuredProducts.map((product, idx) => {
              const media = getProductPrimaryMedia(product);
              return (
                <article
                  key={product.id}
                  className="nm-act3-card shrink-0 w-[34vw] xl:w-[30vw] max-w-[440px] flex flex-col gap-3.5"
                >
                  <div className="flex items-center justify-between text-xs text-ink-muted">
                    <span className="t-index text-base text-accent">{ROMAN_INDICES[idx] ?? idx + 1}</span>
                    <span className="t-eyebrow">{product.collectionTag}</span>
                  </div>
                  <AppLink
                    href={`/products/${product.slug}`}
                    className="group block bg-surface overflow-hidden"
                  >
                    <AppImage
                      src={media.src}
                      alt={pick(media.alt)}
                      width={media.width}
                      height={media.height}
                      className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </AppLink>
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="min-w-0">
                      <AppLink
                        href={`/products/${product.slug}`}
                        className="font-serif text-xl text-ink hover:text-accent block truncate transition-colors"
                      >
                        {pick(product.name)}
                      </AppLink>
                      <p className="text-xs text-ink-muted truncate">{pick(product.subtitle)}</p>
                    </div>
                    <PriceTag amount={product.price} className="text-sm text-ink shrink-0" />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Native Touch Carousel (< 1024px) */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={pick(state.cms.collectionAct.title)}
        className="lg:hidden py-14 px-4 sm:px-6 flex flex-col gap-6"
      >
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <p className="t-eyebrow text-accent">
              {locale === 'en' ? 'CHAPTER III · SILHOUETTES' : 'BAB III · SILUET INTI'}
            </p>
            <h2 className="t-display text-ink">{pick(state.cms.collectionAct.title)}</h2>
            <p className="text-sm text-ink-muted max-w-md">{pick(state.cms.collectionAct.body)}</p>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <IconButton
              ariaLabel={locale === 'en' ? 'Previous silhouette' : 'Siluet sebelumnya'}
              onClick={() => scrollToSlide(activeIndex - 1)}
              className="border border-control bg-canvas"
            >
              <CaretLeft size={18} weight="light" aria-hidden="true" />
            </IconButton>
            <IconButton
              ariaLabel={locale === 'en' ? 'Next silhouette' : 'Siluet berikutnya'}
              onClick={() => scrollToSlide(activeIndex + 1)}
              className="border border-control bg-canvas"
            >
              <CaretRight size={18} weight="light" aria-hidden="true" />
            </IconButton>
          </div>
        </div>

        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label={locale === 'en' ? 'Featured garments' : 'Daftar busana unggulan'}
          className="carousel-snap-track gap-4 -mx-4 px-4 sm:-mx-6 sm:px-6"
        >
          {featuredProducts.map((product, idx) => {
            const media = getProductPrimaryMedia(product);
            return (
              <article
                key={product.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} / ${featuredProducts.length}: ${pick(product.name)}`}
                className="shrink-0 w-[78vw] sm:w-[46vw] snap-center flex flex-col gap-3"
              >
                <AppLink href={`/products/${product.slug}`} className="block bg-surface overflow-hidden">
                  <AppImage
                    src={media.src}
                    alt={pick(media.alt)}
                    width={media.width}
                    height={media.height}
                    className="w-full h-auto object-cover"
                  />
                </AppLink>
                <div className="flex items-baseline justify-between gap-3">
                  <div className="min-w-0">
                    <AppLink
                      href={`/products/${product.slug}`}
                      className="font-serif text-lg text-ink hover:text-accent truncate block"
                    >
                      {pick(product.name)}
                    </AppLink>
                    <p className="text-xs text-ink-muted truncate">{pick(product.subtitle)}</p>
                  </div>
                  <PriceTag amount={product.price} className="text-sm text-ink shrink-0" />
                </div>
              </article>
            );
          })}
        </div>

        {/* Markers with explicit width/shape indicator (WCAG 1.4.1 non-color-only) */}
        <nav
          aria-label={locale === 'en' ? 'Choose a silhouette' : 'Pilih siluet'}
          className="flex items-center justify-center gap-2"
        >
          {featuredProducts.map((product, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={product.id}
                type="button"
                aria-label={`${locale === 'en' ? 'Go to' : 'Ke'} ${pick(product.name)}`}
                aria-current={active ? 'true' : undefined}
                onClick={() => scrollToSlide(idx)}
                className="min-w-8 min-h-8 flex items-center justify-center"
              >
                <span
                  aria-hidden="true"
                  className={clsx(
                    'block h-1.5 transition-[width,background-color] duration-200',
                    active ? 'w-6 bg-accent' : 'w-2 bg-control/60'
                  )}
                />
              </button>
            );
          })}
        </nav>

        <p className="sr-only" role="status" aria-live="polite">
          {liveStatus}
        </p>
      </div>
    </section>
  );
}
