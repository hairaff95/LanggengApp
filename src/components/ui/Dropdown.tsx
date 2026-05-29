'use client';
import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface DropdownOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

interface DropdownProps {
  value: string;
  onChange: (value: string) => void;
  options: DropdownOption[];
  placeholder?: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
}

export function Dropdown({
  value,
  onChange,
  options,
  placeholder = 'Pilih...',
  label,
  error,
  disabled,
  className,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className={cn('flex flex-col gap-1 relative', className)} ref={ref}>
      {label && (
        <label className="text-xs font-medium text-slate-600">{label}</label>
      )}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen(!open)}
        className={cn(
          'flex items-center justify-between gap-2 px-3 py-2 text-sm rounded-lg border bg-white',
          'transition-all duration-150 focus:outline-none',
          open
            ? 'border-emerald-500 ring-1 ring-emerald-500'
            : error
            ? 'border-red-400'
            : 'border-slate-200 hover:border-slate-300',
          disabled && 'bg-slate-50 opacity-60 cursor-not-allowed'
        )}
      >
        <span className={cn('flex items-center gap-2', !selected && 'text-slate-400')}>
          {selected?.icon}
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          size={16}
          className={cn('text-slate-400 transition-transform duration-150', open && 'rotate-180')}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scaleY: 0.95, y: -4 }}
            animate={{ opacity: 1, scaleY: 1, y: 0 }}
            exit={{ opacity: 0, scaleY: 0.95, y: -4 }}
            transition={{ duration: 0.1 }}
            style={{ transformOrigin: 'top' }}
            className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden"
          >
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={cn(
                  'w-full flex items-center justify-between gap-2 px-3 py-2.5 text-sm hover:bg-slate-50 transition-colors text-left',
                  value === option.value && 'bg-emerald-50 text-emerald-700'
                )}
              >
                <span className="flex items-center gap-2">
                  {option.icon}
                  {option.label}
                </span>
                {value === option.value && (
                  <Check size={14} className="text-emerald-500 flex-shrink-0" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
