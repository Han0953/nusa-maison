import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'quiet' | 'link';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
  loading?: boolean;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-ink text-canvas border border-ink hover:bg-accent hover:border-accent hover:text-accent-ink px-6 py-3 min-h-11 rounded-[2px]',
  secondary:
    'bg-transparent text-ink border border-control hover:border-ink hover:bg-surface px-5 py-3 min-h-11 rounded-[2px]',
  quiet:
    'bg-transparent text-ink-muted hover:text-ink hover:bg-surface px-3.5 py-2.5 min-h-11 rounded-[2px]',
  link:
    'bg-transparent text-ink border-b border-accent pb-1 pt-2 px-0 min-h-11 rounded-none hover:text-accent',
};

export function Button({
  variant = 'primary',
  fullWidth = false,
  loading = false,
  disabled,
  className,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  const isDisabled = Boolean(disabled || loading);

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={clsx(
        'inline-flex items-center justify-center gap-2 text-sm font-medium tracking-[0.02em] transition-[background-color,color,border-color,transform] duration-150 ease-out active:scale-[0.985] disabled:opacity-45 disabled:active:scale-100',
        VARIANT_CLASSES[variant],
        fullWidth && 'w-full',
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  ariaLabel: string;
  children: ReactNode;
}

export function IconButton({
  ariaLabel,
  className,
  type = 'button',
  children,
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={ariaLabel}
      className={clsx(
        'inline-flex items-center justify-center min-w-11 min-h-11 rounded-[2px] text-ink transition-[background-color,color,transform] duration-150 ease-out hover:bg-surface active:scale-[0.985] disabled:opacity-45',
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
