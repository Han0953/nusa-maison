'use client';

import { X } from '@phosphor-icons/react';
import { clsx } from 'clsx';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useId, useRef, type ReactNode } from 'react';
import { IconButton } from '@/components/ui/Button';
import { BACKDROP_VARIANTS, drawerPanelVariants, modalPanelVariants } from '@/lib/motion';

function isOutsideRect(clientX: number, clientY: number, rect: DOMRect): boolean {
  return (
    clientX < rect.left ||
    clientX > rect.right ||
    clientY < rect.top ||
    clientY > rect.bottom
  );
}

export interface SlideDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  side?: 'left' | 'right' | 'bottom';
  widthClassName?: string;
  closeLabel: string;
  headerExtra?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}

export function SlideDrawer({
  open,
  onClose,
  title,
  side = 'right',
  widthClassName = 'w-full sm:max-w-[440px]',
  closeLabel,
  headerExtra,
  footer,
  children,
}: SlideDrawerProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pressedOutsideRef = useRef(false);
  const reducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (event: Event) => {
      event.preventDefault();
      onClose();
    };

    dialog.addEventListener('cancel', handleCancel);
    return () => dialog.removeEventListener('cancel', handleCancel);
  }, [onClose]);

  const handleExitComplete = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  };

  const containerAlign =
    side === 'left'
      ? 'justify-start items-stretch'
      : side === 'right'
        ? 'justify-end items-stretch'
        : 'items-end justify-center';

  const panelSize =
    side === 'bottom' ? 'w-full max-h-[88svh] border-t' : clsx(widthClassName, 'h-full border-x');

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="atelier-dialog"
      onPointerDown={(e) => {
        if ((e.target as HTMLElement | null)?.closest('[data-nm-select-portal]')) {
          pressedOutsideRef.current = false;
          return;
        }
        const panel = panelRef.current;
        if (!panel) return;
        pressedOutsideRef.current = isOutsideRect(
          e.clientX,
          e.clientY,
          panel.getBoundingClientRect()
        );
      }}
      onPointerUp={(e) => {
        if ((e.target as HTMLElement | null)?.closest('[data-nm-select-portal]')) {
          pressedOutsideRef.current = false;
          return;
        }
        const panel = panelRef.current;
        if (!panel) return;
        if (
          pressedOutsideRef.current &&
          isOutsideRect(e.clientX, e.clientY, panel.getBoundingClientRect())
        ) {
          onClose();
        }
        pressedOutsideRef.current = false;
      }}
    >
      <AnimatePresence onExitComplete={handleExitComplete}>
        {open && (
          <div className={clsx('fixed inset-0 flex', containerAlign)}>
            <motion.div
              key="drawer-backdrop"
              variants={BACKDROP_VARIANTS}
              initial="initial"
              animate="animate"
              exit="exit"
              aria-hidden="true"
              className="fixed inset-0 bg-[#0E0D0C]/45"
            />

            <motion.div
              key="drawer-panel"
              ref={panelRef}
              variants={drawerPanelVariants(side, reducedMotion)}
              initial="initial"
              animate="animate"
              exit="exit"
              style={{ boxShadow: 'var(--shadow-float)', willChange: 'transform' }}
              className={clsx(
                'relative z-10 flex flex-col bg-elevated text-ink border-line overflow-hidden',
                panelSize
              )}
            >
              <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-line shrink-0">
                <div className="min-w-0">
                  <h2 id={titleId} className="font-serif text-xl tracking-[-0.01em] text-ink truncate">
                    {title}
                  </h2>
                  {headerExtra}
                </div>
                <IconButton ariaLabel={closeLabel} onClick={onClose}>
                  <X size={20} weight="light" aria-hidden="true" />
                </IconButton>
              </div>

              <div data-lenis-prevent className="flex-1 overflow-y-auto nm-scroll nm-scroll-shadow px-5 py-5">{children}</div>

              {footer && (
                <div className="px-5 py-4 border-t border-line bg-elevated shrink-0">
                  {footer}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </dialog>
  );
}

export interface ModalDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  maxWidthClassName?: string;
  children: ReactNode;
}

export function ModalDialog({
  open,
  onClose,
  title,
  closeLabel,
  maxWidthClassName = 'max-w-2xl',
  children,
}: ModalDialogProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pressedOutsideRef = useRef(false);
  const reducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleCancel = (event: Event) => {
      event.preventDefault();
      onClose();
    };
    dialog.addEventListener('cancel', handleCancel);
    return () => dialog.removeEventListener('cancel', handleCancel);
  }, [onClose]);

  const handleExitComplete = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="atelier-dialog"
      onPointerDown={(e) => {
        if ((e.target as HTMLElement | null)?.closest('[data-nm-select-portal]')) {
          pressedOutsideRef.current = false;
          return;
        }
        const panel = panelRef.current;
        if (!panel) return;
        pressedOutsideRef.current = isOutsideRect(
          e.clientX,
          e.clientY,
          panel.getBoundingClientRect()
        );
      }}
      onPointerUp={(e) => {
        if ((e.target as HTMLElement | null)?.closest('[data-nm-select-portal]')) {
          pressedOutsideRef.current = false;
          return;
        }
        const panel = panelRef.current;
        if (!panel) return;
        if (
          pressedOutsideRef.current &&
          isOutsideRect(e.clientX, e.clientY, panel.getBoundingClientRect())
        ) {
          onClose();
        }
        pressedOutsideRef.current = false;
      }}
    >
      <AnimatePresence onExitComplete={handleExitComplete}>
        {open && (
          <div className="fixed inset-0 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              key="modal-backdrop"
              variants={BACKDROP_VARIANTS}
              initial="initial"
              animate="animate"
              exit="exit"
              aria-hidden="true"
              className="fixed inset-0 bg-[#0E0D0C]/50"
            />

            <motion.div
              key="modal-panel"
              ref={panelRef}
              variants={modalPanelVariants(reducedMotion)}
              initial="initial"
              animate="animate"
              exit="exit"
              style={{ boxShadow: 'var(--shadow-float)' }}
              className={clsx(
                'relative z-10 w-full bg-elevated text-ink border border-line max-h-[90svh] flex flex-col overflow-hidden',
                maxWidthClassName
              )}
            >
              <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-line shrink-0">
                <h2 id={titleId} className="font-serif text-xl sm:text-2xl tracking-[-0.01em] text-ink">
                  {title}
                </h2>
                <IconButton ariaLabel={closeLabel} onClick={onClose}>
                  <X size={20} weight="light" aria-hidden="true" />
                </IconButton>
              </div>
              <div data-lenis-prevent className="overflow-y-auto nm-scroll nm-scroll-shadow p-5 sm:p-6">{children}</div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
