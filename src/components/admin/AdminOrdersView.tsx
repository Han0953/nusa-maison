'use client';

import { clsx } from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import { useMemo, useState } from 'react';
import { AppImage } from '@/components/adapters/AppImage';
import { EmptyState, OrderStatusBadge } from '@/components/ui/Feedback';
import { SelectField } from '@/components/ui/FormFields';
import { SlideDrawer } from '@/components/ui/Overlays';
import { AdminTableSkeleton } from '@/components/ui/Skeletons';
import { formatMoney } from '@/lib/currency';
import { SPRING_PILL } from '@/lib/motion';
import { setOrderStatusAction, useDemoStore } from '@/lib/store';
import type { Order, OrderStatus } from '@/lib/types';
import { usePreferences } from '@/providers/AppProviders';

const STATUS_TABS: Array<{ value: 'all' | OrderStatus; id: string; en: string }> = [
  { value: 'all', id: 'Semua', en: 'All' },
  { value: 'pending', id: 'Menunggu', en: 'Pending' },
  { value: 'confirmed', id: 'Dikonfirmasi', en: 'Confirmed' },
  { value: 'packed', id: 'Dikemas', en: 'Packed' },
  { value: 'shipped', id: 'Dikirim', en: 'Shipped' },
  { value: 'cancelled', id: 'Dibatalkan', en: 'Cancelled' },
];

export function AdminOrdersView() {
  const { locale, pick, t } = usePreferences();
  const { state, hydrated } = useDemoStore();
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const reducedMotion = Boolean(useReducedMotion());

  const filteredOrders = useMemo(
    () =>
      statusFilter === 'all'
        ? state.orders
        : state.orders.filter((o) => o.status === statusFilter),
    [state.orders, statusFilter]
  );

  const selectedOrder: Order | undefined = useMemo(
    () => state.orders.find((o) => o.id === selectedOrderId),
    [state.orders, selectedOrderId]
  );

  if (!hydrated) {
    return <AdminTableSkeleton mode="orders" />;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="border-b border-line pb-5">
        <h1 className="t-display text-ink">{t('adminNavOrders')}</h1>
        <p className="text-xs text-ink-muted mt-1">
          {locale === 'en'
            ? 'Track checkout demo orders alongside the labeled sample order and update fulfillment stages.'
            : 'Pantau pesanan baru dari checkout storefront bersama sampel demo berlabel jelas dan perbarui status pemenuhan.'}
        </p>
      </div>

      {/* Status Filter Tabs */}
      <div role="tablist" aria-label="Filter Status Pesanan" className="flex flex-wrap gap-2">
        {STATUS_TABS.map((tab) => {
          const active = statusFilter === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setStatusFilter(tab.value)}
              className={clsx(
                'relative min-h-10 px-3.5 border rounded-[2px] text-xs transition-colors duration-150',
                active
                  ? 'border-ink text-canvas font-medium'
                  : 'border-control text-ink hover:bg-surface'
              )}
            >
              {active && (
                <motion.span
                  layoutId="admin-orders-tab"
                  transition={reducedMotion ? { duration: 0 } : SPRING_PILL}
                  aria-hidden="true"
                  className="absolute inset-0 bg-ink"
                />
              )}
              <span className="relative z-10">{locale === 'en' ? tab.en : tab.id}</span>
            </button>
          );
        })}
      </div>

      {filteredOrders.length === 0 ? (
        <EmptyState
          body={
            locale === 'en'
              ? 'No orders match the selected fulfillment status.'
              : 'Belum ada pesanan pada status pemenuhan yang dipilih.'
          }
          actionLabel={locale === 'en' ? 'Show All Orders' : 'Tampilkan Semua'}
          onAction={() => setStatusFilter('all')}
        />
      ) : (
        <div className="border border-line bg-elevated overflow-x-auto nm-scroll">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface text-ink-muted border-b border-line">
              <tr>
                <th className="px-4 py-3 font-medium">No. Referensi</th>
                <th className="px-4 py-3 font-medium">{locale === 'en' ? 'Customer' : 'Pelanggan'}</th>
                <th className="px-4 py-3 font-medium">Total</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">{locale === 'en' ? 'Detail' : 'Rincian'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-surface/40">
                  <td className="px-4 py-3.5 tabular-nums font-medium text-ink">
                    <span>{order.orderNumber}</span>
                    {order.isDemoSample && (
                      <span className="ml-2 px-1.5 py-0.5 bg-surface border border-line text-[10px]">
                        [Sampel Demo]
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="text-ink">{order.customer.fullName}</p>
                    <p className="text-ink-muted">{order.customer.email}</p>
                  </td>
                  <td className="px-4 py-3.5 tabular-nums font-medium">
                    {formatMoney(order.total, order.currency)}
                  </td>
                  <td className="px-4 py-3.5">
                    <OrderStatusBadge status={order.status} />
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedOrderId(order.id)}
                      className="nm-btn-secondary min-h-9 px-3 border border-control rounded-[2px] text-xs font-medium text-ink transition-colors duration-200 active:scale-[0.97]"
                    >
                      <span className="relative z-10">{locale === 'en' ? 'Inspect' : 'Kelola'}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Order Detail Drawer */}
      <SlideDrawer
        open={Boolean(selectedOrder)}
        onClose={() => setSelectedOrderId(null)}
        side="right"
        title={selectedOrder ? selectedOrder.orderNumber : ''}
        closeLabel={t('navCloseMenu')}
      >
        {selectedOrder && (
          <div className="flex flex-col gap-6 text-sm">
            <div className="flex items-center justify-between">
              <OrderStatusBadge status={selectedOrder.status} />
              <span className="text-xs text-ink-muted tabular-nums">
                {new Date(selectedOrder.createdAt).toLocaleString(locale === 'en' ? 'en-US' : 'id-ID')}
              </span>
            </div>

            <SelectField
              label={locale === 'en' ? 'Update Fulfillment Status' : 'Perbarui Status Pemenuhan'}
              value={selectedOrder.status}
              onChange={(e) =>
                setOrderStatusAction(selectedOrder.id, e.target.value as OrderStatus)
              }
            >
              {STATUS_TABS.filter((s) => s.value !== 'all').map((s) => (
                <option key={s.value} value={s.value}>
                  {locale === 'en' ? s.en : s.id}
                </option>
              ))}
            </SelectField>

            <div className="border-t border-line pt-4 flex flex-col gap-1 text-xs">
              <p className="t-meta uppercase text-ink-muted mb-1">
                {locale === 'en' ? 'Recipient' : 'Penerima'}
              </p>
              <p className="text-sm font-medium text-ink">{selectedOrder.customer.fullName}</p>
              <p className="text-ink-muted">{selectedOrder.customer.email}</p>
              <p className="text-ink-muted">{selectedOrder.customer.phone}</p>
              <p className="text-ink-muted">
                {selectedOrder.customer.addressLine}, {selectedOrder.customer.city}{' '}
                {selectedOrder.customer.postalCode}, {selectedOrder.customer.country}
              </p>
              {selectedOrder.giftPackaging && (
                <p className="mt-2 text-accent">
                  {t('giftPackagingOption')}
                  {selectedOrder.giftNote ? `: "${selectedOrder.giftNote}"` : ''}
                </p>
              )}
            </div>

            <ul className="divide-y divide-line border-t border-b border-line">
              {selectedOrder.items.map((item) => (
                <li key={item.sku} className="py-3 flex items-center gap-3">
                  <AppImage
                    src={item.thumbnailSrc}
                    alt={pick(item.name)}
                    width={960}
                    height={1280}
                    className="w-12 h-auto object-cover bg-surface shrink-0"
                  />
                  <div className="flex-1 min-w-0 text-xs">
                    <p className="font-serif text-sm text-ink truncate">{pick(item.name)}</p>
                    <p className="text-ink-muted">
                      {item.size} × {item.quantity} · {item.sku}
                    </p>
                  </div>
                  <span className="text-xs tabular-nums font-medium">
                    {formatMoney(
                      {
                        idr: item.unitPrice.idr * item.quantity,
                        usd: item.unitPrice.usd * item.quantity,
                      },
                      selectedOrder.currency
                    )}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex justify-between font-medium text-base">
              <span>{t('totalLabel')}</span>
              <span className="tabular-nums">
                {formatMoney(selectedOrder.total, selectedOrder.currency)}
              </span>
            </div>
          </div>
        )}
      </SlideDrawer>
    </div>
  );
}
