'use client';

import { ArrowCounterClockwise, Compass, MapPin, Minus, Plus } from '@phosphor-icons/react';
import { clsx } from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import {
  AtelierMapCanvas,
  type AtelierLandmarkId,
  type CameraCommand,
} from '@/components/storefront/home/AtelierMapCanvas';
import { IconButton } from '@/components/ui/Button';
import { sectionRevealProps, SPRING_PILL } from '@/lib/motion';
import { usePreferences } from '@/providers/AppProviders';

interface LandmarkMeta {
  id: AtelierLandmarkId;
  code: string;
  title: { id: string; en: string };
  note: { id: string; en: string };
}

const LANDMARKS: LandmarkMeta[] = [
  {
    id: 'atelier',
    code: '01',
    title: { id: 'Paviliun Utama NUSA MAISON', en: 'NUSA MAISON Main Pavilion' },
    note: {
      id: 'Ruang pamer utama untuk koleksi siap pakai, mantel beskap tenun ATBM, dan objek kulit.',
      en: 'Primary showroom housing seasonal outerwear, bespoke ATBM woven garments, and leather objects.',
    },
  },
  {
    id: 'fitting',
    code: '02',
    title: { id: 'Ruang Pas & Arsip Kain', en: 'Fitting Wing & Cloth Archive' },
    note: {
      id: 'Layanan penyesuaian kelim, penggantian kancing tanduk, dan konsultasi ukuran personal.',
      en: 'Private fitting suite for hem adjustments, buffalo horn button replacement, and pattern notes.',
    },
  },
  {
    id: 'dropoff',
    code: '03',
    title: { id: 'Gerbang Drop-Off Jl. Kemang Selatan', en: 'Kemang Selatan Arrival Court' },
    note: {
      id: 'Akses masuk kendaraan dan area parkir tamu langsung di depan halaman travertin.',
      en: 'Direct vehicle arrival and guest parking apron off Jl. Kemang Selatan VIII.',
    },
  },
];

export function Act6AtelierMap3D() {
  const { locale, resolvedTheme } = usePreferences();
  const reducedMotion = Boolean(useReducedMotion());

  const [activeLandmark, setActiveLandmark] = useState<AtelierLandmarkId>('atelier');
  const [cameraCommand, setCameraCommand] = useState<CameraCommand | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  const selectedMeta = LANDMARKS.find((l) => l.id === activeLandmark) ?? LANDMARKS[0];
  const triggerCamera = (type: CameraCommand['type']) => {
    setHasInteracted(true);
    setCameraCommand((prev) => ({ type, tick: (prev?.tick ?? 0) + 1 }));
  };

  return (
    <section
      id="lokasi-atelier"
      aria-labelledby="atelier-map-heading"
      className="relative bg-canvas text-ink border-b border-line"
    >
      <div className="nm-loom-seam-h h-px w-full bg-border-subtle origin-left" aria-hidden="true" />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-14 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Architectural Location Ledger */}
          <motion.div
            {...sectionRevealProps(reducedMotion)}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-3">
              <p className="t-eyebrow text-accent">
                {locale === 'en' ? 'ATELIER LOCATION · SOUTH JAKARTA' : 'LOKASI ATELIER · JAKARTA SELATAN'}
              </p>
              <h2 id="atelier-map-heading" className="t-display text-ink">
                {locale === 'en' ? 'Visit the Kemang Atelier' : 'Peta Interaktif Atelier Kemang'}
              </h2>
              <p className="t-body text-sm text-ink-muted">
                {locale === 'en'
                  ? 'Navigate our Kemang Selatan pavilions in interactive 3D. Select any marker below or rotate the architectural model to preview guest arrival and fitting suites.'
                  : 'Tinjau tata letak paviliun Kemang Selatan secara interaktif dalam model 3D. Pilih penanda lokasi di bawah atau putar bidang peta untuk melihat akses tamu dan ruang pas.'}
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-line py-4 text-xs">
              <div>
                <dt className="t-eyebrow text-ink-muted">
                  {locale === 'en' ? 'Street Address' : 'Alamat'}
                </dt>
                <dd className="text-ink mt-1.5 leading-relaxed">
                  Jl. Kemang Selatan VIII No. 18
                  <br />
                  Jakarta Selatan 12730
                </dd>
              </div>
              <div>
                <dt className="t-eyebrow text-ink-muted">
                  {locale === 'en' ? 'Hours & Coordinates' : 'Jam & Koordinat'}
                </dt>
                <dd className="text-ink mt-1.5 leading-relaxed tabular-nums">
                  {locale === 'en' ? 'Tue - Sun · 10:00 - 18:00' : 'Selasa - Minggu · 10:00 - 18:00'}
                  <br />
                  6°16&apos;24&quot;S 106°48&apos;52&quot;E
                </dd>
              </div>
            </dl>

            {/* Interactive Landmark Switcher */}
            <div
              role="tablist"
              aria-label={locale === 'en' ? 'Atelier 3D Landmarks' : 'Penanda Lokasi 3D Atelier'}
              className="flex flex-col gap-2"
            >
              {LANDMARKS.map((item) => {
                const selected = item.id === activeLandmark;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveLandmark(item.id)}
                    className={clsx(
                      'nm-interactive-chip relative w-full text-left px-4 py-3 border rounded-[2px] flex items-start gap-3 transition-colors duration-200',
                      selected
                        ? 'border-accent bg-surface text-ink'
                        : 'border-line bg-elevated/60 text-ink-muted hover:border-control hover:text-ink'
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="atelier-3d-landmark-bar"
                        transition={reducedMotion ? { duration: 0 } : SPRING_PILL}
                        aria-hidden="true"
                        className="absolute left-0 top-0 bottom-0 w-[2px] bg-accent"
                      />
                    )}
                    <span className="t-index text-base text-accent shrink-0 pt-0.5">{item.code}</span>
                    <span className="flex flex-col gap-0.5 min-w-0">
                      <span className="text-xs sm:text-sm font-medium text-ink">
                        {locale === 'en' ? item.title.en : item.title.id}
                      </span>
                      <span className="text-xs text-ink-muted leading-relaxed">
                        {locale === 'en' ? item.note.en : item.note.id}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Interactive 3D Viewport */}
          <motion.div
            {...sectionRevealProps(reducedMotion, 0.12)}
            className="lg:col-span-7 flex flex-col gap-3"
          >
            <div className="relative w-full h-[380px] sm:h-[460px] lg:h-[540px] border border-line bg-surface overflow-hidden">
              <AtelierMapCanvas
                activeLandmark={activeLandmark}
                onSelectLandmark={(id) => {
                  setHasInteracted(true);
                  setActiveLandmark(id);
                }}
                isDark={resolvedTheme === 'dark'}
                reducedMotion={reducedMotion}
                cameraCommand={cameraCommand}
                onInteractiveChange={() => setHasInteracted(true)}
              />

              {/* Top Left Selected Landmark Pill */}
              <div className="pointer-events-none absolute top-3.5 left-3.5 max-w-[75%] bg-elevated/92 border border-line px-3 py-2 rounded-[2px] flex items-center gap-2">
                <MapPin size={15} weight="light" className="text-accent shrink-0" aria-hidden="true" />
                <span className="text-xs font-medium text-ink truncate">
                  {selectedMeta ? (locale === 'en' ? selectedMeta.title.en : selectedMeta.title.id) : 'NUSA MAISON'}
                </span>
              </div>

              {/* Bottom Left Interaction Hint */}
              <div className="pointer-events-none absolute bottom-3.5 left-3.5 bg-elevated/90 border border-line px-3 py-1.5 rounded-[2px] flex items-center gap-2 text-[11px] text-ink-muted">
                <Compass size={14} weight="light" className="text-accent shrink-0" aria-hidden="true" />
                <span>
                  {hasInteracted
                    ? locale === 'en'
                      ? 'Click pin or drag to orbit 3D view'
                      : 'Klik pin atau geser untuk memutar tampilan 3D'
                    : locale === 'en'
                      ? 'Interactive 3D · Drag to rotate model'
                      : 'Peta 3D Interaktif · Geser untuk memutar'}
                </span>
              </div>

              {/* Bottom Right Camera Controls */}
              <div className="absolute bottom-3.5 right-3.5 flex items-center gap-1.5 bg-elevated/92 border border-line p-1 rounded-[2px]">
                <IconButton
                  ariaLabel={locale === 'en' ? 'Zoom in 3D map' : 'Perbesar peta 3D'}
                  onClick={() => triggerCamera('zoomIn')}
                  className="min-w-9 min-h-9"
                >
                  <Plus size={15} weight="light" aria-hidden="true" />
                </IconButton>
                <IconButton
                  ariaLabel={locale === 'en' ? 'Zoom out 3D map' : 'Perkecil peta 3D'}
                  onClick={() => triggerCamera('zoomOut')}
                  className="min-w-9 min-h-9"
                >
                  <Minus size={15} weight="light" aria-hidden="true" />
                </IconButton>
                <IconButton
                  ariaLabel={locale === 'en' ? 'Reset 3D camera' : 'Atur ulang sudut kamera'}
                  onClick={() => {
                    setActiveLandmark('atelier');
                    triggerCamera('reset');
                  }}
                  className="min-w-9 min-h-9"
                >
                  <ArrowCounterClockwise size={15} weight="light" aria-hidden="true" />
                </IconButton>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
