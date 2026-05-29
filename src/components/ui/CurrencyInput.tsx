'use client';
import { forwardRef, useState } from 'react';
import { cn, formatAngka, parseRupiah } from '@/lib/utils';

interface CurrencyInputProps {
  value: number;
  onChange: (value: number) => void;
  label?: string;
  error?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export const CurrencyInput = forwardRef<HTMLInputElement, CurrencyInputProps>(
  ({ value, onChange, label, error, placeholder = '0', disabled, className }, ref) => {
    const [focused, setFocused] = useState(false);
    const displayValue = focused ? (value === 0 ? '' : String(value)) : (value === 0 ? '' : formatAngka(value));

    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label className="text-xs font-medium text-slate-600">{label}</label>
        )}
        <div
          className={cn(
            'flex items-center rounded-lg border bg-white transition-all duration-150',
            'focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500',
            error
              ? 'border-red-400 focus-within:border-red-400 focus-within:ring-red-400'
              : 'border-slate-200',
            disabled && 'bg-slate-50 opacity-60',
            className
          )}
        >
          <span className="px-3 py-2 text-sm text-slate-500 border-r border-slate-200 whitespace-nowrap font-medium">
            Rp
          </span>
          <input
            ref={ref}
            type="text"
            inputMode="numeric"
            disabled={disabled}
            value={displayValue}
            placeholder={placeholder}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onChange={(e) => {
              const raw = parseRupiah(e.target.value);
              onChange(raw);
            }}
            className="flex-1 px-3 py-2 text-sm text-slate-800 bg-transparent outline-none placeholder:text-slate-400"
          />
        </div>
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
    );
  }
);

CurrencyInput.displayName = 'CurrencyInput';
