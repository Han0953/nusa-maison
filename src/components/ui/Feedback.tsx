'use client';

import {
  CheckCircle,
  Clock,
  Package,
  Prohibit,
  Truck,
  WarningCircle,
} from '@phosphor-icons/react';
import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { formatMoney } from '@/lib/currency';
import type { MoneyAmount, OrderStatus } from '@/lib/types';
import { usePreferences } from '@/providers/AppProviders';

export function PriceTag({
  amount,
  className,
}: {
  amount: MoneyAmount;
  className?: string;
}) {
  const { currency } = usePreferences();
  return <span className={clsx('t-price', className)}>{formatMoney(amount, currency)}</span>;
}

export function StatusBadge({
  tone,
  label,
  icon,
}: {
  tone: 'neutral' | 'accent' | 'success' | 'error';
  label: string;
  icon?: ReactNode;
}) {
  const toneClasses: Record<'neutral' | 'accent' | 'success' | 'error', string> = {
    neutral: 'border-line bg-surface text-ink-muted',
    accent: 'border-accent/50 bg-surface text-accent',
    success: 'border-ok/40 bg-surface text-ok',
    error: 'border-danger/40 bg-surface text-danger',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 px-2.5 py-1 border rounded-[2px] text-xs font-medium',
        toneClasses[tone]
      )}
    >
      {icon}
      <span>{label}</span>
    </span>
  );
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const { locale } = usePreferences();
  const labels: Record<OrderStatus, { id: string; en: string; tone: 'neutral' | 'accent' | 'success' | 'error'; icon: ReactNode }> = {
    pending: {
      id: 'Menunggu',
      en: 'Pending',
      tone: 'accent',
      icon: <Clock size={14} weight="light" aria-hidden="true" />,
    },
    confirmed: {
      id: 'Dikonfirmasi',
      en: 'Confirmed',
      tone: 'success',
      icon: <CheckCircle size={14} weight="light" aria-hidden="true" />,
    },
    packed: {
      id: 'Dikemas',
      en: 'Packed',
      tone: 'neutral',
      icon: <Package size={14} weight="light" aria-hidden="true" />,
    },
    shipped: {
      id: 'Dikirim',
      en: 'Shipped',
      tone: 'success',
      icon: <Truck size={14} weight="light" aria-hidden="true" />,
    },
    cancelled: {
      id: 'Dibatalkan',
      en: 'Cancelled',
      tone: 'error',
      icon: <Prohibit size={14} weight="light" aria-hidden="true" />,
    },
  };

  const entry = labels[status];
  return <StatusBadge tone={entry.tone} label={locale === 'en' ? entry.en : entry.id} icon={entry.icon} />;
}

export function EmptyState({
  title,
  body,
  actionLabel,
  onAction,
}: {
  title?: string;
  body: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="border border-line bg-surface/50 px-6 py-10 flex flex-col items-start gap-4">
      {title && <h3 className="t-title text-ink">{title}</h3>}
      <p className="t-body text-sm text-ink-muted">{body}</p>
      {actionLabel && onAction && (
        <Button variant="secondary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export function ErrorBanner({
  message,
  actionLabel,
  onAction,
}: {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div
      role="alert"
      className="border border-danger bg-surface px-4 py-3.5 flex flex-wrap items-center justify-between gap-3 rounded-[2px]"
    >
      <div className="flex items-center gap-2.5 text-sm text-danger">
        <WarningCircle size={18} weight="light" aria-hidden="true" className="shrink-0" />
        <span>{message}</span>
      </div>
      {actionLabel && onAction && (
        <Button variant="secondary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export function SkeletonCardGrid({ count = 6 }: { count?: number }) {
  const desktopSpan = (index: number): string => {
    const pos = index % 6;
    if (pos === 0) return 'lg:col-span-6';
    if (pos === 1 || pos === 2) return 'lg:col-span-3';
    return 'lg:col-span-4';
  };

  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="grid grid-cols-2 lg:grid-cols-12 gap-x-4 sm:gap-x-6 gap-y-10"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className={clsx('flex flex-col gap-3 animate-pulse', desktopSpan(idx))}>
          <div className="w-full aspect-[3/4] bg-surface border border-line/60" />
          <div className="flex items-center justify-between gap-2">
            <div className="h-3 w-20 bg-surface rounded-[2px]" />
            <div className="flex gap-1.5">
              <div className="h-3 w-3 rounded-full bg-surface" />
              <div className="h-3 w-3 rounded-full bg-surface" />
            </div>
          </div>
          <div className="h-4 w-3/4 bg-surface rounded-[2px]" />
          <div className="h-3 w-1/3 bg-surface rounded-[2px]" />
        </div>
      ))}
    </div>
  );
}
