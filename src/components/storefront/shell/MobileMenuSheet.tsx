'use client';

import { BookmarkSimple } from '@phosphor-icons/react';
import { AppImage } from '@/components/adapters/AppImage';
import { AppLink } from '@/components/adapters/AppLink';
import { ThemeToggle } from '@/components/storefront/shell/ThemeToggle';
import { SegmentedControl } from '@/components/ui/InteractiveControls';
import { SlideDrawer } from '@/components/ui/Overlays';
import { useDemoStore } from '@/lib/store';
import { useOverlayUI, usePreferences } from '@/providers/AppProviders';

export function MobileMenuSheet() {
  const { activeOverlay, closeOverlay, openWishlist } = useOverlayUI();
  const { locale, currency, setLocale, setCurrency, pick, t } = usePreferences();
  const { state } = useDemoStore();

  const open = activeOverlay.type === 'menu';

  return (
    <SlideDrawer
      open={open}
      onClose={closeOverlay}
      side="left"
      title="NUSA MAISON"
      closeLabel={t('navCloseMenu')}
      footer={
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <SegmentedControl
              ariaLabel={t('languageLabel')}
              value={locale}
              options={[
                { value: 'id', label: 'ID' },
                { value: 'en', label: 'EN' },
              ]}
              onChange={setLocale}
              compact
            />
            <SegmentedControl
              ariaLabel={t('currencyLabel')}
              value={currency}
              options={[
                { value: 'IDR', label: 'IDR' },
                { value: 'USD', label: 'USD' },
              ]}
              onChange={setCurrency}
              compact
            />
          </div>
          <div className="flex items-center justify-between gap-3">
            <ThemeToggle showLabel />
            <AppLink
              href="/admin/login"
              onClick={closeOverlay}
              className="text-xs text-ink-muted hover:text-ink underline underline-offset-4 py-2"
            >
              {t('navAdminLogin')}
            </AppLink>
          </div>
        </div>
      }
    >
      <nav aria-label="Navigasi Mobile" className="flex flex-col gap-6">
        <ul className="flex flex-col border-b border-line pb-5 gap-1">
          {[
            { href: '/', label: locale === 'en' ? 'Home' : 'Beranda' },
            { href: '/collections', label: t('navCollections') },
            { href: '/lookbook', label: t('navLookbook') },
            { href: '/atelier', label: t('navAtelier') },
            { href: '/policies', label: t('navPolicies') },
          ].map((link) => (
            <li key={link.href}>
              <AppLink
                href={link.href}
                onClick={closeOverlay}
                className="flex items-center justify-between min-h-11 py-2 font-serif text-2xl text-ink hover:text-accent transition-colors"
              >
                <span>{link.label}</span>
              </AppLink>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={() => {
                closeOverlay();
                window.setTimeout(openWishlist, 160);
              }}
              className="w-full flex items-center justify-between min-h-11 py-2 text-sm text-ink-muted hover:text-ink"
            >
              <span className="inline-flex items-center gap-2">
                <BookmarkSimple size={17} weight="light" aria-hidden="true" />
                {t('navWishlist')} ({state.wishlist.length})
              </span>
            </button>
          </li>
        </ul>

        <div className="flex flex-col gap-3">
          <p className="t-meta uppercase text-ink-muted">{t('filterCategory')}</p>
          <div className="grid grid-cols-2 gap-3">
            {state.categories.map((cat) => (
              <AppLink
                key={cat.slug}
                href={`/collections/${cat.slug}`}
                onClick={closeOverlay}
                className="group flex flex-col gap-2"
              >
                <div className="aspect-[3/4] w-full bg-surface overflow-hidden">
                  <AppImage
                    src={cat.imageSrc}
                    alt={pick(cat.name)}
                    width={cat.width}
                    height={cat.height}
                    priority="low-hidden"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <span className="text-xs font-medium text-ink">{pick(cat.name)}</span>
              </AppLink>
            ))}
          </div>
        </div>
      </nav>
    </SlideDrawer>
  );
}
