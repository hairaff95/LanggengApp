'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ArrowLeftRight, Users, Package, MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

const tabs = [
  { label: 'Beranda',    href: '/dasbor',      icon: Home },
  { label: 'Transaksi',  href: '/transaksi',    icon: ArrowLeftRight },
  { label: 'Pihak',      href: '/pihak',        icon: Users },
  { label: 'Inventaris', href: '/inventaris',   icon: Package },
  { label: 'Lainnya',    href: '/lainnya',      icon: MoreHorizontal },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-slate-200 shadow-lg"
      style={{ paddingBottom: 'var(--safe-bottom)' }}
    >
      <div className="flex items-stretch justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          // Mark active for the tab's own route and its sub-routes,
          // but only when not on another tab's sub-route.
          const isActive =
            tab.href === '/dasbor'
              ? pathname === '/dasbor' || pathname === '/'
              : pathname === tab.href || pathname.startsWith(tab.href + '/');

          return (
            <Link
              key={tab.label}
              href={tab.href}
              aria-label={tab.label}
              className={cn(
                'flex flex-col items-center justify-center gap-0.5 flex-1 py-2 relative transition-colors',
                isActive ? 'text-emerald-600' : 'text-slate-400'
              )}
            >
              {/* Active indicator bar at top */}
              {isActive && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-b-full bg-emerald-500" />
              )}
              <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span className={cn('text-[10px] font-medium', isActive ? 'text-emerald-600' : 'text-slate-400')}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
