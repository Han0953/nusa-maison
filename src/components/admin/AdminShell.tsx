'use client';

import {
  ArrowSquareOut,
  FileText,
  Gear,
  List,
  Package,
  ShoppingBagOpen,
  SidebarSimple,
  SignOut,
  SquaresFour,
} from '@phosphor-icons/react';
import { clsx } from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import { useState, type ReactNode } from 'react';
import { AppLink } from '@/components/adapters/AppLink';
import { useAppPathname, useAppRouter } from '@/components/adapters/navigation';
import { ThemeToggle } from '@/components/storefront/shell/ThemeToggle';
import { BrandWordmark } from '@/components/ui/BrandMark';
import { IconButton } from '@/components/ui/Button';
import { ErrorBanner } from '@/components/ui/Feedback';
import { SlideDrawer } from '@/components/ui/Overlays';
import { pageEnterVariants, SPRING_PILL } from '@/lib/motion';
import { clearStorageErrorAction, useDemoStore } from '@/lib/store';
import { usePreferences } from '@/providers/AppProviders';

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = useAppPathname();
  const router = useAppRouter();
  const { locale, setLocale, t } = usePreferences();
  const { storageError } = useDemoStore();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const reducedMotion = Boolean(useReducedMotion());

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  const navItems = [
    { href: '/admin', label: t('adminNavOverview'), icon: <SquaresFour size={18} weight="light" aria-hidden="true" /> },
    { href: '/admin/products', label: t('adminNavProducts'), icon: <Package size={18} weight="light" aria-hidden="true" /> },
    { href: '/admin/content', label: t('adminNavContent'), icon: <FileText size={18} weight="light" aria-hidden="true" /> },
    { href: '/admin/orders', label: t('adminNavOrders'), icon: <ShoppingBagOpen size={18} weight="light" aria-hidden="true" /> },
    { href: '/admin/settings', label: t('adminNavSettings'), icon: <Gear size={18} weight="light" aria-hidden="true" /> },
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

  const navList = (isDrawer: boolean, onNavigate?: () => void) => (
    <nav aria-label="Navigasi CMS" className="flex flex-col gap-1">
      {navItems.map((item) => {
        const active = pathname === item.href;
        return (
          <AppLink
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={clsx(
              'relative flex items-center gap-3 min-h-11 px-3 py-2 rounded-[2px] text-sm transition-colors duration-150',
              active
                ? 'text-canvas font-medium'
                : 'text-ink-muted hover:text-ink hover:bg-surface'
            )}
          >
            {active && (
              <motion.span
                layoutId={isDrawer ? 'admin-mobile-nav-active' : 'admin-sidebar-active'}
                transition={reducedMotion ? { duration: 0 } : SPRING_PILL}
                aria-hidden="true"
                className="absolute inset-0 bg-ink rounded-[2px]"
              />
            )}
            <span className="relative z-10 shrink-0">{item.icon}</span>
            {(isDrawer || sidebarOpen) && (
              <span className="relative z-10 truncate">{item.label}</span>
            )}
          </AppLink>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-dvh flex flex-col lg:flex-row bg-canvas text-ink">
      {/* Desktop Sidebar */}
      <aside
        className={clsx(
          'hidden lg:flex flex-col border-r border-line bg-elevated shrink-0 transition-[width] duration-150',
          sidebarOpen ? 'w-64' : 'w-[72px]'
        )}
      >
        <div className="h-16 px-4 border-b border-line flex items-center justify-between gap-2">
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

        <div className="flex-1 p-3">{navList(false)}</div>

        <div className="p-3 border-t border-line flex flex-col gap-2">
          <AppLink
            href="/"
            target="_blank"
            className="flex items-center gap-2.5 min-h-11 px-3 rounded-[2px] text-xs font-medium text-ink hover:bg-surface"
          >
            <ArrowSquareOut size={16} weight="light" aria-hidden="true" />
            {sidebarOpen && <span>{t('adminViewStorefront')}</span>}
          </AppLink>
          <button
            type="button"
            disabled={loggingOut}
            onClick={handleLogout}
            className="flex items-center gap-2.5 min-h-11 px-3 rounded-[2px] text-xs font-medium text-danger hover:bg-surface text-left"
          >
            <SignOut size={16} weight="light" aria-hidden="true" />
            {sidebarOpen && <span>{t('adminLogout')}</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 px-4 sm:px-6 border-b border-line bg-canvas flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label={t('navMenu')}
              className="lg:hidden inline-flex items-center gap-2 min-h-11 px-2 -ml-2 text-xs font-medium text-ink"
            >
              <List size={20} weight="light" aria-hidden="true" />
              <span>{t('navMenu')}</span>
            </button>
            <span className="text-xs font-medium tracking-[0.04em] uppercase text-ink-muted">
              {t('adminTitle')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <AppLink
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 min-h-10 px-3 border border-control rounded-[2px] text-xs font-medium text-ink hover:bg-surface"
            >
              <ArrowSquareOut size={14} weight="light" aria-hidden="true" />
              <span>{t('adminViewStorefront')}</span>
            </AppLink>
            <button
              type="button"
              onClick={() => setLocale(locale === 'id' ? 'en' : 'id')}
              className="min-h-10 min-w-10 px-2.5 border border-control rounded-[2px] text-xs uppercase text-ink hover:bg-surface"
            >
              {locale.toUpperCase()}
            </button>
            <ThemeToggle />
          </div>
        </header>

        <div className="px-4 sm:px-6 py-2.5 bg-surface border-b border-line text-xs text-ink-muted">
          {t('adminDemoBanner')}
        </div>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1320px] w-full">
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
        </main>
      </div>

      <SlideDrawer
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        side="left"
        title="NUSA MAISON CMS"
        closeLabel={t('navCloseMenu')}
      >
        <div className="flex flex-col gap-6">
          {navList(true, () => setMobileNavOpen(false))}
          <div className="border-t border-line pt-4 flex flex-col gap-2">
            <AppLink
              href="/"
              onClick={() => setMobileNavOpen(false)}
              className="flex items-center gap-2 min-h-11 px-3 text-sm text-ink"
            >
              <ArrowSquareOut size={16} weight="light" aria-hidden="true" />
              <span>{t('adminViewStorefront')}</span>
            </AppLink>
            <button
              type="button"
              disabled={loggingOut}
              onClick={handleLogout}
              className="flex items-center gap-2 min-h-11 px-3 text-sm text-danger text-left"
            >
              <SignOut size={16} weight="light" aria-hidden="true" />
              <span>{t('adminLogout')}</span>
            </button>
          </div>
        </div>
      </SlideDrawer>
    </div>
  );
}
