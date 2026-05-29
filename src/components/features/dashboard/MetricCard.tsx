'use client';
import { cn, formatRupiah } from '@/lib/utils';

interface MetricCardProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  color: 'emerald' | 'red' | 'blue' | 'orange' | 'violet';
  suffix?: string;
  isPrivate?: boolean;
}

const colorMap = {
  emerald: {
    strip: 'bg-emerald-500',
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-500',
  },
  red: {
    strip: 'bg-red-500',
    iconBg: 'bg-red-50',
    iconColor: 'text-red-500',
  },
  blue: {
    strip: 'bg-blue-500',
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-500',
  },
  orange: {
    strip: 'bg-orange-500',
    iconBg: 'bg-orange-50',
    iconColor: 'text-orange-500',
  },
  violet: {
    strip: 'bg-violet-500',
    iconBg: 'bg-violet-50',
    iconColor: 'text-violet-500',
  },
};

export function MetricCard({ label, value, icon, color, suffix, isPrivate }: MetricCardProps) {
  const c = colorMap[color];

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-start gap-3 shadow-sm hover:shadow-md transition-shadow">
      {/* Color Strip */}
      <div className={cn('w-1 h-12 rounded-full flex-shrink-0', c.strip)} />

      {/* Icon */}
      <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0', c.iconBg)}>
        <span className={c.iconColor}>{icon}</span>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-xs text-slate-500 mb-0.5 truncate">{label}{suffix && ` ${suffix}`}</p>
        <p className="text-base font-bold text-slate-800">
          {isPrivate ? '••••••' : formatRupiah(value)}
        </p>
      </div>
    </div>
  );
}
