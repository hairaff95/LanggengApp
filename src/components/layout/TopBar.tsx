'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import {
  Menu, Search, Bell, Sun, Moon, Settings, LogOut, Calendar,
  Receipt, ShoppingCart, ArrowDownLeft, ArrowUpRight, RotateCcw,
  FileText, CreditCard, Package, UserPlus, X, Command
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePreferencesStore } from '@/store/preferencesStore';
import { motion, AnimatePresence } from 'framer-motion';

interface TopBarProps {
  onMenuClick: () => void;
  onDesktopMenuClick?: () => void;
  sidebarCollapsed: boolean;
}

// ─── Breadcrumb Map ───────────────────────────────────────────────────────────
function getBreadcrumb(pathname: string): string {
  const map: Record<string, string> = {
    '/dasbor': 'Dasbor',
    '/transaksi': 'Transaksi',
    '/lainnya': 'Lainnya',
    '/pihak': 'Pihak',
    '/inventaris': 'Inventaris',
    '/inventaris/tambah': 'Tambah Barang',
    '/penjualan/faktur': 'Faktur Penjualan',
    '/penjualan/faktur/baru': 'Buat Faktur Penjualan',
    '/penjualan/uang-masuk': 'Uang Masuk',
    '/penjualan/penawaran': 'Penawaran Harga',
    '/penjualan/penawaran/baru': 'Buat Penawaran Harga',
    '/penjualan/retur': 'Retur Penjualan',
    '/penjualan/retur/baru': 'Buat Retur Penjualan',
    '/pembelian/tagihan': 'Faktur Pembelian',
    '/pembelian/tagihan/baru': 'Buat Tagihan Pembelian',
    '/pembelian/uang-keluar': 'Uang Keluar',
    '/pembelian/retur/baru': 'Buat Retur Pembelian',
    '/pengeluaran': 'Pengeluaran',
    '/pengeluaran/baru': 'Tambah Pengeluaran',
    '/pemasukan-lain': 'Pemasukan Lain',
    '/kelola-akun': 'Kelola Akun',
    '/laporan': 'Laporan',
    '/laporan/laba-rugi': 'Laporan Laba Rugi',
    '/kelola-staf': 'Kelola Staf',
    '/impor-data/pihak': 'Impor Data',
    '/alat-bisnis/kartu-bisnis': 'Kartu Bisnis',
    '/alat-bisnis/kartu-ucapan': 'Kartu Ucapan',
    '/alat-bisnis/pengingat': 'Pengingat',
    '/alat-bisnis/galeri-tagihan': 'Galeri Tagihan',
    '/alat-bisnis/catatan': 'Catatan',
    '/alat-bisnis/barcode': 'Generator Barcode',
    '/pengaturan/umum': 'Pengaturan',
    '/pengaturan/akun': 'Akun Saya',
    '/pengaturan/profil-bisnis': 'Profil Bisnis',
    '/pengaturan/langganan': 'Berlangganan',
  };
  return map[pathname] || 'LanggengApp';
}

// ─── Shortcut Item Type ───────────────────────────────────────────────────────
interface ShortcutItem {
  label: string;
  shortcut: string;
  icon: React.ReactNode;
  iconBg: string;
  route?: string;
  modalKey?: string;
}

const SHORTCUTS: ShortcutItem[] = [
  {
    label: 'Faktur Penjualan', shortcut: '⌥ S',
    icon: <Receipt size={18} />, iconBg: 'bg-emerald-100 text-emerald-600',
    route: '/penjualan/faktur/baru',
  },
  {
    label: 'Faktur Pembelian', shortcut: '⌥ P',
    icon: <ShoppingCart size={18} />, iconBg: 'bg-blue-100 text-blue-600',
    route: '/pembelian/tagihan/baru',
  },
  {
    label: 'Uang Masuk', shortcut: '⌥ I',
    icon: <ArrowDownLeft size={18} />, iconBg: 'bg-teal-100 text-teal-600',
    modalKey: 'uang-masuk',
  },
  {
    label: 'Uang Keluar', shortcut: '⌥ O',
    icon: <ArrowUpRight size={18} />, iconBg: 'bg-emerald-100 text-emerald-600',
    route: '/pembelian/tagihan/baru',
  },
  {
    label: 'Retur Penjualan', shortcut: '⌥ C',
    icon: <RotateCcw size={18} />, iconBg: 'bg-amber-100 text-amber-600',
    route: '/penjualan/retur/baru',
  },
  {
    label: 'Retur Pembelian', shortcut: '⌥ D',
    icon: <ShoppingCart size={18} />, iconBg: 'bg-orange-100 text-orange-600',
    route: '/pembelian/retur/baru',
  },
  {
    label: 'Penawaran Harga', shortcut: '⌥ Q',
    icon: <FileText size={18} />, iconBg: 'bg-violet-100 text-violet-600',
    route: '/penjualan/penawaran/baru',
  },
  {
    label: 'Pengeluaran', shortcut: '⌥ E',
    icon: <CreditCard size={18} />, iconBg: 'bg-red-100 text-red-600',
    route: '/pengeluaran/baru',
  },
  {
    label: 'Tambah Barang', shortcut: '⌥ M',
    icon: <Package size={18} />, iconBg: 'bg-slate-100 text-slate-600',
    route: '/inventaris/tambah',
  },
  {
    label: 'Tambah Pihak', shortcut: '⌥ N',
    icon: <UserPlus size={18} />, iconBg: 'bg-indigo-100 text-indigo-600',
    modalKey: 'tambah-pihak',
  },
];

// ─── Command Palette Component ────────────────────────────────────────────────
function CommandPalette({
  open,
  onClose,
  onModalAction,
}: {
  open: boolean;
  onClose: () => void;
  onModalAction: (key: string) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const filtered = query
    ? SHORTCUTS.filter((s) => s.label.toLowerCase().includes(query.toLowerCase()))
    : SHORTCUTS;

  const handleShortcut = (item: ShortcutItem) => {
    onClose();
    if (item.route) {
      router.push(item.route);
    } else if (item.modalKey) {
      onModalAction(item.modalKey);
    }
  };

  // Keyboard navigation inside palette
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -12 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[8vh] left-1/2 -translate-x-1/2 z-[61] w-full max-w-2xl px-4"
          >
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
              {/* Search Input */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100">
                <Search size={18} className="text-slate-400 flex-shrink-0" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari transaksi, pihak & inventori..."
                  className="flex-1 text-sm outline-none text-slate-800 placeholder:text-slate-400 bg-transparent"
                />
                <button
                  onClick={onClose}
                  className="p-1 hover:bg-slate-100 rounded-lg transition-colors text-slate-400"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Shortcuts Grid */}
              <div className="p-4">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                  Pintasan (untuk menambahkan data):
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {filtered.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => handleShortcut(item)}
                      className="flex flex-col items-start gap-2 p-3 rounded-xl border border-slate-100 hover:border-emerald-400 hover:bg-emerald-50 transition-all duration-150 text-left group"
                    >
                      <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0', item.iconBg)}>
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-700 group-hover:text-emerald-600 transition-colors leading-tight">
                          {item.label}
                        </p>
                        <p className="text-[10px] text-slate-400 font-mono mt-0.5">{item.shortcut}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Footer hint */}
              <div className="flex items-center gap-4 px-4 py-2.5 border-t border-slate-100 bg-slate-50">
                <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                  <kbd className="bg-white border border-slate-200 rounded px-1 py-0.5 font-mono text-[10px]">↑↓</kbd>
                  Navigasi
                </span>
                <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                  <kbd className="bg-white border border-slate-200 rounded px-1 py-0.5 font-mono text-[10px]">↵</kbd>
                  Pilih
                </span>
                <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                  <kbd className="bg-white border border-slate-200 rounded px-1 py-0.5 font-mono text-[10px]">Esc</kbd>
                  Tutup
                </span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── TopBar Component ─────────────────────────────────────────────────────────
export function TopBar({ onMenuClick, onDesktopMenuClick, sidebarCollapsed }: TopBarProps) {
  const { tema, setTema } = usePreferencesStore();
  const [profileOpen, setProfileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const isDark = tema === 'gelap';

  const toggleTema = () => setTema(isDark ? 'terang' : 'gelap');
  const openPalette = () => setPaletteOpen(true);
  const closePalette = () => setPaletteOpen(false);

  // Global ⌘K hotkey
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
      // ⌥ shortcut keys
      if (e.altKey && !paletteOpen) {
        const altMap: Record<string, string> = {
          s: '/penjualan/faktur/baru',
          p: '/pembelian/tagihan/baru',
          c: '/penjualan/retur/baru',
          d: '/pembelian/retur/baru',
          q: '/penjualan/penawaran/baru',
          e: '/pengeluaran/baru',
          m: '/inventaris/tambah',
        };
        // Navigation handled by individual key listeners on those pages;
        // for routes we just open palette and let user choose
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [paletteOpen]);

  const handleModalAction = useCallback((key: string) => {
    // Global modal actions dispatched via custom events
    window.dispatchEvent(new CustomEvent('langgeng:modal', { detail: { key } }));
  }, []);

  const pathname = usePathname();
  const pageTitle = getBreadcrumb(pathname);

  return (
    <>
      {/* ── Mobile TopBar ──────────────────────────────────────────────────── */}
      <header className="h-14 flex items-center gap-3 px-4 lg:px-6 sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        {/* Hamburger: mobile always, desktop only when sidebar hidden */}
        <button
          onClick={sidebarCollapsed ? onDesktopMenuClick : onMenuClick}
          aria-label="Menu"
          className={cn(
            'p-1.5 hover:bg-slate-100 rounded-lg transition-colors',
            sidebarCollapsed ? 'flex' : 'lg:hidden flex'
          )}
        >
          <Menu size={20} className="text-slate-600" />
        </button>

        {/* Mobile: centered page title */}
        <span className="flex-1 text-center text-[15px] font-semibold text-slate-800 truncate lg:hidden">
          {pageTitle}
        </span>

        {/* Desktop Center: Search / ⌘K trigger */}
        <div className="flex-1 max-w-md mx-auto hidden md:flex">
          <button
            onClick={openPalette}
            className="flex items-center gap-2 w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-emerald-400 hover:bg-white transition-all duration-150 cursor-pointer text-left"
          >
            <Search size={15} className="text-slate-400 flex-shrink-0" />
            <span className="text-sm text-slate-400 flex-1">Cari atau buat apa saja...</span>
            <span className="text-xs bg-white border border-slate-200 rounded px-1.5 py-0.5 text-slate-400 font-mono shadow-sm">⌘K</span>
          </button>
        </div>

        {/* Right: mobile = bell only; desktop = all icons */}
        <div className="flex items-center gap-1 flex-shrink-0 lg:ml-auto">
          {/* Language — desktop only */}
          <button className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-lg hover:bg-slate-100 transition-colors text-slate-600">
            <span className="text-base">🇮🇩</span>
            <span className="text-xs font-medium hidden lg:inline">IDN</span>
          </button>

          {/* Calendar — desktop only */}
          <button className="hidden md:flex p-1.5 hover:bg-slate-100 rounded-lg transition-colors text-slate-500" title="Kalender">
            <Calendar size={18} />
          </button>

          {/* Notifications — always visible */}
          <button aria-label="Notifikasi" className="relative p-1.5 hover:bg-slate-100 rounded-lg transition-colors text-slate-500">
            <Bell size={18} />
          </button>

          {/* Theme Toggle — desktop only */}
          <button
            onClick={toggleTema}
            className="hidden md:flex p-1.5 hover:bg-slate-100 rounded-lg transition-colors text-slate-500"
            title="Toggle tema"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Avatar / Profile — desktop only */}
          <div className="relative ml-1 hidden md:block">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 pl-1 pr-2 py-1 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <div className="w-7 h-7 bg-violet-500 rounded-full flex items-center justify-center text-white font-semibold text-xs">
                V
              </div>
              <span className="hidden lg:block text-sm font-medium text-slate-700">vler coyy</span>
            </button>

            <AnimatePresence>
              {profileOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -4 }}
                    transition={{ duration: 0.12 }}
                    className="absolute right-0 top-full mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-lg z-50 overflow-hidden"
                  >
                    <div className="p-3 border-b border-slate-100">
                      <p className="text-sm font-semibold text-slate-800">vler coyy</p>
                      <p className="text-xs text-slate-400">vlercoyy95@gmail.com</p>
                    </div>
                    <Link
                      href="/pengaturan/akun"
                      className="flex items-center gap-2 px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                      onClick={() => setProfileOpen(false)}
                    >
                      <Settings size={15} /> Pengaturan
                    </Link>
                    <button className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                      <LogOut size={15} /> Keluar
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Command Palette */}
      <CommandPalette
        open={paletteOpen}
        onClose={closePalette}
        onModalAction={handleModalAction}
      />
    </>
  );
}
