import type { ThemePreference } from '@/lib/types';

export const THEME_STORAGE_KEY = 'nusa-color-scheme';
export const THEME_CHANGE_EVENT = 'nusa:theme-change';

export type ResolvedTheme = 'light' | 'dark';

export function getOsTheme(): ResolvedTheme {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function readStoredThemePreference(): ThemePreference {
  if (typeof window === 'undefined') return 'system';
  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === 'light' || raw === 'dark') return raw;
  } catch {
    // Ignore storage access failures
  }
  return 'system';
}

export function resolveEffectiveTheme(pref: ThemePreference): ResolvedTheme {
  return pref === 'system' ? getOsTheme() : pref;
}

export function applyThemeToDocument(pref: ThemePreference): void {
  if (typeof document === 'undefined') return;
  const meta = document.querySelector('meta[name="color-scheme"]');
  const root = document.documentElement;

  if (pref === 'light' || pref === 'dark') {
    meta?.setAttribute('content', pref);
    root.setAttribute('data-theme', pref);
  } else {
    meta?.setAttribute('content', 'light dark');
    root.removeAttribute('data-theme');
  }
}

export function runThemeViewTransition(applyDomUpdate: () => void): void {
  if (typeof document === 'undefined') return;

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    applyDomUpdate();
    return;
  }

  const activeEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const docWithTransition = document as Document & {
    startViewTransition?: (callback: () => void) => { finished: Promise<void> };
  };

  if (typeof docWithTransition.startViewTransition === 'function') {
    const transition = docWithTransition.startViewTransition(() => {
      applyDomUpdate();
    });
    void transition.finished.finally(() => {
      if (activeEl && document.contains(activeEl)) {
        activeEl.focus({ preventScroll: true });
      }
    });
    return;
  }

  const root = document.documentElement;
  root.classList.add('theme-transitioning');
  applyDomUpdate();
  window.setTimeout(() => {
    root.classList.remove('theme-transitioning');
  }, 320);
}

export function setThemePreference(nextPref: ThemePreference): void {
  try {
    if (nextPref === 'system') {
      localStorage.removeItem(THEME_STORAGE_KEY);
    } else {
      localStorage.setItem(THEME_STORAGE_KEY, nextPref);
    }
  } catch {
    // Proceed applying DOM state even if storage is unavailable
  }

  runThemeViewTransition(() => {
    applyThemeToDocument(nextPref);
  });

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT, { detail: nextPref }));
  }
}

export function toggleTwoStateTheme(): ResolvedTheme {
  const currentPref = readStoredThemePreference();
  const currentRendered = resolveEffectiveTheme(currentPref);
  const target: ResolvedTheme = currentRendered === 'dark' ? 'light' : 'dark';
  const osTheme = getOsTheme();

  // Check divergence only at storage time: if target matches OS, remove stored override.
  const nextPref: ThemePreference = target === osTheme ? 'system' : target;
  setThemePreference(nextPref);
  return target;
}
