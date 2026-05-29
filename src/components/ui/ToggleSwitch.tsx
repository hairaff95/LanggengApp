'use client';
import { cn } from '@/lib/utils';

interface ToggleSwitchProps {
  value: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
  label?: string;
  size?: 'sm' | 'md';
}

export function ToggleSwitch({ value, onChange, disabled, label, size = 'md' }: ToggleSwitchProps) {
  const isSmall = size === 'sm';

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        role="switch"
        aria-checked={value}
        onClick={() => !disabled && onChange(!value)}
        className={cn(
          'relative inline-flex rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1',
          isSmall ? 'h-5 w-8' : 'h-6 w-10',
          value ? 'bg-emerald-500' : 'bg-slate-300',
          disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
        )}
      >
        <span
          className={cn(
            'absolute bg-white rounded-full shadow transition-transform duration-200',
            isSmall ? 'top-0.5 left-0.5 h-4 w-4' : 'top-0.5 left-0.5 h-5 w-5',
            value
              ? isSmall ? 'translate-x-3' : 'translate-x-4'
              : 'translate-x-0'
          )}
        />
      </button>
      {label && (
        <span className={cn('text-sm text-slate-700', disabled && 'text-slate-400')}>
          {label}
        </span>
      )}
    </div>
  );
}
