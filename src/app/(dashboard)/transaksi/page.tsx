'use client';
import { useState } from 'react';
import Link from 'next/link';
import {
  Plus, ArrowDownLeft, Receipt, X, ShoppingCart,
  ArrowUpRight, Wallet, RotateCcw
} from 'lucide-react';
import { useTransaksiStore } from '@/store/transaksiStore';
import { formatRupiah, formatTanggal } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useIsMobile } from '@/lib/useIsMobile';
import { useRouter } from 'next/navigation';

// ─── FAB expand actions ────────────────────────────────────────────────────────
const FAB_ACTIONS = [
  {
    label: 'Uang Masuk',
    href: '/penjualan/uang-masuk',
    bg: 'bg-emerald-500',
    icon: <ArrowDownLeft size={18} />,
  },
  {
    label: 'Penjualan',
    href: '/penjualan/faktur/baru',
    bg: 'bg-blue-500',
    icon: <Receipt size={18} />,
  },
];

// ─── Mobile Transaksi Screen ───────────────────────────────────────────────────
function MobileTransaksiScreen() {
  const { fakturList, uangMasukList } = useTransaksiStore();
  const [fabOpen, setFabOpen] = useState(false);
  const router = useRouter();

  const hasData = fakturList.length > 0 || uangMasukList.length > 0;

  return (
    <div
      className="min-h-screen bg-[#F5F5F5] relative"
      style={{ paddingBottom: 'calc(80px + var(--safe-bottom))' }}
    >
      {/* ── Empty state ──────────────────────────────────────────────────── */}
      {!hasData && (
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-8 text-center">
          {/* Illustration */}
          <div className="w-28 h-28 mb-6 rounded-3xl bg-slate-100 flex items-center justify-center">
            <ArrowDownLeft size={48} className="text-slate-300" />
          </div>
          <h2 className="text-[17px] font-semibold text-slate-800 mb-2">
            Tambahkan Transaksi Pertama Anda
          </h2>
          <p className="text-[13px] text-slate-500 leading-relaxed">
            Kelola semua transaksi penjualan, pembelian, dan uang masuk dari sini.
          </p>
        </div>
      )}

      {/* ── Data list ─────────────────────────────────────────────────────── */}
      {hasData && (
        <div className="pt-2">
          {/* Group faktur by date */}
          {fakturList.length > 0 && (
            <div className="mb-4">
              <p className="px-4 py-2 text-[11px] font-semibold text-slate-500 uppercase tracking-wider bg-[#F5F5F5]">
                Faktur Penjualan
              </p>
              <div className="mobile-card mx-4">
                {fakturList.slice(0, 10).map((faktur, i) => (
                  <Link key={faktur.id} href={`/penjualan/faktur`}>
                    <div className={cn('mobile-list-item', i === fakturList.length - 1 && 'border-b-0')}>
                      <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                        <Receipt size={18} className="text-emerald-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[14px] font-medium text-slate-800 truncate">{faktur.namaPihak}</p>
                        <p className="text-[12px] text-slate-500">{faktur.noFaktur} · {formatTanggal(faktur.tanggal)}</p>
                      </div>
                      <p className="text-[14px] font-semibold text-emerald-600 flex-shrink-0">
                        {formatRupiah(faktur.jumlahTotal)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── FAB overlay background ─────────────────────────────────────────── */}
      <AnimatePresence>
        {fabOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px]"
            onClick={() => setFabOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* ── FAB action buttons (expand) ───────────────────────────────────── */}
      <AnimatePresence>
        {fabOpen && (
          <div
            className="fixed z-50 flex gap-4 items-end"
            style={{
              bottom: 'calc(76px + var(--safe-bottom))',
              left: '50%',
              transform: 'translateX(-50%)',
            }}
          >
            {FAB_ACTIONS.map((action, i) => (
              <motion.div
                key={action.label}
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.8 }}
                transition={{ duration: 0.2, delay: i * 0.06 }}
              >
                <Link href={action.href} onClick={() => setFabOpen(false)}>
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className={cn(
                        'w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl shadow-black/20',
                        action.bg
                      )}
                    >
                      {action.icon}
                    </div>
                    <span className="text-[11px] font-semibold text-white bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-sm whitespace-nowrap">
                      {action.label}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* ── Center FAB ─────────────────────────────────────────────────────── */}
      <motion.button
        whileTap={{ scale: 0.92 }}
        onClick={() => setFabOpen((v) => !v)}
        aria-label="Tambah transaksi"
        className="fixed z-50 w-14 h-14 rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-300 flex items-center justify-center"
        style={{
          bottom: 'calc(72px + var(--safe-bottom))',
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      >
        <motion.div animate={{ rotate: fabOpen ? 45 : 0 }} transition={{ duration: 0.2 }}>
          <Plus size={26} strokeWidth={2.5} />
        </motion.div>
      </motion.button>
    </div>
  );
}

// ─── Desktop fallback view (minimal, redirects to penjualan) ──────────────────
function DesktopTransaksiView() {
  const { fakturList } = useTransaksiStore();
  return (
    <div className="space-y-4 max-w-screen-xl">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-xl font-semibold text-slate-800">Transaksi</h1>
        <div className="flex gap-2">
          <Link href="/penjualan/faktur/baru">
            <button className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-white bg-emerald-500 rounded-xl hover:bg-emerald-600 transition-all">
              <Plus size={14} /> Tambah Penjualan
            </button>
          </Link>
          <Link href="/pembelian/tagihan/baru">
            <button className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-white bg-blue-500 rounded-xl hover:bg-blue-600 transition-all">
              <Plus size={14} /> Tambah Pembelian
            </button>
          </Link>
        </div>
      </div>
      {fakturList.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 py-16 flex flex-col items-center gap-3 text-center px-6">
          <ArrowDownLeft size={32} className="text-slate-300" />
          <p className="text-slate-600 font-medium">Belum ada transaksi</p>
          <p className="text-sm text-slate-400">Gunakan tombol di atas untuk menambahkan transaksi pertama Anda</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          {fakturList.map((f) => (
            <Link key={f.id} href="/penjualan/faktur">
              <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-50 hover:bg-slate-50 transition-colors last:border-b-0">
                <Receipt size={16} className="text-emerald-500 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-800">{f.namaPihak}</p>
                  <p className="text-xs text-slate-400">{f.noFaktur}</p>
                </div>
                <p className="text-sm font-semibold text-emerald-600">{formatRupiah(f.jumlahTotal)}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function TransaksiPage() {
  const isMobile = useIsMobile();
  if (isMobile) return <MobileTransaksiScreen />;
  return <DesktopTransaksiView />;
}
