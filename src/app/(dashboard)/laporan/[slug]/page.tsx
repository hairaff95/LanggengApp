'use client';
import Link from 'next/link';
import { use } from 'react';
import { FileText } from 'lucide-react';

const TITLES: Record<string, string> = {
  penjualan: 'Laporan Penjualan',
  pembelian: 'Laporan Pembelian',
  'laba-rugi': 'Laporan Laba Rugi',
  'kas-tunai': 'Laporan Kas Tunai',
  bank: 'Laporan Bank',
  'retur-penjualan': 'Laporan Retur Penjualan',
  'buku-harian': 'Buku Harian',
  'semua-transaksi': 'Semua Transaksi',
  pihak: 'Laporan Pihak',
  'semua-pihak': 'Laporan Semua Pihak',
  'detail-barang': 'Detail Barang',
  'daftar-barang': 'Daftar Barang',
  'stok-rendah': 'Ringkasan Stok Rendah',
  'jumlah-stok': 'Jumlah Stok',
  'pemasukan-pengeluaran': 'Pemasukan & Pengeluaran',
  'kategori-pengeluaran': 'Kategori Pengeluaran',
  'kategori-pemasukan': 'Kategori Pemasukan',
  diskon: 'Laporan Diskon',
};

export default function LaporanSubPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const title = TITLES[slug] || 'Laporan';

  return (
    <div className="space-y-4 max-w-screen-xl">
      <div className="flex items-center gap-3">
        <Link href="/laporan">
          <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors text-slate-600 text-sm font-medium flex items-center gap-2">
            ← Kembali
          </button>
        </Link>
        <h1 className="text-xl font-semibold text-slate-800">{title}</h1>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 min-h-[400px] flex flex-col items-center justify-center text-center p-8">
        <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
          <FileText size={28} className="text-slate-400" />
        </div>
        <h2 className="text-lg font-semibold text-slate-700 mb-2">{title}</h2>
        <p className="text-sm text-slate-400 max-w-sm">
          Data laporan ini akan tersedia setelah Anda menambahkan transaksi.
        </p>
        <Link href="/laporan">
          <button className="mt-5 text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
            ← Kembali ke Daftar Laporan
          </button>
        </Link>
      </div>
    </div>
  );
}
