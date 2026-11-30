import type { Currency, Locale } from '@/lib/types';

export const LOCALE_COOKIE_NAME = 'nm_locale';
export const CURRENCY_COOKIE_NAME = 'nm_currency';
export const LOCALE_STORAGE_KEY = 'nm_locale';
export const CURRENCY_STORAGE_KEY = 'nm_currency';

export function parseLocale(value: string | undefined | null): Locale {
  return value === 'en' ? 'en' : 'id';
}

export function parseCurrency(value: string | undefined | null): Currency {
  return value === 'USD' ? 'USD' : 'IDR';
}

export function persistLocalePreference(locale: Locale): void {
  if (typeof document !== 'undefined') {
    document.cookie = `${LOCALE_COOKIE_NAME}=${locale}; path=/; max-age=31536000; SameSite=Lax`;
    document.documentElement.lang = locale;
  }
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore restricted storage environments
  }
}

export function persistCurrencyPreference(currency: Currency): void {
  if (typeof document !== 'undefined') {
    document.cookie = `${CURRENCY_COOKIE_NAME}=${currency}; path=/; max-age=31536000; SameSite=Lax`;
  }
  try {
    localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
  } catch {
    // Ignore restricted storage environments
  }
}
