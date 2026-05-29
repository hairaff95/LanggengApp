'use client';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowDownLeft, ArrowUpRight, Tag, ShoppingCart, Wallet,
  ChevronRight, Phone, Bell, Zap, Plus, TrendingUp, ChevronDown, ChevronUp,
  Receipt, RotateCcw, FileText, CreditCard, Package, UserPlus, ArrowUpLeft,
  DollarSign, BarChart2, Layers, PenLine, Settings
} from 'lucide-react';
import { formatHariIni, formatRupiah } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { useAkunStore } from '@/store/akunStore';
import { useTransaksiStore } from '@/store/transaksiStore';
import { usePreferencesStore } from '@/store/preferencesStore';
import { MetricCard } from '@/components/features/dashboard/MetricCard';
import { CashflowChart } from '@/components/features/dashboard/CashflowChart';
import { motion, AnimatePresence } from 'framer-motion';
import { useIsMobile } from '@/lib/useIsMobile';

// ─── \"Tambah Lagi\" Quick-Action Items ─────────────────────────────────────────
const MORE_ACTIONS = [
  { icon: <ArrowDownLeft size={15} />, label: 'Uang Masuk', color: 'text-teal-600 bg-teal-50', route: '/penjualan/uang-masuk' },
  { icon: <ArrowUpRight size={15} />, label: 'Uang Keluar', color: 'text-blue-600 bg-blue-50', route: '/pembelian/tagihan/baru' },
  { icon: <FileText size={15} />, label: 'Penawaran Harga', color: 'text-violet-600 bg-violet-50', route: '/penjualan/penawaran/baru' },
  { icon: <RotateCcw size={15} />, label: 'Retur Penjualan', color: 'text-amber-600 bg-amber-50', route: '/penjualan/retur/baru' },
  { icon: <ShoppingCart size={15} />, label: 'Retur Pembelian', color: 'text-orange-600 bg-orange-50', route: '/pembelian/retur/baru' },
  { icon: <CreditCard size={15} />, label: 'Pengeluaran', color: 'text-red-600 bg-red-50', route: '/pengeluaran/baru' },
  { icon: <DollarSign size={15} />, label: 'Pemasukan Lain', color: 'text-emerald-600 bg-emerald-50', route: '/pemasukan-lain' },
];

// ─── Mobile Shortcuts ──────────────────────────────────────────────────────────
const MOBILE_SHORTCUTS = [
  { icon: <UserPlus size={20} />, label: 'Tambah Pihak', color: '#2DB885', href: '/pihak' },
  { icon: <Receipt size={20} />, label: 'Faktur Penjualan', color: '#3B82F6', href: '/penjualan/faktur' },
  { icon: <ArrowDownLeft size={20} />, label: 'Uang Masuk', color: '#10B981', href: '/penjualan/uang-masuk' },
  { icon: <ArrowUpRight size={20} />, label: 'Uang Keluar', color: '#EF4444', href: '/pembelian/uang-keluar' },
  { icon: <ShoppingCart size={20} />, label: 'Pembelian', color: '#6366F1', href: '/pembelian/tagihan' },
  { icon: <Package size={20} />, label: 'Tambah Barang', color: '#F59E0B', href: '/inventaris/tambah' },
  { icon: <Wallet size={20} />, label: 'Pengeluaran', color: '#EC4899', href: '/pengeluaran/baru' },
];

// ─── Mobile Home Screen ────────────────────────────────────────────────────────
function MobileDasbor() {
  const { getTotalSaldo } = useAkunStore();
  const { getTotalPenjualanBulanIni } = useTransaksiStore();
  const { modeprivasi } = usePreferencesStore();
  const maskValue = (v: number) => modeprivasi ? '••••••' : formatRupiah(v);

  const SummaryCard = ({
    label, value, arrow, colorBg, colorText, colorIcon, icon, href,
  }: {
    label: string; value: number; arrow: 'down' | 'up';
    colorBg: string; colorText: string; colorIcon: string; icon: React.ReactNode; href: string;
  }) => (
    <Link href={href} className="flex-1">
      <div className={cn('mobile-card mobile-tap p-4', colorBg)}>
        <div className="flex items-center justify-between mb-2">
          <span className={cn('text-xs font-medium', colorText)}>{label}</span>
          <span className={cn('w-6 h-6 rounded-full flex items-center justify-center', colorIcon)}>
            {icon}
          </span>
        </div>
        <p className={cn('text-lg font-bold', colorText)}>{maskValue(value)}</p>
        <div className="flex items-center justify-end mt-1">
          <ChevronRight size={14} className={cn('opacity-60', colorText)} />
        </div>
      </div>
    </Link>
  );

  const MetricRow = ({
    label, value, href,
  }: { label: string; value: number; href: string }) => (
    <Link href={href} className="flex-1">
      <div className="mobile-card mobile-tap p-4">
        <p className="text-[12px] text-slate-500 mb-1">{label}</p>
        <p className="text-[17px] font-bold text-slate-800">{maskValue(value)}</p>
        <div className="flex items-center justify-end mt-1">
          <ChevronRight size={14} className="text-slate-400" />
        </div>
      </div>
    </Link>
  );

  return (
    <div className="min-h-screen bg-[#F5F5F5]" style={{ paddingBottom: 'calc(64px + var(--safe-bottom))' }}>
      {/* Section: Terima / Bayar */}
      <section className="px-4 pt-3 pb-2">
        <div className="flex gap-3">
          <SummaryCard
            label="Terima ↓"
            value={0}
            arrow="down"
            colorBg="bg-emerald-50"
            colorText="text-emerald-700"
            colorIcon="bg-emerald-100 text-emerald-600"
            icon={<ArrowDownLeft size={14} />}
            href="/penjualan/uang-masuk"
          />
          <SummaryCard
            label="Bayar ↑"
            value={0}
            arrow="up"
            colorBg="bg-red-50"
            colorText="text-red-600"
            colorIcon="bg-red-100 text-red-500"
            icon={<ArrowUpRight size={14} />}
            href="/pembelian/tagihan"
          />
        </div>
      </section>

      {/* Section: Penjualan / Pembelian */}
      <section className="px-4 pb-2">
        <div className="flex gap-3">
          <MetricRow label="Penjualan (Bulan ini)" value={getTotalPenjualanBulanIni()} href="/penjualan/faktur" />
          <MetricRow label="Pembelian (Bulan ini)" value={0} href="/pembelian/tagihan" />
        </div>
      </section>

      {/* Section: Pengeluaran / Total Saldo */}
      <section className="px-4 pb-3">
        <div className="flex gap-3">
          <MetricRow label="Pengeluaran (Bulan ini)" value={0} href="/pengeluaran" />
          <MetricRow label="Total Saldo Tunai & Bank" value={getTotalSaldo()} href="/kelola-akun" />
        </div>
      </section>

      {/* Section: Jelajahi Aplikasi */}
      <section className="px-4 pb-4">
        <div className="mobile-card p-1">
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider px-3 pt-3 pb-2">
            Jelajahi Aplikasi
          </p>
          <div className="grid grid-cols-3 gap-0">
            {[
              { icon: <PenLine size={22} className="text-emerald-600" />, label: 'Entri Cepat', href: '/penjualan/faktur/baru', bg: 'bg-emerald-50' },
              { icon: <Zap size={22} className="text-blue-600" />, label: 'POS Cepat', href: '/dasbor', bg: 'bg-blue-50' },
              { icon: <BarChart2 size={22} className="text-violet-600" />, label: 'Lihat Laporan', href: '/laporan', bg: 'bg-violet-50' },
            ].map((item) => (
              <Link key={item.label} href={item.href}>
                <div className="mobile-tap flex flex-col items-center py-4 px-2 gap-2">
                  <div className={cn('w-12 h-12 rounded-2xl flex items-center justify-center', item.bg)}>
                    {item.icon}
                  </div>
                  <span className="text-[12px] font-medium text-slate-700 text-center leading-tight">{item.label}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Pintasan */}
      <section className="px-4 pb-4">
        <div className="mobile-card p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[13px] font-semibold text-slate-800">Pintasan</p>
            <button className="text-[12px] text-emerald-600 font-medium">Ubah Menu</button>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {MOBILE_SHORTCUTS.map((s) => (
              <Link key={s.label} href={s.href}>
                <div className="mobile-tap flex flex-col items-center gap-1.5">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: s.color + '18' }}
                  >
                    <span style={{ color: s.color }}>{s.icon}</span>
                  </div>
                  <span className="text-[10px] text-slate-600 text-center leading-tight">{s.label}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Arus Kas */}
      <section className="px-4 pb-4">
        <div className="mobile-card p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-[13px] font-semibold text-slate-800">Arus Kas (7 Hari Terakhir)</p>
            </div>
            <div className="flex bg-slate-100 rounded-lg p-0.5 text-[11px]">
              {['Harian', 'Mingguan'].map((t, i) => (
                <button
                  key={t}
                  className={cn(
                    'px-2 py-1 rounded-md font-medium transition-all',
                    i === 0 ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500'
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          {/* Legend */}
          <div className="flex gap-4 mb-3">
            <span className="flex items-center gap-1.5 text-[11px] text-slate-500">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Total Uang Masuk
            </span>
            <span className="flex items-center gap-1.5 text-[11px] text-slate-500">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              Total Uang Keluar
            </span>
          </div>
          <CashflowChart />
        </div>
      </section>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function DasborPage() {
  const { getTotalSaldo } = useAkunStore();
  const { getTotalPenjualanBulanIni } = useTransaksiStore();
  const { modeprivasi } = usePreferencesStore();
  const router = useRouter();
  const isMobile = useIsMobile();

  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Mobile view
  if (isMobile) return <MobileDasbor />;

  // Desktop view (unchanged)
  return (
    <div className="space-y-5 max-w-screen-2xl">
      {/* ─── Welcome Row + Action Buttons ─────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-800">
            Selamat datang, vler coyy 👋
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">{formatHariIni()}</p>
        </div>

        {/* ─── Action Button Row ─────────────────────────────────────────── */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* 1. POS Cepat */}
          <button className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-emerald-700 bg-white border-2 border-emerald-500 rounded-xl hover:bg-emerald-50 transition-all duration-150 relative">
            <Zap size={14} className="text-emerald-500" />
            POS Cepat
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold leading-none">
              Baru
            </span>
          </button>

          {/* 2. Tambah Penjualan */}
          <Link href="/penjualan/faktur/baru">
            <button className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-white bg-emerald-500 rounded-xl hover:bg-emerald-600 transition-all duration-150 shadow-sm shadow-emerald-200">
              <Plus size={14} />
              Tambah Penjualan
            </button>
          </Link>

          {/* 3. Tambah Pembelian */}
          <Link href="/pembelian/tagihan/baru">
            <button className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-white bg-blue-500 hover:bg-blue-600 transition-all duration-150 rounded-xl shadow-sm shadow-blue-200">
              <Plus size={14} />
              Tambah Pembelian
            </button>
          </Link>

          {/* 4. Tambah Lagi — standalone outline dropdown */}
          <div className="relative" ref={moreRef}>
            <button
              onClick={() => setMoreOpen(!moreOpen)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-2 text-sm font-semibold border transition-all duration-150 rounded-xl',
                moreOpen
                  ? 'bg-slate-100 border-slate-300 text-slate-700'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
              )}
            >
              {moreOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              Tambah Lagi
            </button>

            {/* Dropdown panel */}
            <AnimatePresence>
              {moreOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setMoreOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 w-52 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden"
                  >
                    <div className="p-1.5">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-2.5 py-1.5">
                        Tambah Transaksi
                      </p>
                      {MORE_ACTIONS.map((action) => (
                        <button
                          key={action.label}
                          onClick={() => { setMoreOpen(false); router.push(action.route); }}
                          className="w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm text-slate-700 hover:bg-slate-50 transition-colors text-left group"
                        >
                          <span className={cn('w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0', action.color)}>
                            {action.icon}
                          </span>
                          <span className="font-medium group-hover:text-emerald-600 transition-colors">{action.label}</span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ─── 5 Metric Cards ───────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <MetricCard label="Terima" value={0} icon={<ArrowDownLeft size={18} />} color="emerald" isPrivate={modeprivasi} />
        <MetricCard label="Bayar" value={0} icon={<ArrowUpRight size={18} />} color="red" isPrivate={modeprivasi} />
        <MetricCard label="Penjualan" value={getTotalPenjualanBulanIni()} icon={<Tag size={18} />} color="emerald" suffix="(Mei)" isPrivate={modeprivasi} />
        <MetricCard label="Pembelian" value={0} icon={<ShoppingCart size={18} />} color="blue" suffix="(Mei)" isPrivate={modeprivasi} />
        <MetricCard label="Pengeluaran" value={0} icon={<Wallet size={18} />} color="orange" suffix="(Mei)" isPrivate={modeprivasi} />
      </div>

      {/* ─── Charts + Widgets ─────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Cashflow Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-slate-800">Arus Kas</h2>
              <p className="text-xs text-slate-400">7 Hari Terakhir</p>
            </div>
            <select className="text-xs border border-slate-200 rounded-lg px-2 py-1.5 text-slate-600 focus:outline-none focus:border-emerald-500">
              <option>Harian</option>
              <option>Mingguan</option>
              <option>Bulanan</option>
            </select>
          </div>
          <CashflowChart />
        </div>

        {/* Right Widgets */}
        <div className="space-y-3">
          {/* Total Saldo */}
          <div className="bg-emerald-50 rounded-xl border border-emerald-200 p-4">
            <p className="text-sm text-emerald-700 font-medium mb-1">Total Saldo (Kas & Bank)</p>
            <p className="text-2xl font-bold text-emerald-800 mb-2">
              {modeprivasi ? '••••••' : formatRupiah(getTotalSaldo())}
            </p>
            <Link href="/kelola-akun" className="text-xs text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-1">
              Kelola Akun <ChevronRight size={12} />
            </Link>
          </div>

          {/* Phone Reminder */}
          <div className="bg-amber-50 rounded-xl border border-amber-200 p-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone size={16} className="text-amber-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-amber-800">Lengkapi Nomor Telepon</p>
                <p className="text-xs text-amber-600 mt-0.5">Untuk kemudahan komunikasi bisnis</p>
                <Link href="/pengaturan/akun">
                  <button className="mt-2 text-xs bg-amber-500 text-white px-3 py-1 rounded-lg hover:bg-amber-600 transition-colors">
                    Klik Di Sini
                  </button>
                </Link>
              </div>
            </div>
          </div>

          {/* Pengingat */}
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-700">Pengingat Mendatang</h3>
              <span className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">0</span>
            </div>
            <div className="flex flex-col items-center py-4 text-center">
              <Bell size={24} className="text-slate-300 mb-2" />
              <p className="text-xs text-slate-400">Belum ada pengingat</p>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Shortcut Cards ───────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Faktur Penjualan', href: '/penjualan/faktur', icon: '📄', count: 0 },
          { label: 'Uang Masuk', href: '/penjualan/uang-masuk', icon: '💰', count: 0 },
          { label: 'Data Pihak', href: '/pihak', icon: '👥', count: 0 },
          { label: 'Inventaris', href: '/inventaris', icon: '📦', count: 0 },
        ].map((item) => (
          <Link key={item.label} href={item.href}>
            <div className="bg-white rounded-xl border border-slate-200 p-4 hover:border-emerald-300 hover:shadow-md transition-all duration-200 cursor-pointer group">
              <div className="text-2xl mb-2">{item.icon}</div>
              <p className="text-sm font-semibold text-slate-700 group-hover:text-emerald-600 transition-colors">{item.label}</p>
              <p className="text-xs text-slate-400 mt-0.5">{item.count} data</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
