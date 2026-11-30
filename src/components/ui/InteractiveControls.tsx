'use client';

import { CaretDown } from '@phosphor-icons/react';
import { clsx } from 'clsx';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useId, useState, type ReactNode } from 'react';
import { DURATIONS, EASE_OUT_EDITORIAL, SPRING_PILL } from '@/lib/motion';

export interface AccordionItemData {
  id: string;
  title: string;
  content: ReactNode;
}

export function Accordion({
  items,
  defaultOpenId,
}: {
  items: AccordionItemData[];
  defaultOpenId?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);
  const reducedMotion = Boolean(useReducedMotion());
  const baseId = useId();

  return (
    <div className="border-t border-line">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div key={item.id} className="border-b border-line">
            <button
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full flex items-center justify-between gap-4 py-4 min-h-11 text-left text-sm font-medium text-ink hover:text-accent transition-colors duration-150"
            >
              <span>{item.title}</span>
              <CaretDown
                size={16}
                weight="light"
                aria-hidden="true"
                className={clsx(
                  'shrink-0 transition-transform duration-200',
                  isOpen && 'rotate-180'
                )}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={reducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: DURATIONS.accordion, ease: EASE_OUT_EDITORIAL }}
                  className="overflow-hidden"
                >
                  <div className="pb-5 text-sm text-ink-muted leading-relaxed">{item.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

export function SegmentedControl<T extends string>({
  ariaLabel,
  value,
  options,
  onChange,
  compact = false,
}: {
  ariaLabel: string;
  value: T;
  options: SegmentedOption<T>[];
  onChange: (next: T) => void;
  compact?: boolean;
}) {
  const groupId = useId();
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className="inline-flex items-center border border-control rounded-[2px] p-0.5 bg-canvas"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
            className={clsx(
              'relative rounded-[2px] text-xs font-medium tracking-[0.04em] transition-colors duration-150',
              compact ? 'px-2.5 py-1.5 min-h-9 min-w-10' : 'px-3 py-2 min-h-10 min-w-11',
              active ? 'text-canvas' : 'text-ink-muted hover:text-ink'
            )}
          >
            {active && (
              <motion.span
                layoutId={`${groupId}-pill`}
                transition={reducedMotion ? { duration: 0 } : SPRING_PILL}
                aria-hidden="true"
                className="absolute inset-0 bg-ink rounded-[2px]"
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
