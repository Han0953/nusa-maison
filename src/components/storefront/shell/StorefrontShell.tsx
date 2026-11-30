'use client';

import type { ReactNode } from 'react';
import { AnnouncementBar } from '@/components/storefront/shell/AnnouncementBar';
import { CartDrawer } from '@/components/storefront/shell/CartDrawer';
import { LookShopDrawer } from '@/components/storefront/shell/LookShopDrawer';
import { MobileMenuSheet } from '@/components/storefront/shell/MobileMenuSheet';
import { SearchOverlay } from '@/components/storefront/shell/SearchOverlay';
import { StorefrontFooter } from '@/components/storefront/shell/StorefrontFooter';
import { StorefrontHeader } from '@/components/storefront/shell/StorefrontHeader';
import { WishlistDrawer } from '@/components/storefront/shell/WishlistDrawer';
import { usePreferences } from '@/providers/AppProviders';

export function StorefrontShell({ children }: { children: ReactNode }) {
  const { t } = usePreferences();

  return (
    <div className="min-h-dvh flex flex-col bg-canvas text-ink">
      <a href="#konten" className="skip-link">
        {t('skipToContent')}
      </a>
      <AnnouncementBar />
      <StorefrontHeader />
      <main id="konten" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <StorefrontFooter />

      <MobileMenuSheet />
      <CartDrawer />
      <WishlistDrawer />
      <SearchOverlay />
      <LookShopDrawer />
    </div>
  );
}
