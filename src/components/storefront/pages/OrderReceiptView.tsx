'use client';

import { Printer } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { useMemo } from 'react';
import { AppImage } from '@/components/adapters/AppImage';
import { AppLink } from '@/components/adapters/AppLink';
import { Button } from '@/components/ui/Button';
import { BrandWordmark } from '@/components/ui/BrandMark';
import { EmptyState, OrderStatusBadge } from '@/components/ui/Feedback';
import { formatMoney } from '@/lib/currency';
import { DURATIONS, EASE_OUT_EDITORIAL, pageEnterVariants } from '@/lib/motion';
import { useDemoStore } from '@/lib/store';
import { usePreferences } from '@/providers/AppProviders';

export function OrderReceiptView({ orderNumber }: { orderNumber: string }) {
  const { locale, pick, t } = usePreferences();
  const { state, hydrated } = useDemoStore();
  const reducedMotion = Boolean(useReducedMotion());

  const order = useMemo(
    () => state.orders.find((o) => o.orderNumber === orderNumber),
    [state.orders, orderNumber]
  );

  if (!hydrated && !order) {
    return (
      <div className="mx-auto max-w-[820px] px-4 sm:px-6 py-16">
        <div className="h-72 bg-surface animate-pulse" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-[820px] px-4 sm:px-6 py-16 flex flex-col gap-6">
        <EmptyState title={t('receiptNotFoundTitle')} body={t('receiptNotFoundBody')} />
        <div>
          <AppLink
            href="/collections"
            className="inline-flex items-center justify-center min-h-11 px-6 py-3 border border-control rounded-[2px] text-sm font-medium text-ink hover:bg-surface"
          >
            {t('backToCollections')}
          </AppLink>
        </div>
      </div>
    );
  }

  const whatsappDigits = state.settings.conciergeWhatsapp.trim();
  const whatsappUrl = whatsappDigits
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        `NUSA MAISON ${order.orderNumber} (${formatMoney(order.total, order.currency)})`
      )}`
    : null;

  return (
    <div className="mx-auto max-w-[860px] px-4 sm:px-6 py-12 lg:py-16">
      <motion.article
        variants={pageEnterVariants(reducedMotion)}
        initial="initial"
        animate="animate"
        className="border border-line bg-elevated p-6 sm:p-10 flex flex-col gap-8"
      >
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
          <div className="flex flex-col gap-2">
            <BrandWordmark />
            <p className="t-eyebrow text-accent pt-2">{t('receiptHeading')}</p>
            <h1 className="t-display text-ink tabular-nums">{order.orderNumber}</h1>
            <p className="text-xs text-ink-muted">
              {new Date(order.createdAt).toLocaleString(locale === 'en' ? 'en-US' : 'id-ID', {
                dateStyle: 'medium',
                timeStyle: 'short',
              })}
            </p>
          </div>
          <div className="flex flex-col items-start sm:items-end gap-3">
            <OrderStatusBadge status={order.status} />
            <div className="no-print flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => window.print()}>
                <Printer size={16} weight="light" aria-hidden="true" />
                <span>{t('receiptPrint')}</span>
              </Button>
            </div>
          </div>
        </header>

        <p className="text-xs text-ink-muted bg-surface px-4 py-3 border border-line">
          {t('checkoutDemoNotice')}
        </p>

        {/* Line Items */}
        <ul className="divide-y divide-line border-t border-b border-line">
          {order.items.map((item, idx) => (
            <motion.li
              key={item.sku}
              initial={reducedMotion ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATIONS.hover, delay: reducedMotion ? 0 : idx * 0.06, ease: EASE_OUT_EDITORIAL }}
              className="py-4 flex items-center gap-4"
            >
              <AppImage
                src={item.thumbnailSrc}
                alt={pick(item.name)}
                width={960}
                height={1280}
                className="w-16 h-auto object-cover bg-surface shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="font-serif text-base text-ink">{pick(item.name)}</p>
                <p className="text-xs text-ink-muted">
                  {pick(item.colorLabel)} · {item.size} · SKU {item.sku} · Qty {item.quantity}
                </p>
              </div>
              <span className="t-price font-medium text-ink shrink-0">
                {formatMoney(
                  {
                    idr: item.unitPrice.idr * item.quantity,
                    usd: item.unitPrice.usd * item.quantity,
                  },
                  order.currency
                )}
              </span>
            </motion.li>
          ))}
        </ul>

        {/* Customer & Totals Split */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm">
          <div className="flex flex-col gap-1.5">
            <h2 className="t-eyebrow text-ink-muted mb-1">
              {locale === 'en' ? 'Delivery Destination' : 'Tujuan Pengiriman'}
            </h2>
            <p className="font-medium text-ink">{order.customer.fullName}</p>
            <p className="text-ink-muted">{order.customer.email}</p>
            <p className="text-ink-muted">{order.customer.phone}</p>
            <p className="text-ink-muted">
              {order.customer.addressLine}, {order.customer.city} {order.customer.postalCode},{' '}
              {order.customer.country}
            </p>
            {order.giftPackaging && (
              <div className="mt-3 p-3 border border-line bg-surface/60 text-xs">
                <p className="font-medium text-ink">{t('giftPackagingOption')}</p>
                {order.giftNote && <p className="text-ink-muted mt-1 italic">“{order.giftNote}”</p>}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2.5 border-t sm:border-t-0 sm:border-l border-line pt-4 sm:pt-0 sm:pl-8">
            <div className="flex justify-between">
              <span className="text-ink-muted">{t('subtotalLabel')}</span>
              <span className="tabular-nums">{formatMoney(order.subtotal, order.currency)}</span>
            </div>
            {order.discount.idr > 0 && (
              <div className="flex justify-between text-ok">
                <span>
                  {t('discountLabel')} {order.promoCode ? `(${order.promoCode})` : ''}
                </span>
                <span className="tabular-nums">-{formatMoney(order.discount, order.currency)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-ink-muted">{t('shippingLabel')}</span>
              <span className="tabular-nums">
                {order.shippingCost.idr === 0
                  ? t('shippingFree')
                  : formatMoney(order.shippingCost, order.currency)}
              </span>
            </div>
            <div className="flex justify-between font-medium text-base border-t border-line pt-3 mt-1">
              <span>{t('totalLabel')}</span>
              <span className="tabular-nums">{formatMoney(order.total, order.currency)}</span>
            </div>
          </div>
        </div>

        <footer className="no-print flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <AppLink
            href="/collections"
            className="inline-flex items-center justify-center min-h-11 px-5 py-3 border border-control rounded-[2px] text-sm font-medium text-ink hover:bg-surface"
          >
            {t('backToCollections')}
          </AppLink>
          {whatsappUrl && (
            <AppLink
              href={whatsappUrl}
              className="inline-flex items-center justify-center min-h-11 px-5 py-3 bg-ink text-canvas rounded-[2px] text-sm font-medium"
            >
              WhatsApp Atelier Concierge
            </AppLink>
          )}
        </footer>
      </motion.article>
    </div>
  );
}
