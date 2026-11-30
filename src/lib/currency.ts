import type { Currency, MoneyAmount } from '@/lib/types';

const idrFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export function formatMoney(amount: MoneyAmount, currency: Currency): string {
  if (currency === 'USD') {
    return usdFormatter.format(Math.round(amount.usd));
  }
  return idrFormatter.format(Math.round(amount.idr));
}

export function formatIdr(value: number): string {
  return idrFormatter.format(Math.round(value));
}

export function formatUsd(value: number): string {
  return usdFormatter.format(Math.round(value));
}

export function zeroMoney(): MoneyAmount {
  return { idr: 0, usd: 0 };
}

export function addMoney(a: MoneyAmount, b: MoneyAmount): MoneyAmount {
  return {
    idr: Math.round(a.idr + b.idr),
    usd: Math.round(a.usd + b.usd),
  };
}

export function subtractMoney(a: MoneyAmount, b: MoneyAmount): MoneyAmount {
  return {
    idr: Math.max(0, Math.round(a.idr - b.idr)),
    usd: Math.max(0, Math.round(a.usd - b.usd)),
  };
}

export function multiplyMoney(a: MoneyAmount, factor: number): MoneyAmount {
  return {
    idr: Math.round(a.idr * factor),
    usd: Math.round(a.usd * factor),
  };
}

export function percentOfMoney(a: MoneyAmount, pct: number): MoneyAmount {
  return {
    idr: Math.round((a.idr * pct) / 100),
    usd: Math.round((a.usd * pct) / 100),
  };
}

export function idrToMoney(idr: number, idrPerUsd: number): MoneyAmount {
  const safeRate = idrPerUsd > 0 ? idrPerUsd : 15600;
  return {
    idr: Math.round(idr),
    usd: Math.max(1, Math.round(idr / safeRate)),
  };
}

export function convertIdrToUsd(idr: number, idrPerUsd: number): number {
  const safeRate = idrPerUsd > 0 ? idrPerUsd : 15600;
  return Math.max(1, Math.round(idr / safeRate));
}
