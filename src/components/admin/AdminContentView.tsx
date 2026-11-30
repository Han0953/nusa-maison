'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { AppLink } from '@/components/adapters/AppLink';
import { Button } from '@/components/ui/Button';
import { ErrorBanner, StatusBadge } from '@/components/ui/Feedback';
import { SelectField, TextAreaField, TextField } from '@/components/ui/FormFields';
import { SegmentedControl } from '@/components/ui/InteractiveControls';
import { MEDIA_MANIFEST } from '@/data/media-manifest';
import { DURATIONS, EASE_OUT_EDITORIAL } from '@/lib/motion';
import { updateCmsAction, upsertLookbookAction, useDemoStore } from '@/lib/store';
import type { CmsHomepageConfig, LookbookPlate } from '@/lib/types';
import { cmsHomepageSchema } from '@/lib/validation';
import { usePreferences } from '@/providers/AppProviders';

export function AdminContentView() {
  const { locale, pick, t } = usePreferences();
  const { state, hydrated } = useDemoStore();
  const [cmsDraft, setCmsDraft] = useState<CmsHomepageConfig>(() => structuredClone(state.cms));
  const [lookbooksDraft, setLookbooksDraft] = useState<LookbookPlate[]>(() =>
    structuredClone(state.lookbooks)
  );
  const [editLang, setEditLang] = useState<'id' | 'en'>('id');
  const [error, setError] = useState<string | null>(null);
  const [savedFlag, setSavedFlag] = useState(false);
  const reducedMotion = Boolean(useReducedMotion());

  if (!hydrated) {
    return <div className="h-64 bg-surface animate-pulse" />;
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSavedFlag(false);

    const parsed = cmsHomepageSchema.safeParse(cmsDraft);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Periksa kembali kolom konten CMS.');
      return;
    }

    updateCmsAction(cmsDraft);
    for (const plate of lookbooksDraft) {
      upsertLookbookAction(plate);
    }
    setSavedFlag(true);
  };

  const heroChoices = MEDIA_MANIFEST.filter((m) => m.group === 'hero' || m.group === 'editorial');

  return (
    <form onSubmit={handleSave} className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="t-display text-ink">{t('adminNavContent')}</h1>
          <p className="text-xs text-ink-muted mt-1">
            {locale === 'en'
              ? 'Update homepage announcement bar, five-act editorial copy, and lookbook plates.'
              : 'Ubah bar pengumuman, narasi editorial 5 bab beranda, serta pelat Lookbook secara langsung.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <SegmentedControl
            ariaLabel="Bahasa editor"
            value={editLang}
            options={[
              { value: 'id', label: 'ID' },
              { value: 'en', label: 'EN' },
            ]}
            onChange={setEditLang}
            compact
          />
          <AppLink
            href="/"
            className="inline-flex items-center justify-center min-h-10 px-4 border border-control rounded-[2px] text-xs font-medium text-ink hover:bg-surface"
          >
            {t('adminViewStorefront')}
          </AppLink>
          <Button type="submit" variant="primary">
            {locale === 'en' ? 'Publish Edits' : 'Terbitkan Perubahan'}
          </Button>
        </div>
      </div>

      {error && <ErrorBanner message={error} />}
      <AnimatePresence>
        {savedFlag && (
          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, transform: 'translateY(-4px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATIONS.hover, ease: EASE_OUT_EDITORIAL }}
          >
            <StatusBadge
              tone="success"
              label={
                locale === 'en'
                  ? 'Homepage and Lookbook edits published to active browser session.'
                  : 'Perubahan beranda dan Lookbook berhasil disimpan ke sesi storefront.'
              }
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Announcement Bar */}
      <section className="border border-line bg-elevated p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="t-title text-ink">
            {locale === 'en' ? 'Announcement Bar' : 'Bar Pengumuman'}
          </h2>
          <label className="inline-flex items-center gap-2 text-xs">
            <input
              type="checkbox"
              checked={cmsDraft.announcementBar.enabled}
              onChange={(e) =>
                setCmsDraft({
                  ...cmsDraft,
                  announcementBar: { ...cmsDraft.announcementBar, enabled: e.target.checked },
                })
              }
              className="accent-[var(--accent)]"
            />
            <span>{locale === 'en' ? 'Enabled' : 'Aktif'}</span>
          </label>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label={editLang === 'id' ? 'Teks Pengumuman (ID)' : 'Announcement Text (EN)'}
            value={cmsDraft.announcementBar.text[editLang]}
            onChange={(e) =>
              setCmsDraft({
                ...cmsDraft,
                announcementBar: {
                  ...cmsDraft.announcementBar,
                  text: { ...cmsDraft.announcementBar.text, [editLang]: e.target.value },
                },
              })
            }
          />
          <TextField
            label={locale === 'en' ? 'Target Link' : 'Tautan Tujuan'}
            value={cmsDraft.announcementBar.href ?? ''}
            onChange={(e) =>
              setCmsDraft({
                ...cmsDraft,
                announcementBar: { ...cmsDraft.announcementBar, href: e.target.value },
              })
            }
          />
        </div>
      </section>

      {/* Act 1: Hero */}
      <section className="border border-line bg-elevated p-5 flex flex-col gap-4">
        <h2 className="t-title text-ink">
          {locale === 'en' ? 'Act 1: Hero Campaign' : 'Bab 1: Kampanye Hero'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label={editLang === 'id' ? 'Label Musim (ID)' : 'Season Label (EN)'}
            value={cmsDraft.hero.seasonLabel[editLang]}
            onChange={(e) =>
              setCmsDraft({
                ...cmsDraft,
                hero: {
                  ...cmsDraft.hero,
                  seasonLabel: { ...cmsDraft.hero.seasonLabel, [editLang]: e.target.value },
                },
              })
            }
          />
          <TextField
            label={editLang === 'id' ? 'Judul Utama Hero (ID)' : 'Hero Headline (EN)'}
            value={cmsDraft.hero.headline[editLang]}
            onChange={(e) =>
              setCmsDraft({
                ...cmsDraft,
                hero: {
                  ...cmsDraft.hero,
                  headline: { ...cmsDraft.hero.headline, [editLang]: e.target.value },
                },
              })
            }
          />
          <TextAreaField
            label={editLang === 'id' ? 'Subjudul Hero (ID)' : 'Hero Subheadline (EN)'}
            value={cmsDraft.hero.subheadline[editLang]}
            onChange={(e) =>
              setCmsDraft({
                ...cmsDraft,
                hero: {
                  ...cmsDraft.hero,
                  subheadline: { ...cmsDraft.hero.subheadline, [editLang]: e.target.value },
                },
              })
            }
            className="md:col-span-2"
          />
          <TextField
            label={editLang === 'id' ? 'Label CTA Hero (ID)' : 'Hero CTA Label (EN)'}
            value={cmsDraft.hero.ctaLabel[editLang]}
            onChange={(e) =>
              setCmsDraft({
                ...cmsDraft,
                hero: {
                  ...cmsDraft.hero,
                  ctaLabel: { ...cmsDraft.hero.ctaLabel, [editLang]: e.target.value },
                },
              })
            }
          />
          <TextField
            label="CTA Target Path"
            value={cmsDraft.hero.ctaHref}
            onChange={(e) =>
              setCmsDraft({
                ...cmsDraft,
                hero: { ...cmsDraft.hero, ctaHref: e.target.value },
              })
            }
          />
          <SelectField
            label="Hero Desktop Image"
            value={cmsDraft.hero.desktopImageSrc}
            onChange={(e) =>
              setCmsDraft({
                ...cmsDraft,
                hero: { ...cmsDraft.hero, desktopImageSrc: e.target.value },
              })
            }
          >
            {heroChoices.map((img) => (
              <option key={img.src} value={img.src}>
                {pick(img.label)}
              </option>
            ))}
          </SelectField>
          <SelectField
            label="Hero Mobile Image"
            value={cmsDraft.hero.mobileImageSrc}
            onChange={(e) =>
              setCmsDraft({
                ...cmsDraft,
                hero: { ...cmsDraft.hero, mobileImageSrc: e.target.value },
              })
            }
          >
            {heroChoices.map((img) => (
              <option key={img.src} value={img.src}>
                {pick(img.label)}
              </option>
            ))}
          </SelectField>
        </div>
      </section>

      {/* Act 2 & Act 5 */}
      <section className="border border-line bg-elevated p-5 flex flex-col gap-4">
        <h2 className="t-title text-ink">
          {locale === 'en' ? 'Act 2 & Act 5 Editorial' : 'Bab 2 (Asal Material) & Bab 5 (Penutup)'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label={editLang === 'id' ? 'Judul Bab Asal Material (ID)' : 'Provenance Title (EN)'}
            value={cmsDraft.provenanceAct.title[editLang]}
            onChange={(e) =>
              setCmsDraft({
                ...cmsDraft,
                provenanceAct: {
                  ...cmsDraft.provenanceAct,
                  title: { ...cmsDraft.provenanceAct.title, [editLang]: e.target.value },
                },
              })
            }
          />
          <TextField
            label={editLang === 'id' ? 'Judul Bab Penutup (ID)' : 'Atelier Close Title (EN)'}
            value={cmsDraft.atelierClose.title[editLang]}
            onChange={(e) =>
              setCmsDraft({
                ...cmsDraft,
                atelierClose: {
                  ...cmsDraft.atelierClose,
                  title: { ...cmsDraft.atelierClose.title, [editLang]: e.target.value },
                },
              })
            }
          />
          <TextAreaField
            label={editLang === 'id' ? 'Narasi Bab Asal Material (ID)' : 'Provenance Body (EN)'}
            value={cmsDraft.provenanceAct.body[editLang]}
            onChange={(e) =>
              setCmsDraft({
                ...cmsDraft,
                provenanceAct: {
                  ...cmsDraft.provenanceAct,
                  body: { ...cmsDraft.provenanceAct.body, [editLang]: e.target.value },
                },
              })
            }
          />
          <TextAreaField
            label={editLang === 'id' ? 'Narasi Bab Penutup (ID)' : 'Atelier Close Body (EN)'}
            value={cmsDraft.atelierClose.body[editLang]}
            onChange={(e) =>
              setCmsDraft({
                ...cmsDraft,
                atelierClose: {
                  ...cmsDraft.atelierClose,
                  body: { ...cmsDraft.atelierClose.body, [editLang]: e.target.value },
                },
              })
            }
          />
        </div>
      </section>

      {/* Lookbook Plates Manager */}
      <section className="border border-line bg-elevated p-5 flex flex-col gap-5">
        <h2 className="t-title text-ink">Lookbook Plates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lookbooksDraft.map((plate, idx) => (
            <div key={plate.id} className="border border-line p-4 flex flex-col gap-3">
              <p className="t-meta text-accent">{plate.chapterCode}</p>
              <TextField
                label={editLang === 'id' ? 'Judul Look (ID)' : 'Look Title (EN)'}
                value={plate.title[editLang]}
                onChange={(e) => {
                  const next = lookbooksDraft.map((p, i) =>
                    i === idx ? { ...p, title: { ...p.title, [editLang]: e.target.value } } : p
                  );
                  setLookbooksDraft(next);
                }}
              />
              <TextAreaField
                label={editLang === 'id' ? 'Takarir (ID)' : 'Caption (EN)'}
                value={plate.caption[editLang]}
                onChange={(e) => {
                  const next = lookbooksDraft.map((p, i) =>
                    i === idx ? { ...p, caption: { ...p.caption, [editLang]: e.target.value } } : p
                  );
                  setLookbooksDraft(next);
                }}
              />
            </div>
          ))}
        </div>
      </section>
    </form>
  );
}
