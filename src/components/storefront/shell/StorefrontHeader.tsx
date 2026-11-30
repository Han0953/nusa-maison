'use client';

import { BookmarkSimple, List, MagnifyingGlass, ShoppingBag } from '@phosphor-icons/react';
import { clsx } from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AppLink } from '@/components/adapters/AppLink';
import { useAppPathname } from '@/components/adapters/navigation';
import { ThemeToggle } from '@/components/storefront/shell/ThemeToggle';
import { BrandWordmark } from '@/components/ui/BrandMark';
import { IconButton } from '@/components/ui/Button';
import { SPRING_BADGE, SPRING_PILL } from '@/lib/motion';
import { useDemoStore } from '@/lib/store';
import { useOverlayUI, usePreferences } from '@/providers/AppProviders';

export function StorefrontHeader() {
  const pathname = useAppPathname();
  const { locale, currency, setLocale, setCurrency, t } = usePreferences();
  const { openCart, openWishlist, openSearch, openMenu, activeOverlay } = useOverlayUI();
  const { state } = useDemoStore();
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const reducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setScrolled(!entry.isIntersecting);
        }
      },
      { threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  const bagCount = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    [state.cart]
  );

  const wishlistCount = state.wishlist.length;

  const navItems = [
    { href: '/collections', label: t('navCollections') },
    { href: '/lookbook', label: t('navLookbook') },
    { href: '/atelier', label: t('navAtelier') },
  ];

  return (
    <>
      <div ref={sentinelRef} aria-hidden="true" className="h-px w-full pointer-events-none" />
      <header
        style={
          scrolled
            ? { backgroundColor: 'var(--header-glass-bg)', backdropFilter: 'blur(12px)' }
            : undefined
        }
        className={clsx(
          'sticky top-0 z-40 border-b transition-[background-color,border-color] duration-200',
          scrolled ? 'border-line' : 'bg-canvas border-line/70'
        )}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 h-14 lg:h-[72px] flex items-center justify-between gap-2 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-3">
          {/* Left: Mobile Menu button / Desktop primary nav */}
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={openMenu}
              aria-expanded={activeOverlay.type === 'menu'}
              aria-label={t('navMenu')}
              className="lg:hidden inline-flex items-center gap-2 min-h-11 min-w-11 px-2 -ml-2 text-xs font-medium tracking-[0.06em] uppercase text-ink hover:text-accent rounded-[2px]"
            >
              <List size={20} weight="light" aria-hidden="true" />
              <span>{t('navMenu')}</span>
            </button>

            <nav aria-label="Utama" className="hidden lg:flex items-center gap-7">
              {navItems.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href === '/collections' && pathname.startsWith('/collections'));
                return (
                  <AppLink
                    key={item.href}
                    href={item.href}
                    className={clsx(
                      'relative text-xs tracking-[0.08em] uppercase py-2 transition-colors duration-150',
                      active
                        ? 'text-ink font-medium'
                        : 'text-ink-muted hover:text-ink'
                    )}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <motion.span
                        layoutId="storefront-nav-underline"
                        transition={reducedMotion ? { duration: 0 } : SPRING_PILL}
                        aria-hidden="true"
                        className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-accent"
                      />
                    )}
                  </AppLink>
                );
              })}
            </nav>
          </div>

          {/* Center: Brand Wordmark */}
          <div className="flex justify-center">
            <AppLink
              href="/"
              aria-label="NUSA MAISON"
              className="inline-flex items-center min-h-11 px-1"
            >
              <BrandWordmark compact />
            </AppLink>
          </div>

          {/* Right: Utilities */}
          <div className="flex items-center justify-end gap-1 sm:gap-2">
            <div className="hidden lg:flex items-center gap-1 mr-1 border-r border-line pr-2">
              <button
                type="button"
                onClick={() => setLocale(locale === 'id' ? 'en' : 'id')}
                aria-label={`${t('languageLabel')}: ${locale.toUpperCase()}`}
                className="min-h-11 min-w-11 px-2 text-xs tracking-[0.06em] uppercase text-ink-muted hover:text-ink rounded-[2px]"
              >
                {locale.toUpperCase()}
              </button>
              <button
                type="button"
                onClick={() => setCurrency(currency === 'IDR' ? 'USD' : 'IDR')}
                aria-label={`${t('currencyLabel')}: ${currency}`}
                className="min-h-11 min-w-11 px-2 text-xs tracking-[0.06em] uppercase text-ink-muted hover:text-ink tabular-nums rounded-[2px]"
              >
                {currency}
              </button>
              <ThemeToggle />
            </div>

            <IconButton ariaLabel={t('navSearch')} onClick={openSearch}>
              <MagnifyingGlass size={19} weight="light" aria-hidden="true" />
            </IconButton>

            <button
              type="button"
              onClick={openWishlist}
              aria-label={`${t('navWishlist')} (${wishlistCount})`}
              className="hidden sm:inline-flex items-center justify-center relative min-w-11 min-h-11 rounded-[2px] text-ink hover:bg-surface transition-colors duration-150"
            >
              <BookmarkSimple size={19} weight="light" aria-hidden="true" />
              {wishlistCount > 0 && (
                <motion.span
                  key={wishlistCount}
                  initial={reducedMotion ? undefined : { transform: 'scale(0.84)' }}
                  animate={{ transform: 'scale(1)' }}
                  transition={SPRING_BADGE}
                  className="absolute top-1.5 right-1.5 min-w-4 h-4 px-1 rounded-full bg-surface border border-control text-[10px] leading-none flex items-center justify-center text-ink tabular-nums"
                >
                  {wishlistCount}
                </motion.span>
              )}
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`${t('navBag')} (${bagCount})`}
              className="inline-flex items-center gap-1.5 min-h-11 min-w-11 px-2 sm:px-2.5 rounded-[2px] text-ink hover:bg-surface transition-colors duration-150"
            >
              <ShoppingBag size={19} weight="light" aria-hidden="true" />
              <motion.span
                key={bagCount}
                initial={{ transform: 'scale(0.92)' }}
                animate={{ transform: 'scale(1)' }}
                transition={SPRING_BADGE}
                className="text-xs font-medium tabular-nums"
              >
                {bagCount}
              </motion.span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
