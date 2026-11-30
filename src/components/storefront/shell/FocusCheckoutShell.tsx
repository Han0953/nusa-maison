'use client';

import type { ReactNode } from 'react';
import { AppLink } from '@/components/adapters/AppLink';
import { ThemeToggle } from '@/components/storefront/shell/ThemeToggle';
import { BrandWordmark } from '@/components/ui/BrandMark';
import { usePreferences } from '@/providers/AppProviders';

export function FocusCheckoutShell({ children }: { children: ReactNode }) {
  const { locale, currency, setLocale, setCurrency, t } = usePreferences();

  return (
    <div className="min-h-dvh flex flex-col bg-canvas text-ink">
      <a href="#checkout-main" className="skip-link">
        {t('skipToContent')}
      </a>
      <header className="border-b border-line bg-canvas">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
          <AppLink
            href="/collections"
            className="text-xs font-medium text-ink-muted hover:text-ink underline underline-offset-4 py-2"
          >
            {t('backToBag')}
          </AppLink>

          <AppLink href="/" aria-label="NUSA MAISON">
            <BrandWordmark compact />
          </AppLink>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setLocale(locale === 'id' ? 'en' : 'id')}
              aria-label={t('languageLabel')}
              className="min-h-10 min-w-10 px-2 text-xs uppercase text-ink-muted hover:text-ink"
            >
              {locale.toUpperCase()}
            </button>
            <button
              type="button"
              onClick={() => setCurrency(currency === 'IDR' ? 'USD' : 'IDR')}
              aria-label={t('currencyLabel')}
              className="min-h-10 min-w-10 px-2 text-xs uppercase text-ink-muted hover:text-ink tabular-nums"
            >
              {currency}
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main id="checkout-main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
    </div>
  );
}
