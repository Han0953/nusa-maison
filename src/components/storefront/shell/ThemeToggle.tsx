'use client';

import { Moon, Sun } from '@phosphor-icons/react';
import { IconButton } from '@/components/ui/Button';
import { usePreferences } from '@/providers/AppProviders';

export function ThemeToggle({ showLabel = false }: { showLabel?: boolean }) {
  const { resolvedTheme, toggleTheme, t } = usePreferences();
  const isDark = resolvedTheme === 'dark';
  const label = isDark ? t('toggleThemeToLight') : t('toggleThemeToDark');

  if (showLabel) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={label}
        className="inline-flex items-center gap-2.5 min-h-11 px-3 py-2 border border-control rounded-[2px] text-xs font-medium text-ink hover:bg-surface transition-colors duration-150"
      >
        {isDark ? (
          <Sun size={18} weight="light" aria-hidden="true" />
        ) : (
          <Moon size={18} weight="light" aria-hidden="true" />
        )}
        <span>{isDark ? t('themeLight') : t('themeDark')}</span>
      </button>
    );
  }

  return (
    <IconButton ariaLabel={label} onClick={toggleTheme}>
      {isDark ? (
        <Sun size={18} weight="light" aria-hidden="true" />
      ) : (
        <Moon size={18} weight="light" aria-hidden="true" />
      )}
    </IconButton>
  );
}
