'use client';

import { AppLink } from '@/components/adapters/AppLink';
import { ThemeToggle } from '@/components/storefront/shell/ThemeToggle';
import { BrandWordmark } from '@/components/ui/BrandMark';
import { SegmentedControl } from '@/components/ui/InteractiveControls';
import { useDemoStore } from '@/lib/store';
import { usePreferences } from '@/providers/AppProviders';

export function StorefrontFooter() {
  const { locale, currency, setLocale, setCurrency, pick, t } = usePreferences();
  const { state } = useDemoStore();

  return (
    <footer className="border-t border-line bg-canvas text-ink">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column (Asymmetric wider lead) */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <AppLink href="/" className="w-fit">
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
            <h3 className="t-meta uppercase text-ink-muted">{t('navCollections')}</h3>
            <ul className="flex flex-col gap-1.5 text-sm">
              <li>
                <AppLink href="/collections" className="inline-block py-1 hover:text-accent">
                  {t('allCategories')}
                </AppLink>
              </li>
              {state.categories.map((cat) => (
                <li key={cat.slug}>
                  <AppLink
                    href={`/collections/${cat.slug}`}
                    className="inline-block py-1 hover:text-accent"
                  >
                    {pick(cat.name)}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Maison & Policies */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h3 className="t-meta uppercase text-ink-muted">Atelier</h3>
            <ul className="flex flex-col gap-1.5 text-sm">
              <li>
                <AppLink href="/lookbook" className="inline-block py-1 hover:text-accent">
                  {t('navLookbook')}
                </AppLink>
              </li>
              <li>
                <AppLink href="/atelier" className="inline-block py-1 hover:text-accent">
                  {t('navAtelier')}
                </AppLink>
              </li>
              <li>
                <AppLink href="/policies#pengiriman" className="inline-block py-1 hover:text-accent">
                  {locale === 'en' ? 'Shipping' : 'Pengiriman'}
                </AppLink>
              </li>
              <li>
                <AppLink href="/policies#retur" className="inline-block py-1 hover:text-accent">
                  {locale === 'en' ? 'Returns' : 'Retur & Tukar'}
                </AppLink>
              </li>
              <li>
                <AppLink href="/policies#privasi" className="inline-block py-1 hover:text-accent">
                  {locale === 'en' ? 'Privacy & Terms' : 'Privasi & Syarat'}
                </AppLink>
              </li>
            </ul>
          </div>

          {/* Preferences & Admin */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h3 className="t-meta uppercase text-ink-muted">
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
                className="text-xs text-ink-muted hover:text-ink underline underline-offset-4 decoration-accent"
              >
                {t('navAdminLogin')}
              </AppLink>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-ink-muted">
          <span>NUSA MAISON · Arsip AW26</span>
          <span>Jakarta · Klaten · Garut</span>
        </div>
      </div>
    </footer>
  );
}
