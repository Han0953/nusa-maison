'use client';

import { ArrowCounterClockwise } from '@phosphor-icons/react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ErrorBanner, StatusBadge } from '@/components/ui/Feedback';
import { SelectField, TextField } from '@/components/ui/FormFields';
import { SegmentedControl } from '@/components/ui/InteractiveControls';
import { ModalDialog } from '@/components/ui/Overlays';
import { AdminFormSectionsSkeleton } from '@/components/ui/Skeletons';
import { DURATIONS, EASE_OUT_EDITORIAL } from '@/lib/motion';
import {
  resetDemoDataAction,
  togglePromoActiveAction,
  updateSettingsAction,
  upsertPromoAction,
  useDemoStore,
} from '@/lib/store';
import type { Currency, StoreSettings, ThemePreference } from '@/lib/types';
import { promoCodeSchema, settingsSchema } from '@/lib/validation';
import { usePreferences } from '@/providers/AppProviders';

export function AdminSettingsView() {
  const { locale, themePreference, changeThemePreference, setCurrency, t } = usePreferences();
  const { state, hydrated } = useDemoStore();

  const [draft, setDraft] = useState<StoreSettings>(() => structuredClone(state.settings));
  const [newPromoCode, setNewPromoCode] = useState('');
  const [newPromoPct, setNewPromoPct] = useState(15);
  const [newPromoMinIdr, setNewPromoMinIdr] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [savedFlag, setSavedFlag] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const reducedMotion = Boolean(useReducedMotion());

  if (!hydrated) {
    return <AdminFormSectionsSkeleton sections={4} />;
  }

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSavedFlag(false);

    const parsed = settingsSchema.safeParse(draft);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Periksa nilai pengaturan toko.');
      return;
    }

    updateSettingsAction(draft);
    changeThemePreference(draft.themePreference);
    setCurrency(draft.defaultCurrency);
    setSavedFlag(true);
  };

  const handleAddPromo = () => {
    setError(null);
    const parsed = promoCodeSchema.safeParse({
      code: newPromoCode,
      type: 'percentage',
      value: newPromoPct,
      minSubtotalIdr: newPromoMinIdr,
      active: true,
      description: {
        id: `Diskon ${newPromoPct}%`,
        en: `${newPromoPct}% discount`,
      },
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Kode promo tidak valid.');
      return;
    }

    upsertPromoAction(parsed.data);
    setNewPromoCode('');
  };

  const handleConfirmReset = () => {
    resetDemoDataAction();
    changeThemePreference('system');
    setResetModalOpen(false);
    setSavedFlag(true);
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="border-b border-line pb-5">
        <h1 className="t-display text-ink">{t('adminNavSettings')}</h1>
        <p className="text-xs text-ink-muted mt-1">
          {locale === 'en'
            ? 'Configure currency fallback rates, courier tariffs, promo codes, theme defaults, and demo reset.'
            : 'Atur kurs fallback IDR/USD, tarif kurir, kode promo, preferensi tema 3-opsi, dan pemulihan data demo.'}
        </p>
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
              label={locale === 'en' ? 'Settings updated.' : 'Pengaturan berhasil diperbarui.'}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Theme 3-State Selector */}
      <motion.section
        initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATIONS.page, delay: reducedMotion ? 0 : 0.05, ease: EASE_OUT_EDITORIAL }}
        className="border border-line bg-elevated p-5 flex flex-col gap-4"
      >
        <h2 className="t-title text-ink">{t('themeLabel')}</h2>
        <p className="text-xs text-ink-muted">
          {locale === 'en'
            ? 'Choose explicit light (Kapur), dark (Jelaga), or follow your operating system preference.'
            : 'Pilih tema eksplisit Kapur (Terang), Jelaga (Gelap), atau ikuti preferensi sistem perangkat.'}
        </p>
        <div>
          <SegmentedControl
            ariaLabel={t('themeLabel')}
            value={themePreference}
            options={[
              { value: 'system', label: t('themeSystem') },
              { value: 'light', label: t('themeLight') },
              { value: 'dark', label: t('themeDark') },
            ]}
            onChange={(val: ThemePreference) => {
              setDraft({ ...draft, themePreference: val });
              changeThemePreference(val);
            }}
          />
        </div>
      </motion.section>

      {/* Store & Shipping Form */}
      <motion.form
        initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATIONS.page, delay: reducedMotion ? 0 : 0.12, ease: EASE_OUT_EDITORIAL }}
        onSubmit={handleSaveSettings}
        className="border border-line bg-elevated p-5 flex flex-col gap-5"
      >
        <h2 className="t-title text-ink">
          {locale === 'en' ? 'Currency & Shipping Rules' : 'Aturan Mata Uang & Pengiriman'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectField
            label={locale === 'en' ? 'Default Currency' : 'Mata Uang Bawaan'}
            value={draft.defaultCurrency}
            onChange={(e) => setDraft({ ...draft, defaultCurrency: e.target.value as Currency })}
          >
            <option value="IDR">IDR (Rupiah)</option>
            <option value="USD">USD (US Dollar)</option>
          </SelectField>
          <TextField
            label={locale === 'en' ? 'Fallback Rate (IDR per 1 USD)' : 'Kurs Fallback (IDR per 1 USD)'}
            type="number"
            value={draft.idrPerUsd}
            onChange={(e) => setDraft({ ...draft, idrPerUsd: Number(e.target.value) || 15600 })}
          />
          <TextField
            label={locale === 'en' ? 'Free Shipping Threshold (IDR)' : 'Ambang Gratis Ongkir (IDR)'}
            type="number"
            value={draft.freeShippingThreshold.idr}
            onChange={(e) =>
              setDraft({
                ...draft,
                freeShippingThreshold: {
                  ...draft.freeShippingThreshold,
                  idr: Number(e.target.value) || 0,
                },
              })
            }
          />
          <TextField
            label={locale === 'en' ? 'Standard Courier (IDR)' : 'Tarif Kurir Standar (IDR)'}
            type="number"
            value={draft.standardRate.idr}
            onChange={(e) =>
              setDraft({
                ...draft,
                standardRate: { ...draft.standardRate, idr: Number(e.target.value) || 0 },
              })
            }
          />
          <TextField
            label={locale === 'en' ? 'Express Courier (IDR)' : 'Tarif Kurir Ekspres (IDR)'}
            type="number"
            value={draft.expressRate.idr}
            onChange={(e) =>
              setDraft({
                ...draft,
                expressRate: { ...draft.expressRate, idr: Number(e.target.value) || 0 },
              })
            }
          />
          <TextField
            label={locale === 'en' ? 'Concierge WhatsApp (optional digits)' : 'Nomor WhatsApp Concierge (opsional)'}
            placeholder="6281200000000"
            value={draft.conciergeWhatsapp}
            onChange={(e) => setDraft({ ...draft, conciergeWhatsapp: e.target.value })}
          />
        </div>
        <div>
          <Button type="submit" variant="primary">
            {locale === 'en' ? 'Save Store Settings' : 'Simpan Pengaturan Toko'}
          </Button>
        </div>
      </motion.form>

      {/* Promo Codes */}
      <motion.section
        initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATIONS.page, delay: reducedMotion ? 0 : 0.18, ease: EASE_OUT_EDITORIAL }}
        className="border border-line bg-elevated p-5 flex flex-col gap-4"
      >
        <h2 className="t-title text-ink">
          {locale === 'en' ? 'Promo Codes' : 'Kode Promo'}
        </h2>
        <div className="divide-y divide-line border border-line">
          {state.promos.map((promo) => (
            <div key={promo.code} className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div>
                <p className="font-medium text-ink">{promo.code}</p>
                <p className="text-ink-muted">
                  {promo.type === 'percentage' ? `${promo.value}%` : `Rp ${promo.value}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => togglePromoActiveAction(promo.code)}
                className="nm-interactive-chip min-h-9 px-3 border border-control rounded-[2px] text-xs font-medium hover:bg-surface"
              >
                {promo.active
                  ? locale === 'en'
                    ? 'Active (Disable)'
                    : 'Aktif (Nonaktifkan)'
                  : locale === 'en'
                    ? 'Inactive (Enable)'
                    : 'Nonaktif (Aktifkan)'}
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end pt-2">
          <TextField
            label={locale === 'en' ? 'New Code' : 'Kode Baru'}
            placeholder="ARCHIVE15"
            value={newPromoCode}
            onChange={(e) => setNewPromoCode(e.target.value.toUpperCase())}
          />
          <TextField
            label={locale === 'en' ? 'Discount (%)' : 'Diskon (%)'}
            type="number"
            min={1}
            max={90}
            value={newPromoPct}
            onChange={(e) => setNewPromoPct(Number(e.target.value) || 10)}
          />
          <TextField
            label={locale === 'en' ? 'Min Spend (IDR)' : 'Min. Belanja (IDR)'}
            type="number"
            min={0}
            value={newPromoMinIdr}
            onChange={(e) => setNewPromoMinIdr(Number(e.target.value) || 0)}
          />
          <Button variant="secondary" onClick={handleAddPromo}>
            {locale === 'en' ? 'Add Promo' : 'Tambah Promo'}
          </Button>
        </div>
      </motion.section>

      {/* Reset Demo Sandbox */}
      <motion.section
        initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATIONS.page, delay: reducedMotion ? 0 : 0.24, ease: EASE_OUT_EDITORIAL }}
        className="border border-danger/50 bg-elevated p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div className="flex flex-col gap-1">
          <h2 className="t-title text-ink">
            {locale === 'en' ? 'Reset Demo Data' : 'Reset Data Demo'}
          </h2>
          <p className="text-xs text-ink-muted">
            {locale === 'en'
              ? 'Clear browser localStorage edits and restore the initial 10 garments, homepage copy, and sample order.'
              : 'Hapus seluruh suntingan localStorage dan kembalikan 10 busana awal, konten beranda, dan pesanan sampel.'}
          </p>
        </div>
        <Button variant="secondary" onClick={() => setResetModalOpen(true)}>
          <ArrowCounterClockwise size={16} weight="light" aria-hidden="true" />
          <span>{locale === 'en' ? 'Reset All Demo Data' : 'Reset Semua Data Demo ke Bawaan Awal'}</span>
        </Button>
      </motion.section>

      <ModalDialog
        open={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        title={locale === 'en' ? 'Confirm Demo Reset' : 'Konfirmasi Reset Data Demo'}
        closeLabel={t('navCloseMenu')}
        maxWidthClassName="max-w-md"
      >
        <div className="flex flex-col gap-5">
          <p className="text-sm text-ink-muted leading-relaxed">
            {locale === 'en'
              ? 'All product edits, homepage changes, cart items, and checkout orders stored in this browser will be restored to the original template seed.'
              : 'Seluruh ubahan produk, konten beranda, tas belanja, dan pesanan checkout di peramban ini akan dikembalikan ke data awal template.'}
          </p>
          <div className="flex items-center justify-end gap-3">
            <Button variant="secondary" onClick={() => setResetModalOpen(false)}>
              {locale === 'en' ? 'Keep Current Data' : 'Pertahankan Data'}
            </Button>
            <Button variant="primary" onClick={handleConfirmReset}>
              {locale === 'en' ? 'Confirm Reset' : 'Ya, Reset Data Demo'}
            </Button>
          </div>
        </div>
      </ModalDialog>
    </div>
  );
}
