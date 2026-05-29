'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft, Settings, User, Building, CreditCard, Wrench, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const settingsMenu = [
  { href: '/pengaturan/umum', label: 'Umum', icon: <Settings size={16} /> },
  { href: '/pengaturan/akun', label: 'Akun Saya', icon: <User size={16} /> },
  { href: '/pengaturan/profil-bisnis', label: 'Profil Bisnis', icon: <Building size={16} /> },
  { href: '/pengaturan/langganan', label: 'Langganan', icon: <CreditCard size={16} /> },
  {
    label: 'Fitur', icon: <Wrench size={16} />, children: [
      { href: '/pengaturan/fitur/pihak', label: 'Pihak' },
      { href: '/pengaturan/fitur/inventaris', label: 'Inventaris' },
      { href: '/pengaturan/fitur/transaksi', label: 'Transaksi' },
      { href: '/pengaturan/fitur/cetak-faktur', label: 'Cetak Faktur' },
    ],
  },
];

export default function PengaturanLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="max-w-screen-lg">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Settings Sidebar */}
        <div className="lg:w-60 flex-shrink-0">
          {/* Mobile select */}
          <div className="lg:hidden mb-4">
            <select
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:border-emerald-500"
              value={pathname}
              onChange={(e) => window.location.href = e.target.value}
            >
              {settingsMenu.map((item) => (
                item.children
                  ? item.children.map((c) => (
                    <option key={c.href} value={c.href}>{item.label} — {c.label}</option>
                  ))
                  : item.href && <option key={item.href} value={item.href}>{item.label}</option>
              ))}
            </select>
          </div>

          {/* Desktop sidebar */}
          <div className="hidden lg:block bg-white rounded-xl border border-slate-200 overflow-hidden">
            <Link href="/dasbor" className="flex items-center gap-2 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 border-b border-slate-100 transition-colors">
              <ArrowLeft size={14} /> Kembali ke Dasbor
            </Link>
            <nav className="p-2 space-y-0.5">
              {settingsMenu.map((item) => {
                if (item.children) {
                  return (
                    <div key={item.label}>
                      <div className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mt-2">
                        {item.icon} {item.label}
                      </div>
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            'flex items-center justify-between gap-2 pl-8 pr-3 py-2 rounded-lg text-sm transition-colors',
                            pathname === child.href
                              ? 'bg-emerald-50 text-emerald-700 font-medium'
                              : 'text-slate-600 hover:bg-slate-50'
                          )}
                        >
                          {child.label}
                          {pathname === child.href && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                        </Link>
                      ))}
                    </div>
                  );
                }
                return item.href ? (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors',
                      pathname === item.href
                        ? 'bg-emerald-50 text-emerald-700 font-medium'
                        : 'text-slate-600 hover:bg-slate-50'
                    )}
                  >
                    {item.icon} {item.label}
                  </Link>
                ) : null;
              })}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}
