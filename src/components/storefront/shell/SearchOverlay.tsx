'use client';

import { MagnifyingGlass } from '@phosphor-icons/react';
import { useEffect, useMemo, useState } from 'react';
import { AppImage } from '@/components/adapters/AppImage';
import { AppLink } from '@/components/adapters/AppLink';
import { Button } from '@/components/ui/Button';
import { EmptyState, PriceTag } from '@/components/ui/Feedback';
import { ModalDialog } from '@/components/ui/Overlays';
import { getProductPrimaryMedia, searchPublishedProducts } from '@/lib/repository';
import { useDemoStore } from '@/lib/store';
import { useOverlayUI, usePreferences } from '@/providers/AppProviders';

export function SearchOverlay() {
  const { activeOverlay, closeOverlay } = useOverlayUI();
  const { locale, pick, t } = usePreferences();
  const { state } = useDemoStore();
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');

  const open = activeOverlay.type === 'search';

  useEffect(() => {
    const id = window.setTimeout(() => {
      setDebounced(query);
    }, 150);
    return () => window.clearTimeout(id);
  }, [query]);

  const searching = query !== debounced;

  const results = useMemo(
    () => searchPublishedProducts(state.products, debounced, locale),
    [state.products, debounced, locale]
  );

  return (
    <ModalDialog
      open={open}
      onClose={closeOverlay}
      title={t('navSearch')}
      closeLabel={t('navCloseMenu')}
      maxWidthClassName="max-w-3xl"
    >
      <div className="flex flex-col gap-6">
        <div className="relative">
          <label htmlFor="archive-search-input" className="sr-only">
            {t('navSearch')}
          </label>
          <MagnifyingGlass
            size={18}
            weight="light"
            aria-hidden="true"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none"
          />
          <input
            id="archive-search-input"
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('emptySearchPrompt')}
            className="w-full min-h-12 pl-10 pr-4 bg-canvas border border-control rounded-[2px] text-sm text-ink placeholder:text-ink-muted/70 focus:border-ink"
          />
        </div>

        {searching ? (
          <p className="text-xs text-ink-muted">
            {locale === 'en' ? 'Searching archive...' : 'Mencari di arsip...'}
          </p>
        ) : debounced.trim() === '' ? (
          <div className="flex flex-col gap-4">
            <p className="t-meta uppercase text-ink-muted">{t('filterCategory')}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {state.categories.map((cat) => (
                <AppLink
                  key={cat.slug}
                  href={`/collections/${cat.slug}`}
                  onClick={closeOverlay}
                  className="border border-line bg-surface/50 p-3 text-xs font-medium text-ink hover:border-ink transition-colors"
                >
                  {pick(cat.name)}
                </AppLink>
              ))}
            </div>
          </div>
        ) : results.length === 0 ? (
          <div className="flex flex-col gap-4">
            <EmptyState body={`${t('emptySearchNonePrefix')} "${debounced.trim()}".`} />
            <div>
              <Button variant="secondary" onClick={() => setQuery('')}>
                {t('clearSearch')}
              </Button>
            </div>
          </div>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {results.map((product) => {
              const media = getProductPrimaryMedia(product);
              return (
                <li key={product.id}>
                  <AppLink
                    href={`/products/${product.slug}`}
                    onClick={closeOverlay}
                    className="flex items-center gap-3.5 p-2.5 border border-line hover:border-ink transition-colors"
                  >
                    <AppImage
                      src={media.src}
                      alt={pick(media.alt)}
                      width={media.width}
                      height={media.height}
                      className="w-16 h-auto object-cover shrink-0 bg-surface"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-base text-ink truncate">{pick(product.name)}</p>
                      <p className="text-xs text-ink-muted truncate">{pick(product.subtitle)}</p>
                      <PriceTag amount={product.price} className="text-xs text-ink mt-1 block" />
                    </div>
                  </AppLink>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </ModalDialog>
  );
}
