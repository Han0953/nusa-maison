'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useMemo } from 'react';
import { AppLink } from '@/components/adapters/AppLink';
import { EmptyState, OrderStatusBadge, StatusBadge } from '@/components/ui/Feedback';
import { formatMoney } from '@/lib/currency';
import { EASE_OUT_EDITORIAL } from '@/lib/motion';
import { getLowStockVariants, getPublishedProducts } from '@/lib/repository';
import { useDemoStore } from '@/lib/store';
import { usePreferences } from '@/providers/AppProviders';

export function AdminOverviewView() {
  const { currency, locale, pick, t } = usePreferences();
  const { state, hydrated } = useDemoStore();
  const reducedMotion = Boolean(useReducedMotion());

  const publishedProducts = useMemo(() => getPublishedProducts(state.products), [state.products]);
  const lowStock = useMemo(() => getLowStockVariants(state.products, 3), [state.products]);
  const activePromos = useMemo(() => state.promos.filter((p) => p.active), [state.promos]);

  const totalOrderValue = useMemo(
    () =>
      state.orders
        .filter((o) => o.status !== 'cancelled')
        .reduce(
          (acc, o) => ({ idr: acc.idr + o.total.idr, usd: acc.usd + o.total.usd }),
          { idr: 0, usd: 0 }
        ),
    [state.orders]
  );

  const activeQueue = useMemo(
    () => state.orders.filter((o) => o.status === 'pending' || o.status === 'confirmed').slice(0, 5),
    [state.orders]
  );

  if (!hydrated) {
    return (
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-24 bg-surface animate-pulse" />
          ))}
        </div>
        <div className="h-56 bg-surface animate-pulse" />
      </div>
    );
  }

  const metrics = [
    {
      label: locale === 'en' ? 'Published Garments' : 'Busana Terbit',
      value: String(publishedProducts.length),
      sub: `${state.products.length} ${locale === 'en' ? 'total records' : 'total entri'}`,
    },
    {
      label: locale === 'en' ? 'Low Stock Variants (<=3)' : 'Varian Stok Menipis (<=3)',
      value: String(lowStock.length),
      sub: locale === 'en' ? 'Active alerts' : 'Perlu tinjau stok',
    },
    {
      label: locale === 'en' ? 'Session Orders' : 'Pesanan Sesi',
      value: String(state.orders.length),
      sub: formatMoney(totalOrderValue, currency),
    },
    {
      label: locale === 'en' ? 'Active Promo Codes' : 'Kode Promo Aktif',
      value: String(activePromos.length),
      sub: state.cms.announcementBar.enabled
        ? locale === 'en'
          ? 'Announcement active'
          : 'Bar pengumuman aktif'
        : locale === 'en'
          ? 'Announcement hidden'
          : 'Bar pengumuman nonaktif',
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="t-display text-ink">{t('adminNavOverview')}</h1>
          <p className="text-xs text-ink-muted mt-1">
            {locale === 'en'
              ? 'Live figures computed directly from active catalog and session order records.'
              : 'Seluruh angka dihitung langsung dari data katalog dan pesanan sesi aktif.'}
          </p>
        </div>
        <AppLink
          href="/admin/products"
          className="inline-flex items-center justify-center min-h-11 px-4 py-2.5 bg-ink text-canvas rounded-[2px] text-xs font-medium"
        >
          {t('adminNavProducts')}
        </AppLink>
      </div>

      {/* Real Computed Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, idx) => (
          <motion.div
            key={m.label}
            initial={reducedMotion ? undefined : { opacity: 0.35, transform: 'translateY(12px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            transition={{
              duration: 0.5,
              delay: reducedMotion ? 0 : idx * 0.06,
              ease: EASE_OUT_EDITORIAL,
            }}
            className="border border-line bg-elevated p-4 sm:p-5 flex flex-col gap-1.5 transition-colors duration-300 hover:border-control"
          >
            <p className="t-eyebrow text-ink-muted">{m.label}</p>
            <p className="font-serif text-3xl font-normal text-ink tabular-nums">{m.value}</p>
            <p className="text-xs text-ink-muted tabular-nums">{m.sub}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Low Stock Table */}
        <motion.section
          initial={reducedMotion ? undefined : { opacity: 0, transform: 'translateY(14px)' }}
          animate={{ opacity: 1, transform: 'translateY(0px)' }}
          transition={{ duration: 0.56, delay: reducedMotion ? 0 : 0.14, ease: EASE_OUT_EDITORIAL }}
          className="lg:col-span-6 border border-line bg-elevated p-5 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="t-title text-ink">
              {locale === 'en' ? 'Low Stock Variants' : 'Varian Stok Menipis'}
            </h2>
            <AppLink href="/admin/products" className="text-xs text-accent underline underline-offset-4">
              {locale === 'en' ? 'Manage all' : 'Kelola semua'}
            </AppLink>
          </div>

          {lowStock.length === 0 ? (
            <EmptyState
              body={
                locale === 'en'
                  ? 'All active garment variants currently have more than 3 pieces in stock.'
                  : 'Seluruh varian busana saat ini memiliki stok di atas 3 potong.'
              }
            />
          ) : (
            <div className="overflow-x-auto nm-scroll">
              <table className="w-full text-left text-xs tabular-nums">
                <thead className="border-b border-line text-ink-muted">
                  <tr>
                    <th className="py-2 pr-3 font-medium">SKU</th>
                    <th className="py-2 pr-3 font-medium">{locale === 'en' ? 'Garment' : 'Busana'}</th>
                    <th className="py-2 pr-3 font-medium">{t('filterSize')}</th>
                    <th className="py-2 font-medium text-right">{locale === 'en' ? 'Stock' : 'Stok'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {lowStock.map((entry) => (
                    <tr key={entry.variant.sku}>
                      <td className="py-2.5 pr-3 text-ink-muted">{entry.variant.sku}</td>
                      <td className="py-2.5 pr-3">
                        <AppLink
                          href={`/admin/products?edit=${entry.product.id}`}
                          className="text-ink hover:text-accent underline underline-offset-4"
                        >
                          {pick(entry.product.name)}
                        </AppLink>
                      </td>
                      <td className="py-2.5 pr-3">{entry.variant.size}</td>
                      <td className="py-2.5 text-right">
                        <StatusBadge
                          tone={entry.variant.stock === 0 ? 'error' : 'accent'}
                          label={String(entry.variant.stock)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.section>

        {/* Fulfillment Action Queue */}
        <motion.section
          initial={reducedMotion ? undefined : { opacity: 0, transform: 'translateY(14px)' }}
          animate={{ opacity: 1, transform: 'translateY(0px)' }}
          transition={{ duration: 0.56, delay: reducedMotion ? 0 : 0.2, ease: EASE_OUT_EDITORIAL }}
          className="lg:col-span-6 border border-line bg-elevated p-5 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="t-title text-ink">
              {locale === 'en' ? 'Fulfillment Queue' : 'Antrean Pemenuhan Pesanan'}
            </h2>
            <AppLink href="/admin/orders" className="text-xs text-accent underline underline-offset-4">
              {locale === 'en' ? 'Open Orders' : 'Buka Pesanan'}
            </AppLink>
          </div>

          {activeQueue.length === 0 ? (
            <EmptyState
              body={
                locale === 'en'
                  ? 'No pending or confirmed orders waiting for packing.'
                  : 'Tidak ada pesanan menunggu atau terkonfirmasi saat ini.'
              }
            />
          ) : (
            <ul className="divide-y divide-line">
              {activeQueue.map((order) => (
                <li key={order.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <AppLink
                        href="/admin/orders"
                        className="font-medium text-ink hover:text-accent tabular-nums"
                      >
                        {order.orderNumber}
                      </AppLink>
                      {order.isDemoSample && (
                        <span className="px-1.5 py-0.5 bg-surface border border-line text-[10px]">
                          [Sampel Demo]
                        </span>
                      )}
                    </div>
                    <p className="text-ink-muted truncate">{order.customer.fullName}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="tabular-nums font-medium">
                      {formatMoney(order.total, order.currency)}
                    </span>
                    <OrderStatusBadge status={order.status} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </motion.section>
      </div>
    </div>
  );
}
