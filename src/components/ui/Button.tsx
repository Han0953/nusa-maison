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
    'nm-btn-primary bg-ink text-canvas border border-ink px-6 py-3 min-h-11 rounded-[2px]',
  secondary:
    'nm-btn-secondary bg-transparent text-ink border border-control px-5 py-3 min-h-11 rounded-[2px]',
  quiet:
    'nm-interactive-chip bg-transparent text-ink-muted hover:text-ink hover:bg-surface px-3.5 py-2.5 min-h-11 rounded-[2px]',
  link:
    'nm-link-sweep bg-transparent text-ink border-b border-accent/60 pb-1 pt-2 px-0 min-h-11 rounded-none hover:text-accent',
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
        'group inline-flex items-center justify-center gap-2 text-sm font-medium tracking-[0.025em] transition-[color,border-color,transform] duration-300 ease-out active:scale-[0.97] disabled:opacity-45 disabled:active:scale-100',
        VARIANT_CLASSES[variant],
        fullWidth && 'w-full',
        className
      )}
      {...rest}
    >
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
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
        'nm-interactive-chip inline-flex items-center justify-center min-w-11 min-h-11 rounded-[2px] text-ink hover:bg-surface active:scale-[0.94] disabled:opacity-45',
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
