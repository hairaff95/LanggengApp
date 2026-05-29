'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, FileText, Users, Package, TrendingUp, Wallet, Receipt, ShoppingCart, RotateCcw, BookOpen, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type Kategori = 'semua' | 'transaksi' | 'pihak' | 'inventaris' | 'pemasukan' | 'bisnis';

const laporanData = [
  // Transaksi
  { id: 'penjualan', nama: 'Penjualan', desc: 'Ringkasan semua transaksi penjualan', icon: <Receipt size={20} />, color: 'text-emerald-500', bg: 'bg-emerald-50', kategori: 'transaksi', href: '/laporan/penjualan' },
  { id: 'pembelian', nama: 'Pembelian', desc: 'Ringkasan semua transaksi pembelian', icon: <ShoppingCart size={20} />, color: 'text-blue-500', bg: 'bg-blue-50', kategori: 'transaksi', href: '/laporan/pembelian' },
  { id: 'retur-penjualan', nama: 'Retur Penjualan', desc: 'Daftar retur dari pelanggan', icon: <RotateCcw size={20} />, color: 'text-amber-500', bg: 'bg-amber-50', kategori: 'transaksi', href: '/laporan/retur-penjualan' },
  { id: 'buku-harian', nama: 'Buku Harian', desc: 'Catatan transaksi harian', icon: <BookOpen size={20} />, color: 'text-slate-500', bg: 'bg-slate-50', kategori: 'transaksi', href: '/laporan/buku-harian' },
  { id: 'semua-transaksi', nama: 'Semua Transaksi', desc: 'Seluruh aktivitas transaksi', icon: <FileText size={20} />, color: 'text-violet-500', bg: 'bg-violet-50', kategori: 'transaksi', href: '/laporan/semua-transaksi' },
  { id: 'laba-rugi', nama: 'Laba Rugi', desc: 'Laporan laba dan rugi bisnis', icon: <TrendingUp size={20} />, color: 'text-emerald-500', bg: 'bg-emerald-50', kategori: 'transaksi', href: '/laporan/laba-rugi' },
  // Pihak
  { id: 'laporan-pihak', nama: 'Laporan Pihak', desc: 'Detail piutang dan hutang per pihak', icon: <Users size={20} />, color: 'text-blue-500', bg: 'bg-blue-50', kategori: 'pihak', href: '/laporan/pihak' },
  { id: 'semua-pihak', nama: 'Laporan Semua Pihak', desc: 'Ringkasan semua pihak bisnis', icon: <Users size={20} />, color: 'text-indigo-500', bg: 'bg-indigo-50', kategori: 'pihak', href: '/laporan/semua-pihak' },
  // Inventaris
  { id: 'detail-barang', nama: 'Detail Barang', desc: 'Rincian stok setiap barang', icon: <Package size={20} />, color: 'text-emerald-500', bg: 'bg-emerald-50', kategori: 'inventaris', href: '/laporan/detail-barang' },
  { id: 'daftar-barang', nama: 'Daftar Barang', desc: 'Semua barang di inventaris', icon: <Package size={20} />, color: 'text-blue-500', bg: 'bg-blue-50', kategori: 'inventaris', href: '/laporan/daftar-barang' },
  { id: 'stok-rendah', nama: 'Ringkasan Stok Rendah', desc: 'Barang yang perlu restock', icon: <Package size={20} />, color: 'text-amber-500', bg: 'bg-amber-50', kategori: 'inventaris', href: '/laporan/stok-rendah' },
  { id: 'jumlah-stok', nama: 'Jumlah Stok', desc: 'Total jumlah stok per kategori', icon: <Package size={20} />, color: 'text-slate-500', bg: 'bg-slate-50', kategori: 'inventaris', href: '/laporan/jumlah-stok' },
  // Pemasukan Pengeluaran
  { id: 'pemasukan-pengeluaran', nama: 'Pemasukan & Pengeluaran', desc: 'Laporan arus kas lengkap', icon: <Wallet size={20} />, color: 'text-emerald-500', bg: 'bg-emerald-50', kategori: 'pemasukan', href: '/laporan/pemasukan-pengeluaran' },
  { id: 'kategori-pengeluaran', nama: 'Kategori Pengeluaran', desc: 'Breakdown pengeluaran per kategori', icon: <Wallet size={20} />, color: 'text-red-500', bg: 'bg-red-50', kategori: 'pemasukan', href: '/laporan/kategori-pengeluaran' },
  { id: 'kategori-pemasukan', nama: 'Kategori Pemasukan', desc: 'Breakdown pemasukan per kategori', icon: <Wallet size={20} />, color: 'text-blue-500', bg: 'bg-blue-50', kategori: 'pemasukan', href: '/laporan/kategori-pemasukan' },
  // Status Bisnis
  { id: 'kas-tunai', nama: 'Laporan Kas Tunai', desc: 'Posisi kas tunai saat ini', icon: <Wallet size={20} />, color: 'text-emerald-500', bg: 'bg-emerald-50', kategori: 'bisnis', href: '/laporan/kas-tunai' },
  { id: 'bank', nama: 'Laporan Bank', desc: 'Saldo di semua rekening bank', icon: <Wallet size={20} />, color: 'text-blue-500', bg: 'bg-blue-50', kategori: 'bisnis', href: '/laporan/bank' },
  { id: 'diskon', nama: 'Diskon', desc: 'Total diskon yang diberikan', icon: <TrendingUp size={20} />, color: 'text-amber-500', bg: 'bg-amber-50', kategori: 'bisnis', href: '/laporan/diskon' },
];

const tabsLabel: Record<Kategori, string> = {
  semua: 'Semua Laporan',
  transaksi: 'Transaksi',
  pihak: 'Pihak',
  inventaris: 'Inventaris',
  pemasukan: 'Pemasukan & Pengeluaran',
  bisnis: 'Status Bisnis',
};

export default function LaporanPage() {
  const [activeKat, setActiveKat] = useState<Kategori>('semua');
  const [search, setSearch] = useState('');
  const router = useRouter();

  const filtered = laporanData.filter((l) => {
    const matchKat = activeKat === 'semua' || l.kategori === activeKat;
    const matchSearch = l.nama.toLowerCase().includes(search.toLowerCase());
    return matchKat && matchSearch;
  });

  return (
    <div className="space-y-5 max-w-screen-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Jelajahi Berbagai Laporan</h1>
          <p className="text-sm text-slate-400 mt-0.5">Analisis bisnis Anda dengan berbagai laporan</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-lg bg-white w-full sm:w-64">
          <Search size={15} className="text-slate-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="Cari laporan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {(Object.keys(tabsLabel) as Kategori[]).map((kat) => (
          <button
            key={kat}
            onClick={() => setActiveKat(kat)}
            className={cn(
              'flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all',
              activeKat === kat
                ? 'bg-emerald-500 text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-emerald-300'
            )}
          >
            {tabsLabel[kat]}
          </button>
        ))}
      </div>

      {/* Grid Laporan — each card is a Link */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map((laporan) => (
          <Link key={laporan.id} href={laporan.href}>
            <div className="relative bg-white rounded-xl border border-slate-200 p-4 hover:border-emerald-400 hover:shadow-md transition-all text-left group cursor-pointer overflow-hidden">
              <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center mb-3', laporan.bg)}>
                <span className={laporan.color}>{laporan.icon}</span>
              </div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-800 group-hover:text-emerald-600 transition-colors">
                    {laporan.nama}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{laporan.desc}</p>
                </div>
                <ChevronRight size={14} className="text-slate-300 group-hover:text-emerald-400 flex-shrink-0 mt-0.5 transition-colors" />
              </div>
              {/* Hover reveal link */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-y-1 group-hover:translate-y-0">
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full whitespace-nowrap">
                  Lihat Laporan →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-400 text-sm">Tidak ada laporan yang cocok</p>
        </div>
      )}
    </div>
  );
}
