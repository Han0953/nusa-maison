import { clsx } from 'clsx';
import {
  Children,
  isValidElement,
  useId,
  type ChangeEvent,
  type InputHTMLAttributes,
  type OptionHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { CustomSelect, type SelectOptionItem } from '@/components/ui/CustomSelect';

interface BaseFieldProps {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  inputClassName?: string;
}

export function TextField({
  label,
  hint,
  error,
  className,
  inputClassName,
  id,
  ...rest
}: BaseFieldProps & InputHTMLAttributes<HTMLInputElement>) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined;

  return (
    <div className={clsx('flex flex-col gap-1.5', className)}>
      <label htmlFor={inputId} className="t-eyebrow text-ink-muted">
        {label}
      </label>
      <div className="relative group">
        <input
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={clsx(
            'w-full min-h-11 px-3.5 py-2.5 bg-canvas text-ink text-sm border rounded-[2px] placeholder:text-ink-muted/70 transition-[border-color,background-color] duration-150',
            error ? 'border-danger' : 'border-control hover:border-ink/70 focus:border-ink',
            inputClassName
          )}
          {...rest}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 bottom-0 h-[1.5px] bg-accent origin-left scale-x-0 group-focus-within:scale-x-100 transition-transform duration-200 ease-out"
        />
      </div>
      {hint && !error && (
        <p id={hintId} className="text-xs text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-xs text-danger font-medium">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextAreaField({
  label,
  hint,
  error,
  className,
  id,
  ...rest
}: BaseFieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined;

  return (
    <div className={clsx('flex flex-col gap-1.5', className)}>
      <label htmlFor={inputId} className="t-eyebrow text-ink-muted">
        {label}
      </label>
      <div className="relative group">
        <textarea
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={clsx(
            'w-full min-h-24 px-3.5 py-2.5 bg-canvas text-ink text-sm border rounded-[2px] placeholder:text-ink-muted/70 transition-[border-color,background-color] duration-150 nm-scroll',
            error ? 'border-danger' : 'border-control hover:border-ink/70 focus:border-ink'
          )}
          {...rest}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 bottom-1.5 h-[1.5px] bg-accent origin-left scale-x-0 group-focus-within:scale-x-100 transition-transform duration-200 ease-out"
        />
      </div>
      {hint && !error && (
        <p id={hintId} className="text-xs text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-xs text-danger font-medium">
          {error}
        </p>
      )}
    </div>
  );
}

function extractOptionText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractOptionText).join('');
  return '';
}

export function SelectField({
  label,
  hint,
  error,
  className,
  id,
  name,
  value,
  disabled,
  onChange,
  onValueChange,
  children,
}: BaseFieldProps &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> & {
    children: ReactNode;
    onValueChange?: (value: string) => void;
  }) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const labelId = `${inputId}-label`;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined;

  const options: SelectOptionItem[] = Children.toArray(children)
    .filter((child): child is React.ReactElement<OptionHTMLAttributes<HTMLOptionElement>> =>
      isValidElement(child)
    )
    .map((child) => {
      const labelStr = extractOptionText(child.props.children);
      const valStr = child.props.value !== undefined ? String(child.props.value) : labelStr;
      return {
        value: valStr,
        label: labelStr,
        disabled: Boolean(child.props.disabled),
      };
    });

  const currentVal = value !== undefined ? String(value) : options[0]?.value ?? '';

  return (
    <div className={clsx('flex flex-col gap-1.5', className)}>
      <label id={labelId} htmlFor={inputId} className="t-eyebrow text-ink-muted">
        {label}
      </label>
      <CustomSelect
        id={inputId}
        name={name}
        value={currentVal}
        options={options}
        disabled={disabled}
        invalid={Boolean(error)}
        labelledBy={labelId}
        describedBy={describedBy}
        onChange={(nextVal) => {
          onValueChange?.(nextVal);
          if (onChange) {
            const syntheticEvent = {
              target: { value: nextVal, name: name ?? '' },
              currentTarget: { value: nextVal, name: name ?? '' },
            } as unknown as ChangeEvent<HTMLSelectElement>;
            onChange(syntheticEvent);
          }
        }}
      />
      {hint && !error && (
        <p id={hintId} className="text-xs text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-xs text-danger font-medium">
          {error}
        </p>
      )}
    </div>
  );
}
