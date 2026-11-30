'use client';

import { Moon, Sun } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { IconButton } from '@/components/ui/Button';
import { SPRING_TACTILE } from '@/lib/motion';
import { usePreferences } from '@/providers/AppProviders';

export function ThemeToggle({ showLabel = false }: { showLabel?: boolean }) {
  const { resolvedTheme, toggleTheme, t } = usePreferences();
  const reducedMotion = Boolean(useReducedMotion());
  const isDark = resolvedTheme === 'dark';
  const label = isDark ? t('toggleThemeToLight') : t('toggleThemeToDark');

  const iconEl = (
    <motion.span
      key={resolvedTheme}
      initial={reducedMotion ? undefined : { rotate: -24, scale: 0.85, opacity: 0.4 }}
      animate={{ rotate: 0, scale: 1, opacity: 1 }}
      transition={SPRING_TACTILE}
      className="inline-flex items-center justify-center"
    >
      {isDark ? (
        <Sun size={18} weight="light" aria-hidden="true" />
      ) : (
        <Moon size={18} weight="light" aria-hidden="true" />
      )}
    </motion.span>
  );

  if (showLabel) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={label}
        className="nm-btn-secondary inline-flex items-center gap-2.5 min-h-11 px-3 py-2 border border-control rounded-[2px] text-xs font-medium text-ink transition-colors duration-200 active:scale-[0.97]"
      >
        <span className="relative z-10 inline-flex items-center gap-2.5">
          {iconEl}
          <span>{isDark ? t('themeLight') : t('themeDark')}</span>
        </span>
      </button>
    );
  }

  return (
    <IconButton ariaLabel={label} onClick={toggleTheme}>
      {iconEl}
    </IconButton>
  );
}
