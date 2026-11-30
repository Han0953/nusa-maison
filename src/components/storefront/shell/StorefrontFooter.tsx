'use client';

import { ArrowUp } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { AppLink } from '@/components/adapters/AppLink';
import { ThemeToggle } from '@/components/storefront/shell/ThemeToggle';
import { BrandWordmark } from '@/components/ui/BrandMark';
import { SegmentedControl } from '@/components/ui/InteractiveControls';
import { dispatchLenisScrollTo } from '@/components/ui/LenisProvider';
import { sectionRevealProps } from '@/lib/motion';
import { useDemoStore } from '@/lib/store';
import { usePreferences } from '@/providers/AppProviders';

export function StorefrontFooter() {
  const { locale, currency, setLocale, setCurrency, pick, t } = usePreferences();
  const { state } = useDemoStore();
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <footer className="border-t border-line bg-canvas text-ink">
      <motion.div
        {...sectionRevealProps(reducedMotion)}
        className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-14 lg:py-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <AppLink href="/" className="w-fit inline-block">
              <BrandWordmark />
            </AppLink>
            <p className="t-body text-sm text-ink-muted">
              {locale === 'en'
                ? 'Jakarta contemporary tailoring studio grounded in hand-loomed Klaten ATBM lurik, Garut raw silk, and East Javanese vegetable-tanned leather.'
                : 'Atelier tailoring kontemporer di Jakarta yang berakar pada tenun lurik ATBM Klaten, sutra alam Garut, dan kulit samak nabati Jawa Timur.'}
            </p>
            <p className="text-xs text-ink-muted">
              {locale === 'en'
                ? 'Phase 1 template demonstration: simulated checkout and browser-local CMS edits.'
                : 'Demo template Fase 1: checkout simulasi dan suntingan CMS tersimpan lokal di peramban.'}
            </p>
          </div>

          {/* Collections */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h3 className="t-eyebrow text-ink-muted">{t('navCollections')}</h3>
            <ul className="flex flex-col gap-1.5 text-sm">
              <li>
                <AppLink href="/collections" className="nm-link-sweep inline-block py-1 hover:text-accent transition-colors">
                  {t('allCategories')}
                </AppLink>
              </li>
              {state.categories.map((cat) => (
                <li key={cat.slug}>
                  <AppLink
                    href={`/collections/${cat.slug}`}
                    className="nm-link-sweep inline-block py-1 hover:text-accent transition-colors"
                  >
                    {pick(cat.name)}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Maison & Policies */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h3 className="t-eyebrow text-ink-muted">Atelier</h3>
            <ul className="flex flex-col gap-1.5 text-sm">
              <li>
                <AppLink href="/lookbook" className="nm-link-sweep inline-block py-1 hover:text-accent transition-colors">
                  {t('navLookbook')}
                </AppLink>
              </li>
              <li>
                <AppLink href="/atelier" className="nm-link-sweep inline-block py-1 hover:text-accent transition-colors">
                  {t('navAtelier')}
                </AppLink>
              </li>
              <li>
                <AppLink href="/policies#pengiriman" className="nm-link-sweep inline-block py-1 hover:text-accent transition-colors">
                  {locale === 'en' ? 'Shipping' : 'Pengiriman'}
                </AppLink>
              </li>
              <li>
                <AppLink href="/policies#retur" className="nm-link-sweep inline-block py-1 hover:text-accent transition-colors">
                  {locale === 'en' ? 'Returns' : 'Retur & Tukar'}
                </AppLink>
              </li>
              <li>
                <AppLink href="/policies#privasi" className="nm-link-sweep inline-block py-1 hover:text-accent transition-colors">
                  {locale === 'en' ? 'Privacy & Terms' : 'Privasi & Syarat'}
                </AppLink>
              </li>
            </ul>
          </div>

          {/* Preferences & Admin */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h3 className="t-eyebrow text-ink-muted">
              {locale === 'en' ? 'Preferences' : 'Preferensi'}
            </h3>
            <div className="flex flex-wrap gap-2">
              <SegmentedControl
                ariaLabel={t('languageLabel')}
                value={locale}
                options={[
                  { value: 'id', label: 'ID' },
                  { value: 'en', label: 'EN' },
                ]}
                onChange={setLocale}
                compact
              />
              <SegmentedControl
                ariaLabel={t('currencyLabel')}
                value={currency}
                options={[
                  { value: 'IDR', label: 'IDR' },
                  { value: 'USD', label: 'USD' },
                ]}
                onChange={setCurrency}
                compact
              />
            </div>
            <div>
              <ThemeToggle showLabel />
            </div>
            <div className="pt-2">
              <AppLink
                href="/admin/login"
                className="nm-link-sweep inline-block text-xs text-ink-muted hover:text-ink pb-0.5 transition-colors"
              >
                {t('navAdminLogin')}
              </AppLink>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-line flex flex-wrap items-center justify-between gap-4 text-xs text-ink-muted">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>NUSA MAISON · Arsip AW26</span>
            <span>Jakarta · Klaten · Garut</span>
          </div>

          <button
            type="button"
            onClick={() => dispatchLenisScrollTo({ target: 0, offset: 0 })}
            aria-label={locale === 'en' ? 'Back to top' : 'Kembali ke atas'}
            className="nm-btn-secondary group inline-flex items-center gap-2 min-h-10 px-4 py-2 border border-control rounded-[2px] text-xs font-medium text-ink transition-colors duration-300 active:scale-[0.97]"
          >
            <span className="relative z-10 inline-flex items-center gap-2">
              <span>{locale === 'en' ? 'Back to Top' : 'Kembali ke Atas'}</span>
              <ArrowUp
                size={14}
                weight="light"
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </span>
          </button>
        </div>
      </motion.div>
    </footer>
  );
}
