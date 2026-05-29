'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Users, Package, FileText, ArrowDownLeft,
  ArrowUpRight, Wallet, BarChart2, UserCog, Upload, Wrench,
  HelpCircle, PlayCircle, Sparkles, ChevronDown, ChevronRight,
  X, Receipt, SendHorizontal, RotateCcw, ShoppingCart, DollarSign,
  PlusCircle, ChevronsLeft, ChevronsRight, CreditCard, Bell,
  StickyNote, Barcode, Image, LayoutGrid
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFeatureToggleStore } from '@/store/featureToggleStore';

interface NavItem {
  label: string;
  href?: string;
  icon: React.ReactNode;
  children?: NavItem[];
}

function SidebarLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
        <span className="text-white font-bold text-sm">L</span>
      </div>
      <span className="font-semibold text-sm" style={{ color: 'var(--sidebar-text)' }}>LanggengApp</span>
    </div>
  );
}

function NavLink({
  item,
  collapsed,
  depth = 0,
}: {
  item: NavItem;
  collapsed: boolean;
  depth?: number;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;
  const isActive = item.href ? pathname === item.href || pathname.startsWith(item.href + '/') : false;
  const isChildActive = hasChildren ? item.children!.some(c => c.href && (pathname === c.href || pathname.startsWith(c.href + '/'))) : false;

  if (hasChildren) {
    return (
      <div>
        <button
          onClick={() => setOpen(!open)}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150',
            isChildActive
              ? 'bg-emerald-500 text-white'
              : 'hover:bg-slate-100 hover:text-slate-700',
            collapsed ? 'justify-center' : 'justify-between',
            depth > 0 && 'pl-9'
          )}
          style={{ color: isChildActive ? 'white' : 'var(--sidebar-text)' }}
          title={collapsed ? item.label : undefined}
        >
          <span className="flex items-center gap-3 overflow-hidden">
            <span className="flex-shrink-0">{item.icon}</span>
            <span
              className={cn(
                'whitespace-nowrap overflow-hidden transition-all duration-300',
                collapsed ? 'w-0 opacity-0 pointer-events-none' : 'w-auto opacity-100'
              )}
            >
              {item.label}
            </span>
          </span>
          {!collapsed && (
            <ChevronDown
              size={14}
              className={cn('flex-shrink-0 transition-transform duration-200', (open || isChildActive) && 'rotate-180')}
            />
          )}
        </button>
        {!collapsed && (open || isChildActive) && (
          <div className="mt-0.5 space-y-0.5">
            {item.children!.map((child) => (
              <NavLink key={child.label} item={child} collapsed={collapsed} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href!}
      className={cn(
        'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 overflow-hidden',
        isActive
          ? 'bg-emerald-500 text-white'
          : 'hover:bg-black/5',
        collapsed ? 'justify-center' : '',
        depth > 0 && !collapsed && 'pl-9'
      )}
      style={{ color: isActive ? 'white' : 'var(--sidebar-text)' }}
      title={collapsed ? item.label : undefined}
    >
      <span className="flex-shrink-0">{item.icon}</span>
      <span
        className={cn(
          'whitespace-nowrap overflow-hidden transition-all duration-300',
          collapsed ? 'w-0 opacity-0 pointer-events-none' : 'w-auto opacity-100'
        )}
      >
        {item.label}
      </span>
    </Link>
  );
}

function NavGroup({ label, items, collapsed }: { label: string; items: NavItem[]; collapsed: boolean }) {
  return (
    <div className="space-y-0.5">
      {!collapsed && (
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2 mt-1">
          {label}
        </p>
      )}
      {collapsed && <div className="h-px bg-slate-200/50 mx-2 my-2" />}
      {items.map((item) => (
        <NavLink key={item.label} item={item} collapsed={collapsed} />
      ))}
    </div>
  );
}

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
  collapsed: boolean;
  onCollapsedChange: (v: boolean) => void;
}

export function Sidebar({ mobileOpen, onMobileClose, collapsed, onCollapsedChange }: SidebarProps) {
  const pemasukanLain = useFeatureToggleStore((s) => s.pemasukanLain);

  const bisnis: NavItem[] = [
    { label: 'Dasbor', href: '/dasbor', icon: <LayoutDashboard size={18} /> },
    { label: 'Pihak', href: '/pihak', icon: <Users size={18} /> },
    { label: 'Inventaris', href: '/inventaris', icon: <Package size={18} /> },
    {
      label: 'Penjualan', icon: <FileText size={18} />, children: [
        { label: 'Faktur Penjualan', href: '/penjualan/faktur', icon: <Receipt size={16} /> },
        { label: 'Uang Masuk', href: '/penjualan/uang-masuk', icon: <ArrowDownLeft size={16} /> },
        { label: 'Penawaran Harga', href: '/penjualan/penawaran', icon: <SendHorizontal size={16} /> },
        { label: 'Retur Penjualan', href: '/penjualan/retur', icon: <RotateCcw size={16} /> },
      ],
    },
    {
      label: 'Pembelian', icon: <ShoppingCart size={18} />, children: [
        { label: 'Faktur Pembelian', href: '/pembelian/tagihan', icon: <Receipt size={16} /> },
        { label: 'Uang Keluar', href: '/pembelian/uang-keluar', icon: <ArrowUpRight size={16} /> },
      ],
    },
    { label: 'Pengeluaran', href: '/pengeluaran', icon: <Wallet size={18} /> },
    ...(pemasukanLain
      ? [{ label: 'Pemasukan Lain', href: '/pemasukan-lain', icon: <DollarSign size={18} /> }]
      : []),
    { label: 'Kelola Akun', href: '/kelola-akun', icon: <Wallet size={18} /> },
  ];

  const manajemen: NavItem[] = [
    { label: 'Laporan', href: '/laporan', icon: <BarChart2 size={18} /> },
    { label: 'Kelola Staf', href: '/kelola-staf', icon: <UserCog size={18} /> },
    { label: 'Impor Data', href: '/impor-data/pihak', icon: <Upload size={18} /> },
    {
      label: 'Alat Bisnis', icon: <Wrench size={18} />, children: [
        { label: 'Kartu Bisnis', href: '/alat-bisnis/kartu-bisnis', icon: <CreditCard size={16} /> },
        { label: 'Kartu Ucapan', href: '/alat-bisnis/kartu-ucapan', icon: <Image size={16} /> },
        { label: 'Pengingat', href: '/alat-bisnis/pengingat', icon: <Bell size={16} /> },
        { label: 'Galeri Tagihan', href: '/alat-bisnis/galeri-tagihan', icon: <LayoutGrid size={16} /> },
        { label: 'Catatan', href: '/alat-bisnis/catatan', icon: <StickyNote size={16} /> },
        { label: 'Generator Barcode', href: '/alat-bisnis/barcode', icon: <Barcode size={16} /> },
      ],
    },
  ];

  const lainnya: NavItem[] = [
    { label: 'Bantuan', href: '/bantuan', icon: <HelpCircle size={18} /> },
    { label: 'Tutorial', href: '/tutorial', icon: <PlayCircle size={18} /> },
    { label: 'Yang Baru', href: '/changelog', icon: <Sparkles size={18} /> },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className={cn('flex items-center p-4 border-b border-slate-100/30 flex-shrink-0', collapsed ? 'justify-center' : 'justify-between')}>
        {!collapsed ? <SidebarLogo /> : (
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">L</span>
          </div>
        )}
        <div className="flex items-center gap-1">
          {/* Collapse Toggle — desktop only */}
          <button
            onClick={() => onCollapsedChange(!collapsed)}
            className="hidden lg:flex p-1.5 hover:bg-black/10 rounded-lg transition-colors"
            title={collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
            style={{ color: 'var(--sidebar-text)' }}
          >
            {collapsed ? <ChevronsRight size={16} /> : <ChevronsLeft size={16} />}
          </button>
          {/* Mobile close button */}
          <button onClick={onMobileClose} className="lg:hidden p-1.5 hover:bg-black/10 rounded-lg">
            <X size={18} style={{ color: 'var(--sidebar-text)' }} />
          </button>
        </div>
      </div>

      {/* Profile / Company Selector */}
      {!collapsed && (
        <div className="p-3 flex-shrink-0">
          <div className="flex items-center gap-2 p-2 rounded-xl bg-black/5 cursor-pointer hover:bg-black/10 transition-colors">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-xs">L</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate" style={{ color: 'var(--sidebar-text)' }}>langgeng</p>
              <p className="text-xs text-slate-500">Bisnis Pribadi</p>
            </div>
            <ChevronDown size={14} className="text-slate-400 flex-shrink-0" />
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        <NavGroup label="Bisnis" items={bisnis} collapsed={collapsed} />
        <NavGroup label="Manajemen" items={manajemen} collapsed={collapsed} />
        <NavGroup label="Lainnya" items={lainnya} collapsed={collapsed} />
      </div>

      {/* Settings at bottom */}
      <div className="p-3 border-t border-slate-100/30 flex-shrink-0">
        <NavLink
          item={{ label: 'Pengaturan', href: '/pengaturan/umum', icon: <Wrench size={18} /> }}
          collapsed={collapsed}
        />
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={cn(
          'fixed inset-0 z-40 lg:hidden',
          mobileOpen ? 'visible' : 'invisible pointer-events-none'
        )}
      >
        <div
          className={cn(
            'absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300',
            mobileOpen ? 'opacity-100' : 'opacity-0'
          )}
          onClick={onMobileClose}
        />
        <aside
          className={cn(
            'absolute left-0 top-0 h-full w-[260px] transition-transform duration-300 ease-in-out shadow-2xl'
          )}
          style={{ backgroundColor: 'var(--sidebar-bg)' }}
        >
          <SidebarContent />
        </aside>
      </div>

      {/* Desktop sidebar */}
      <aside
        className={cn(
          'hidden lg:flex flex-col fixed left-0 top-0 h-full border-r transition-all duration-300 ease-in-out z-30',
          collapsed
            ? 'w-0 -translate-x-full border-transparent overflow-hidden'
            : 'w-[260px] translate-x-0 overflow-hidden'
        )}
        style={{ backgroundColor: 'var(--sidebar-bg)', borderColor: 'var(--color-border)' }}
      >
        <SidebarContent />
      </aside>
    </>
  );
}
