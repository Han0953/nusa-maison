'use client';

import { clsx } from 'clsx';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { AppImage } from '@/components/adapters/AppImage';
import { TAILORING_CRAFT_COPY } from '@/data/story-chapters';
import { DURATIONS, EASE_OUT_EDITORIAL, SPRING_PILL } from '@/lib/motion';
import { usePreferences } from '@/providers/AppProviders';

export function Act2bTailoringCraft() {
  const { locale, pick } = usePreferences();
  const [activeId, setActiveId] = useState(TAILORING_CRAFT_COPY.principles[0]?.id ?? 'seam');
  const reducedMotion = Boolean(useReducedMotion());

  const activePrinciple =
    TAILORING_CRAFT_COPY.principles.find((item) => item.id === activeId) ??
    TAILORING_CRAFT_COPY.principles[0];

  if (!activePrinciple) return null;

  return (
    <section
      aria-labelledby="act2b-heading"
      className="relative border-b border-line bg-surface/35"
    >
      <div className="nm-loom-seam-h h-px w-full bg-border-subtle origin-left" aria-hidden="true" />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-14 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Portrait Plate: Atelier Tailoring Hands */}
          <figure className="lg:col-span-6 flex flex-col gap-3">
            <div className="nm-craft-reveal bg-surface overflow-hidden border border-line">
              <AppImage
                src="/images/editorial/atelier-tailoring-hands.webp"
                alt={
                  locale === 'en'
                    ? 'Tailor hands pinning raw linen jacket lapel at NUSA MAISON Jakarta workroom'
                    : 'Tangan penjahit menyematkan kelepak jaket linen di meja kerja NUSA MAISON Jakarta'
                }
                width={960}
                height={1280}
                className="w-full h-auto object-cover"
              />
            </div>
            <figcaption className="text-xs text-ink-muted">
              {pick(TAILORING_CRAFT_COPY.imageCaption)}
            </figcaption>
          </figure>

          {/* Right Pattern Table Narrative + Interactive Spec Selector */}
          <div className="nm-craft-copy lg:col-span-6 flex flex-col gap-5">
            <p className="t-eyebrow text-accent">{pick(TAILORING_CRAFT_COPY.eyebrow)}</p>
            <h2 id="act2b-heading" className="t-display text-ink">
              {pick(TAILORING_CRAFT_COPY.title)}
            </h2>
            <p className="t-lead text-ink">{pick(TAILORING_CRAFT_COPY.lead)}</p>
            <p className="t-body text-ink-muted">{pick(TAILORING_CRAFT_COPY.body)}</p>

            {/* Interactive Construction Ledger */}
            <div className="mt-3 border border-line bg-elevated p-5 flex flex-col gap-4">
              <div
                role="tablist"
                aria-label={locale === 'en' ? 'Construction specifications' : 'Spesifikasi jahitan'}
                className="flex flex-wrap gap-2 border-b border-line pb-3"
              >
                {TAILORING_CRAFT_COPY.principles.map((item) => {
                  const selected = item.id === activePrinciple.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveId(item.id)}
                      className={clsx(
                        'relative min-h-10 px-3.5 py-2 rounded-[2px] text-xs font-medium transition-colors duration-150',
                        selected ? 'text-canvas' : 'text-ink-muted hover:text-ink'
                      )}
                    >
                      {selected && (
                        <motion.span
                          layoutId="craft-principle-pill"
                          transition={reducedMotion ? { duration: 0 } : SPRING_PILL}
                          aria-hidden="true"
                          className="absolute inset-0 bg-ink rounded-[2px]"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-2">
                        <span className="t-index opacity-80">{item.code}</span>
                        <span>{pick(item.title)}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activePrinciple.id}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: DURATIONS.hover, ease: EASE_OUT_EDITORIAL }}
                  role="tabpanel"
                  className="flex flex-col gap-2 min-h-[88px] justify-center"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-xl text-ink">{pick(activePrinciple.title)}</h3>
                    <span className="t-eyebrow text-accent">{pick(activePrinciple.metric)}</span>
                  </div>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {pick(activePrinciple.summary)}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
