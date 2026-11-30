'use client';

import { CaretDown, Check } from '@phosphor-icons/react';
import { clsx } from 'clsx';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { selectMenuVariants } from '@/lib/motion';

export interface SelectOptionItem {
  value: string;
  label: string;
  meta?: string;
  swatchHex?: string;
  disabled?: boolean;
}

interface MenuLayoutState {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
  openUpward: boolean;
  portalEl: HTMLElement | null;
}

export interface CustomSelectProps {
  id?: string;
  name?: string;
  value: string;
  options: SelectOptionItem[];
  onChange: (value: string) => void;
  ariaLabel?: string;
  labelledBy?: string;
  describedBy?: string;
  placeholder?: string;
  invalid?: boolean;
  disabled?: boolean;
  size?: 'sm' | 'md';
  align?: 'left' | 'right';
  className?: string;
}

export function CustomSelect({
  id,
  name,
  value,
  options,
  onChange,
  ariaLabel,
  labelledBy,
  describedBy,
  placeholder,
  invalid = false,
  disabled = false,
  size = 'md',
  align = 'left',
  className,
}: CustomSelectProps) {
  const autoId = useId();
  const triggerId = id ?? autoId;
  const listboxId = `${triggerId}-listbox`;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const typeaheadRef = useRef<{ buffer: string; time: number }>({ buffer: '', time: 0 });
  const reducedMotion = Boolean(useReducedMotion());

  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [layout, setLayout] = useState<MenuLayoutState>({
    top: 0,
    left: 0,
    width: 200,
    maxHeight: 240,
    openUpward: false,
    portalEl: null,
  });

  const selectedOption = options.find((opt) => opt.value === value);

  const measureLayout = useCallback((): MenuLayoutState | null => {
    const trigger = triggerRef.current;
    if (!trigger) return null;
    const rect = trigger.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom - 12;
    const spaceAbove = rect.top - 12;
    const openUpward = spaceBelow < 210 && spaceAbove > spaceBelow;
    const availableSpace = openUpward ? spaceAbove : spaceBelow;
    const maxHeight = Math.max(140, Math.min(260, availableSpace));
    const width = Math.min(Math.max(rect.width, 176), window.innerWidth - 16);
    const desiredLeft = align === 'right' ? rect.right - width : rect.left;
    const left = Math.min(Math.max(8, desiredLeft), window.innerWidth - width - 8);
    const top = openUpward ? Math.max(8, rect.top - 4) : rect.bottom + 4;
    const portalEl = (trigger.closest('dialog') as HTMLElement | null) ?? document.body;

    return {
      top,
      left,
      width,
      maxHeight,
      openUpward,
      portalEl,
    };
  }, [align]);

  const openDropdown = useCallback(() => {
    if (disabled || options.length === 0) return;
    const nextLayout = measureLayout();
    if (nextLayout) setLayout(nextLayout);
    const currentIdx = options.findIndex((o) => o.value === value && !o.disabled);
    const fallbackIdx = options.findIndex((o) => !o.disabled);
    setHighlightedIndex(currentIdx >= 0 ? currentIdx : Math.max(0, fallbackIdx));
    setOpen(true);
  }, [disabled, measureLayout, options, value]);

  const closeDropdown = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) {
      window.requestAnimationFrame(() => triggerRef.current?.focus());
    }
  }, []);

  const commitOption = useCallback(
    (opt: SelectOptionItem) => {
      if (opt.disabled) return;
      onChange(opt.value);
      closeDropdown(true);
    },
    [closeDropdown, onChange]
  );

  // Dismiss on outside click / Escape and reposition on scroll/resize
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) {
        return;
      }
      setOpen(false);
    };

    const handleReposition = () => {
      const updated = measureLayout();
      if (updated) setLayout(updated);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
    };
  }, [open, measureLayout]);

  const moveHighlight = (delta: 1 | -1) => {
    if (options.length === 0) return;
    let next = highlightedIndex;
    for (let step = 0; step < options.length; step += 1) {
      next = (next + delta + options.length) % options.length;
      if (!options[next]?.disabled) {
        setHighlightedIndex(next);
        const optEl = menuRef.current?.querySelector<HTMLElement>(`[data-idx="${next}"]`);
        optEl?.scrollIntoView({ block: 'nearest' });
        return;
      }
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;

    if (!open) {
      if (
        event.key === 'Enter' ||
        event.key === ' ' ||
        event.key === 'ArrowDown' ||
        event.key === 'ArrowUp'
      ) {
        event.preventDefault();
        openDropdown();
      }
      return;
    }

    switch (event.key) {
      case 'Escape':
        event.preventDefault();
        event.stopPropagation();
        closeDropdown(true);
        break;
      case 'Tab':
        setOpen(false);
        break;
      case 'ArrowDown':
        event.preventDefault();
        moveHighlight(1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        moveHighlight(-1);
        break;
      case 'Home': {
        event.preventDefault();
        const first = options.findIndex((o) => !o.disabled);
        if (first >= 0) setHighlightedIndex(first);
        break;
      }
      case 'End': {
        event.preventDefault();
        for (let i = options.length - 1; i >= 0; i -= 1) {
          if (!options[i]?.disabled) {
            setHighlightedIndex(i);
            break;
          }
        }
        break;
      }
      case 'Enter':
      case ' ': {
        event.preventDefault();
        const chosen = options[highlightedIndex];
        if (chosen && !chosen.disabled) {
          commitOption(chosen);
        }
        break;
      }
      default: {
        if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
          const now = Date.now();
          const prev = typeaheadRef.current;
          const nextBuf = now - prev.time < 500 ? prev.buffer + event.key.toLowerCase() : event.key.toLowerCase();
          typeaheadRef.current = { buffer: nextBuf, time: now };
          const found = options.findIndex(
            (o) => !o.disabled && o.label.toLowerCase().startsWith(nextBuf)
          );
          if (found >= 0) {
            setHighlightedIndex(found);
          }
        }
        break;
      }
    }
  };

  const variants = selectMenuVariants(layout.openUpward, reducedMotion);

  const menuPortal =
    layout.portalEl &&
    createPortal(
      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            data-nm-select-portal="true"
            data-lenis-prevent
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{
              position: 'fixed',
              top: layout.openUpward ? undefined : layout.top,
              bottom: layout.openUpward ? window.innerHeight - layout.top : undefined,
              left: layout.left,
              width: layout.width,
              maxHeight: layout.maxHeight,
              transformOrigin: layout.openUpward ? 'bottom center' : 'top center',
              boxShadow: 'var(--shadow-float)',
            }}
            className="z-[90] nm-scroll overflow-y-auto bg-elevated text-ink border border-control rounded-[2px] py-1"
            role="listbox"
            id={listboxId}
            aria-activedescendant={`${triggerId}-opt-${highlightedIndex}`}
          >
            {options.map((opt, idx) => {
              const selected = opt.value === value;
              const active = idx === highlightedIndex;
              return (
                <button
                  key={`${opt.value}-${idx}`}
                  id={`${triggerId}-opt-${idx}`}
                  data-idx={idx}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  disabled={opt.disabled}
                  onMouseEnter={() => {
                    if (!opt.disabled) setHighlightedIndex(idx);
                  }}
                  onClick={() => commitOption(opt)}
                  className={clsx(
                    'relative w-full text-left flex items-center justify-between gap-2.5 px-3.5 py-2.5 min-h-10 text-xs transition-colors duration-100',
                    opt.disabled && 'opacity-45 cursor-not-allowed',
                    selected
                      ? 'bg-surface font-medium text-ink'
                      : active
                        ? 'bg-surface/65 text-ink'
                        : 'text-ink-muted hover:text-ink'
                  )}
                >
                  {selected && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-accent"
                    />
                  )}
                  <span className="flex items-center gap-2.5 min-w-0">
                    {opt.swatchHex && (
                      <span
                        aria-hidden="true"
                        className="w-3 h-3 rounded-full border border-control shrink-0"
                        style={{ backgroundColor: opt.swatchHex }}
                      />
                    )}
                    <span className="truncate">{opt.label}</span>
                  </span>
                  <span className="flex items-center gap-2 shrink-0">
                    {opt.meta && <span className="text-[11px] text-ink-muted">{opt.meta}</span>}
                    {selected && <Check size={14} weight="regular" className="text-accent" aria-hidden="true" />}
                  </span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>,
      layout.portalEl
    );

  return (
    <div className={clsx('relative', className)}>
      {name && <input type="hidden" name={name} value={value} />}
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        role="combobox"
        disabled={disabled}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-label={ariaLabel}
        aria-labelledby={labelledBy}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? closeDropdown(false) : openDropdown())}
        onKeyDown={handleKeyDown}
        className={clsx(
          'w-full flex items-center justify-between gap-2.5 bg-canvas text-ink border rounded-[2px] text-left transition-[border-color,background-color] duration-150',
          size === 'sm' ? 'min-h-9 px-2.5 py-1.5 text-xs' : 'min-h-11 px-3.5 py-2.5 text-sm',
          invalid
            ? 'border-danger'
            : open
              ? 'border-ink bg-elevated'
              : 'border-control hover:border-ink'
        )}
      >
        <span className="flex items-center gap-2 min-w-0 truncate">
          {selectedOption?.swatchHex && (
            <span
              aria-hidden="true"
              className="w-3 h-3 rounded-full border border-control shrink-0"
              style={{ backgroundColor: selectedOption.swatchHex }}
            />
          )}
          <span className={clsx('truncate', !selectedOption && 'text-ink-muted')}>
            {selectedOption ? selectedOption.label : placeholder ?? '-'}
          </span>
        </span>
        <CaretDown
          size={size === 'sm' ? 13 : 15}
          weight="light"
          aria-hidden="true"
          className={clsx(
            'shrink-0 text-ink-muted transition-transform duration-200',
            open && 'rotate-180 text-ink'
          )}
        />
      </button>
      {menuPortal}
    </div>
  );
}
