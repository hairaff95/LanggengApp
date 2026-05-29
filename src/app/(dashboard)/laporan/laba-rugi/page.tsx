'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Calendar, Printer, Download, ChevronDown, ChevronRight, TrendingUp, TrendingDown } from 'lucide-react';
import { cn, formatRupiah } from '@/lib/utils';
import { useTransaksiStore } from '@/store/transaksiStore';
import { useAkunStore } from '@/store/akunStore';

// ─── Toggle Switch ─────────────────────────────────────────────────────────────
function ToggleSwitch({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      className={cn(
        'relative w-11 h-6 rounded-full transition-all duration-200',
        value ? 'bg-emerald-500' : 'bg-slate-200'
      )}
    >
      <span
        className={cn(
          'absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200',
          value ? 'translate-x-5' : 'translate-x-0'
        )}
      />
    </button>
  );
}

// ─── Ledger Row ────────────────────────────────────────────────────────────────
function LedgerRow({
  label,
  value,
  sign,
  bold,
  doubleUnderline,
  hasChevron,
  indent = false,
  highlight,
}: {
  label: string;
  value: number;
  sign?: '+' | '-';
  bold?: boolean;
  doubleUnderline?: boolean;
  hasChevron?: boolean;
  indent?: boolean;
  highlight?: 'green' | 'red' | 'separator';
}) {
  if (highlight === 'separator') {
    return (
      <div className="flex items-center justify-between py-3 border-y border-slate-200 bg-slate-50 px-4">
        <span className={cn('text-sm font-bold text-slate-800', indent && 'pl-4')}>{label}</span>
        <span className="text-sm font-bold text-slate-800">{formatRupiah(value)}</span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex items-center justify-between py-3 px-4 hover:bg-slate-50 transition-colors',
        doubleUnderline && 'border-b-4 border-double border-slate-300',
      )}
    >
      <div className="flex items-center gap-2">
        {sign && (
          <span className={cn(
            'text-xs font-bold w-5 h-5 rounded flex items-center justify-center flex-shrink-0',
            sign === '+' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-600'
          )}>
            {sign}
          </span>
        )}
        <span className={cn(
          'text-sm',
          bold ? 'font-bold text-slate-800' : 'font-medium text-slate-600',
          indent && !sign && 'pl-6',
        )}>
          {label}
        </span>
        {hasChevron && <ChevronRight size={13} className="text-slate-400" />}
      </div>
      <span className={cn(
        'text-sm',
        bold ? 'font-bold text-slate-800' : 'text-slate-700',
        highlight === 'green' && 'text-emerald-600 font-bold',
        highlight === 'red' && 'text-red-500 font-bold',
      )}>
        {formatRupiah(value)}
      </span>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function LabaRugiPage() {
  const [berbasisStok, setBerbasisStok] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [dateFilter] = useState('Bulan Ini');

  // In a real app, pull from stores; we use 0 for empty state
  const penjualanBersih = 0;
  const hpp = 0;
  const labaKotor = penjualanBersih - hpp;
  const pemasukanLainnya = 0;
  const pengeluaranLain = 0;
  const labaBersih = labaKotor + pemasukanLainnya - pengeluaranLain;

  // Stock-based extras
  const pembelianBersih = 0;
  const penambahanStok = 0;
  const penguranganStok = 0;
  const stokAwal = 0;
  const stokAkhir = 0;

  return (
    <div className="space-y-4 max-w-screen-lg">
      {/* ─── Header Bar ─────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/laporan">
          <button className="flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-800 transition-colors">
            <ArrowLeft size={16} />
            <span>Laporan Laba Rugi</span>
          </button>
        </Link>

        <div className="flex-1" />

        {/* Date Filter */}
        <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:border-slate-300 hover:bg-slate-50 transition-all duration-150">
          <Calendar size={15} />
          {dateFilter}
          <ChevronDown size={13} />
        </button>

        {/* Print PDF */}
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:border-slate-300 hover:bg-slate-50 transition-all duration-150"
        >
          <Printer size={15} />
          Cetak PDF
        </button>

        {/* Download Excel split button */}
        <div className="relative flex items-center">
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-white bg-emerald-500 hover:bg-emerald-600 transition-all duration-150 rounded-l-lg">
            <Download size={15} />
            Unduh Excel
          </button>
          <button
            onClick={() => setExportOpen(!exportOpen)}
            className={cn(
              'flex items-center px-2 py-1.5 text-white transition-all duration-150 rounded-r-lg border-l border-emerald-400',
              exportOpen ? 'bg-emerald-700' : 'bg-emerald-500 hover:bg-emerald-600'
            )}
          >
            <ChevronDown size={14} />
          </button>
          {exportOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setExportOpen(false)} />
              <div className="absolute right-0 top-full mt-1 w-36 bg-white border border-slate-200 rounded-xl shadow-lg z-50 overflow-hidden">
                {['Excel (.xlsx)', 'CSV (.csv)', 'PDF (.pdf)'].map((f) => (
                  <button key={f} className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                    {f}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* ─── Stock-Based Toggle Card ──────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-slate-200 px-4 py-3 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-800">Tampilkan Laba Berbasis Stok</p>
          <p className="text-xs text-slate-400 mt-0.5">
            Hitung laba berdasarkan pergerakan stok barang
          </p>
        </div>
        <ToggleSwitch value={berbasisStok} onChange={setBerbasisStok} />
      </div>

      {/* ─── Ledger Report ───────────────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        {/* Report Header */}
        <div className="p-5 border-b border-slate-100 text-center">
          <h1 className="text-lg font-bold text-slate-800">Laporan Laba Rugi</h1>
          <p className="text-sm text-slate-400 mt-0.5">langgeng • {dateFilter} 2026</p>
        </div>

        {/* Rows */}
        <div className="divide-y divide-slate-100">
          {/* Penjualan Bersih */}
          <LedgerRow label="Penjualan Bersih" value={penjualanBersih} sign="+" />

          {!berbasisStok ? (
            <>
              {/* Standard View */}
              <LedgerRow label="Harga Pokok Penjualan" value={hpp} sign="-" />
              <LedgerRow label="Laba Kotor" value={labaKotor} highlight="separator" bold />
              <LedgerRow label="Pemasukan Bersih Lainnya" value={pemasukanLainnya} sign="+" hasChevron />
              <LedgerRow label="Pengeluaran Selanjutnya" value={pengeluaranLain} sign="-" hasChevron />
              <LedgerRow
                label="Laba Bersih"
                value={labaBersih}
                bold
                doubleUnderline
                highlight={labaBersih >= 0 ? 'green' : 'red'}
              />
            </>
          ) : (
            <>
              {/* Stock-Based View */}
              <LedgerRow label="Pembelian Bersih" value={pembelianBersih} sign="-" />
              <LedgerRow label="Penambahan Stok" value={penambahanStok} sign="-" indent />
              <LedgerRow label="Pengurangan Stok" value={penguranganStok} sign="+" indent />
              <LedgerRow label="Stok Awal" value={stokAwal} sign="-" indent />
              <LedgerRow label="Stok Akhir" value={stokAkhir} sign="+" indent />
              <LedgerRow label="Laba Kotor" value={labaKotor} highlight="separator" bold />
              <LedgerRow label="Pemasukan Bersih Lainnya" value={pemasukanLainnya} sign="+" hasChevron />
              <LedgerRow label="Pengeluaran Selanjutnya" value={pengeluaranLain} sign="-" hasChevron />
              <LedgerRow
                label="Laba Bersih"
                value={labaBersih}
                bold
                doubleUnderline
                highlight={labaBersih >= 0 ? 'green' : 'red'}
              />
            </>
          )}
        </div>

        {/* Summary Footer */}
        <div className="p-5 bg-slate-50 border-t border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {labaBersih >= 0
                ? <TrendingUp size={18} className="text-emerald-500" />
                : <TrendingDown size={18} className="text-red-500" />}
              <span className="text-sm font-semibold text-slate-700">
                {labaBersih >= 0 ? 'Bisnis Anda Untung' : 'Bisnis Anda Rugi'}
              </span>
            </div>
            <p className={cn(
              'text-xl font-bold',
              labaBersih >= 0 ? 'text-emerald-600' : 'text-red-500'
            )}>
              {formatRupiah(Math.abs(labaBersih))}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
