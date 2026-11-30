'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { MotionConfig } from 'motion/react';
import { BrandIntroLoader } from '@/components/ui/BrandIntroLoader';
import { LenisProvider } from '@/components/ui/LenisProvider';
import { DICTIONARY_EN, DICTIONARY_ID, type DictionaryKey } from '@/data/dictionary';
import { localize } from '@/lib/i18n';
import { persistCurrencyPreference, persistLocalePreference } from '@/lib/preferences';
import {
  THEME_CHANGE_EVENT,
  THEME_STORAGE_KEY,
  readStoredThemePreference,
  resolveEffectiveTheme,
  setThemePreference,
  toggleTwoStateTheme,
  type ResolvedTheme,
} from '@/lib/theme';
import type { Currency, Locale, LocalizedText, ThemePreference } from '@/lib/types';

export type ActiveOverlay =
  | { type: 'none' }
  | { type: 'cart' }
  | { type: 'wishlist' }
  | { type: 'search' }
  | { type: 'menu' }
  | { type: 'look'; plateId: string };

interface PreferencesContextValue {
  locale: Locale;
  currency: Currency;
  setLocale: (next: Locale) => void;
  setCurrency: (next: Currency) => void;
  t: (key: DictionaryKey) => string;
  pick: (text: LocalizedText) => string;
  themePreference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  toggleTheme: () => void;
  changeThemePreference: (pref: ThemePreference) => void;
}

interface OverlayContextValue {
  activeOverlay: ActiveOverlay;
  openCart: () => void;
  openWishlist: () => void;
  openSearch: () => void;
  openMenu: () => void;
  openLook: (plateId: string) => void;
  closeOverlay: () => void;
  announcement: string;
  announce: (msg: string) => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);
const OverlayContext = createContext<OverlayContextValue | null>(null);

function subscribeThemeSnapshot(listener: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const mql = window.matchMedia('(prefers-color-scheme: dark)');
  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) listener();
  };
  mql.addEventListener('change', listener);
  window.addEventListener('storage', onStorage);
  window.addEventListener(THEME_CHANGE_EVENT, listener);
  return () => {
    mql.removeEventListener('change', listener);
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(THEME_CHANGE_EVENT, listener);
  };
}

function getClientThemeKey(): string {
  const pref = readStoredThemePreference();
  const resolved = resolveEffectiveTheme(pref);
  return `${pref}|${resolved}`;
}

function getServerThemeKey(): string {
  return 'system|light';
}

export function AppProviders({
  children,
  initialLocale,
  initialCurrency,
}: {
  children: ReactNode;
  initialLocale: Locale;
  initialCurrency: Currency;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [currency, setCurrencyState] = useState<Currency>(initialCurrency);
  const [activeOverlay, setActiveOverlay] = useState<ActiveOverlay>({ type: 'none' });
  const [announcement, setAnnouncement] = useState<string>('');

  const themeKey = useSyncExternalStore(
    subscribeThemeSnapshot,
    getClientThemeKey,
    getServerThemeKey
  );
  const [themePrefRaw, resolvedThemeRaw] = themeKey.split('|');
  const themePreference: ThemePreference =
    themePrefRaw === 'light' || themePrefRaw === 'dark' ? themePrefRaw : 'system';
  const resolvedTheme: ResolvedTheme = resolvedThemeRaw === 'dark' ? 'dark' : 'light';

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    persistLocalePreference(next);
  }, []);

  const setCurrency = useCallback((next: Currency) => {
    setCurrencyState(next);
    persistCurrencyPreference(next);
  }, []);

  const toggleTheme = useCallback(() => {
    toggleTwoStateTheme();
  }, []);

  const changeThemePreference = useCallback((pref: ThemePreference) => {
    setThemePreference(pref);
  }, []);

  const t = useCallback(
    (key: DictionaryKey) => (locale === 'en' ? DICTIONARY_EN[key] : DICTIONARY_ID[key]),
    [locale]
  );

  const pick = useCallback((text: LocalizedText) => localize(text, locale), [locale]);

  const prefValue = useMemo<PreferencesContextValue>(
    () => ({
      locale,
      currency,
      setLocale,
      setCurrency,
      t,
      pick,
      themePreference,
      resolvedTheme,
      toggleTheme,
      changeThemePreference,
    }),
    [
      locale,
      currency,
      setLocale,
      setCurrency,
      t,
      pick,
      themePreference,
      resolvedTheme,
      toggleTheme,
      changeThemePreference,
    ]
  );

  const announce = useCallback((msg: string) => {
    setAnnouncement('');
    window.setTimeout(() => setAnnouncement(msg), 20);
  }, []);

  const overlayValue = useMemo<OverlayContextValue>(
    () => ({
      activeOverlay,
      openCart: () => setActiveOverlay({ type: 'cart' }),
      openWishlist: () => setActiveOverlay({ type: 'wishlist' }),
      openSearch: () => setActiveOverlay({ type: 'search' }),
      openMenu: () => setActiveOverlay({ type: 'menu' }),
      openLook: (plateId: string) => setActiveOverlay({ type: 'look', plateId }),
      closeOverlay: () => setActiveOverlay({ type: 'none' }),
      announcement,
      announce,
    }),
    [activeOverlay, announcement, announce]
  );

  return (
    <MotionConfig reducedMotion="user">
      <PreferencesContext.Provider value={prefValue}>
        <OverlayContext.Provider value={overlayValue}>
          <LenisProvider />
          <BrandIntroLoader />
          {children}
          <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
            {announcement}
          </div>
        </OverlayContext.Provider>
      </PreferencesContext.Provider>
    </MotionConfig>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used within AppProviders');
  }
  return ctx;
}

export function useOverlayUI(): OverlayContextValue {
  const ctx = useContext(OverlayContext);
  if (!ctx) {
    throw new Error('useOverlayUI must be used within AppProviders');
  }
  return ctx;
}
