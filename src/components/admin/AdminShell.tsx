'use client';

import {
  ArrowSquareOut,
  FileText,
  Gear,
  Package,
  ShoppingBagOpen,
  SidebarSimple,
  SignOut,
  SquaresFour,
} from '@phosphor-icons/react';
import { clsx } from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AppLink } from '@/components/adapters/AppLink';
import { useAppPathname, useAppRouter } from '@/components/adapters/navigation';
import { ThemeToggle } from '@/components/storefront/shell/ThemeToggle';
import { BrandWordmark } from '@/components/ui/BrandMark';
import { IconButton } from '@/components/ui/Button';
import { ErrorBanner } from '@/components/ui/Feedback';
import { pageEnterVariants, SPRING_PILL } from '@/lib/motion';
import { clearStorageErrorAction, useDemoStore } from '@/lib/store';
import { usePreferences } from '@/providers/AppProviders';

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = useAppPathname();
  const router = useAppRouter();
  const { locale, setLocale, t } = usePreferences();
  const { storageError } = useDemoStore();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const reducedMotion = Boolean(useReducedMotion());
  const mainScrollRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0;
    }
  }, [pathname]);

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  const navItems = [
    {
      href: '/admin',
      label: t('adminNavOverview'),
      shortLabel: locale === 'en' ? 'Overview' : 'Ringkasan',
      icon: (active: boolean) => (
        <SquaresFour size={19} weight={active ? 'fill' : 'light'} aria-hidden="true" />
      ),
    },
    {
      href: '/admin/products',
      label: t('adminNavProducts'),
      shortLabel: locale === 'en' ? 'Products' : 'Produk',
      icon: (active: boolean) => (
        <Package size={19} weight={active ? 'fill' : 'light'} aria-hidden="true" />
      ),
    },
    {
      href: '/admin/content',
      label: t('adminNavContent'),
      shortLabel: locale === 'en' ? 'Content' : 'Konten',
      icon: (active: boolean) => (
        <FileText size={19} weight={active ? 'fill' : 'light'} aria-hidden="true" />
      ),
    },
    {
      href: '/admin/orders',
      label: t('adminNavOrders'),
      shortLabel: locale === 'en' ? 'Orders' : 'Pesanan',
      icon: (active: boolean) => (
        <ShoppingBagOpen size={19} weight={active ? 'fill' : 'light'} aria-hidden="true" />
      ),
    },
    {
      href: '/admin/settings',
      label: t('adminNavSettings'),
      shortLabel: locale === 'en' ? 'Settings' : 'Setelan',
      icon: (active: boolean) => (
        <Gear size={19} weight={active ? 'fill' : 'light'} aria-hidden="true" />
      ),
    },
  ];

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      router.push('/admin/login');
      router.refresh();
    }
  };

  return (
    <div className="h-dvh overflow-hidden flex flex-col lg:flex-row bg-canvas text-ink">
      {/* Desktop Fixed Sidebar */}
      <aside
        className={clsx(
          'hidden lg:flex h-dvh flex-col border-r border-line bg-elevated shrink-0 transition-[width] duration-200',
          sidebarOpen ? 'w-64' : 'w-[72px]'
        )}
      >
        <div className="h-16 px-4 border-b border-line flex items-center justify-between gap-2 shrink-0">
          {sidebarOpen && (
            <AppLink href="/admin" aria-label="NUSA MAISON CMS">
              <BrandWordmark compact />
            </AppLink>
          )}
          <IconButton
            ariaLabel={sidebarOpen ? 'Ciutkan sidebar' : 'Bentangkan sidebar'}
            aria-expanded={sidebarOpen}
            onClick={() => setSidebarOpen((v) => !v)}
          >
            <SidebarSimple size={18} weight="light" aria-hidden="true" />
          </IconButton>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto nm-scroll p-3">
          <nav aria-label="Navigasi CMS" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <AppLink
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={clsx(
                    'relative flex items-center gap-3 min-h-11 px-3 py-2 rounded-[2px] text-sm transition-colors duration-150',
                    active
                      ? 'text-canvas font-medium'
                      : 'text-ink-muted hover:text-ink hover:bg-surface'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="admin-sidebar-active"
                      transition={reducedMotion ? { duration: 0 } : SPRING_PILL}
                      aria-hidden="true"
                      className="absolute inset-0 bg-ink rounded-[2px]"
                    />
                  )}
                  <span className="relative z-10 shrink-0">{item.icon(active)}</span>
                  {sidebarOpen && (
                    <span className="relative z-10 truncate">{item.label}</span>
                  )}
                </AppLink>
              );
            })}
          </nav>
        </div>

        <div className="p-3 border-t border-line flex flex-col gap-1.5 shrink-0">
          <AppLink
            href="/"
            target="_blank"
            className="flex items-center gap-2.5 min-h-11 px-3 rounded-[2px] text-xs font-medium text-ink hover:bg-surface transition-colors duration-150"
          >
            <ArrowSquareOut size={16} weight="light" aria-hidden="true" />
            {sidebarOpen && <span className="truncate">{t('adminViewStorefront')}</span>}
          </AppLink>
          <button
            type="button"
            disabled={loggingOut}
            onClick={handleLogout}
            className="flex items-center gap-2.5 min-h-11 px-3 rounded-[2px] text-xs font-medium text-danger hover:bg-surface text-left transition-colors duration-150"
          >
            <SignOut size={16} weight="light" aria-hidden="true" />
            {sidebarOpen && <span className="truncate">{t('adminLogout')}</span>}
          </button>
        </div>
      </aside>

      {/* Main Column: Fixed Header + Inner Scrollable Content */}
      <div className="flex-1 min-w-0 h-dvh flex flex-col overflow-hidden">
        <header className="h-14 lg:h-16 px-4 sm:px-6 border-b border-line bg-canvas flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <AppLink
              href="/admin"
              aria-label="NUSA MAISON CMS"
              className="lg:hidden shrink-0"
            >
              <BrandWordmark compact />
            </AppLink>
            <span className="hidden lg:inline text-xs font-medium tracking-[0.04em] uppercase text-ink-muted truncate">
              {t('adminTitle')}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <AppLink
              href="/"
              aria-label={t('adminViewStorefront')}
              className="inline-flex items-center justify-center gap-1.5 min-h-10 min-w-10 px-2.5 sm:px-3 border border-control rounded-[2px] text-xs font-medium text-ink hover:bg-surface transition-colors duration-150"
            >
              <ArrowSquareOut size={15} weight="light" aria-hidden="true" />
              <span className="hidden sm:inline">{t('adminViewStorefront')}</span>
            </AppLink>
            <button
              type="button"
              onClick={() => setLocale(locale === 'id' ? 'en' : 'id')}
              aria-label="Switch language"
              className="min-h-10 min-w-10 px-2.5 border border-control rounded-[2px] text-xs uppercase text-ink hover:bg-surface transition-colors duration-150"
            >
              {locale.toUpperCase()}
            </button>
            <ThemeToggle />
            <button
              type="button"
              disabled={loggingOut}
              onClick={handleLogout}
              aria-label={t('adminLogout')}
              title={t('adminLogout')}
              className="lg:hidden inline-flex items-center justify-center min-h-10 min-w-10 border border-control rounded-[2px] text-danger hover:bg-surface transition-colors duration-150"
            >
              <SignOut size={16} weight="light" aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="px-4 sm:px-6 py-2 bg-surface border-b border-line text-[11px] sm:text-xs text-ink-muted shrink-0">
          {t('adminDemoBanner')}
        </div>

        <main
          ref={mainScrollRef}
          data-lenis-prevent
          data-testid="admin-scroll-area"
          className="flex-1 min-h-0 overflow-y-auto nm-scroll nm-scroll-shadow"
        >
          <div className="p-4 sm:p-6 lg:p-8 pb-24 lg:pb-10 max-w-[1320px] w-full">
            {storageError && (
              <div className="mb-6">
                <ErrorBanner
                  message={storageError}
                  actionLabel={t('announcementDismiss')}
                  onAction={clearStorageErrorAction}
                />
              </div>
            )}
            <motion.div
              key={pathname}
              variants={pageEnterVariants(reducedMotion)}
              initial="initial"
              animate="animate"
            >
              {children}
            </motion.div>
          </div>
        </main>
      </div>

      {/* Mobile-First Bottom Dock Bar */}
      <nav
        aria-label="Navigasi CMS Mobile"
        data-testid="admin-mobile-dock"
        className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-elevated/95 backdrop-blur-md border-t border-line pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 h-[62px]">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <AppLink
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={clsx(
                  'relative flex flex-col items-center justify-center gap-1 px-1 text-[10px] tracking-[0.02em] transition-transform duration-150 active:scale-[0.94]',
                  active ? 'text-ink font-medium' : 'text-ink-muted hover:text-ink'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="admin-mobile-dock-bar"
                    transition={reducedMotion ? { duration: 0 } : SPRING_PILL}
                    aria-hidden="true"
                    className="absolute top-0 inset-x-3 h-[2px] bg-accent"
                  />
                )}
                <span className="shrink-0">{item.icon(active)}</span>
                <span className="truncate max-w-full leading-none">{item.shortLabel}</span>
              </AppLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
