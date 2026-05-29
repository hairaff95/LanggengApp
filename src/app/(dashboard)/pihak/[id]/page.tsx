'use client';
import { use } from 'react';
import Link from 'next/link';
import { ArrowLeft, Phone, MapPin, FileText } from 'lucide-react';
import { usePihakStore } from '@/store/pihakStore';
import { formatRupiah, formatTanggal, getInisial } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export default function PihakDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { pihakList } = usePihakStore();
  const pihak = pihakList.find((p) => p.id === id);

  if (!pihak) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <p className="text-slate-500 mb-4">Pihak tidak ditemukan</p>
        <Link href="/pihak"><Button variant="outline">Kembali ke Pihak</Button></Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl px-4 pt-4 lg:p-0 space-y-4">
      <div className="flex items-center gap-3">
        <Link href="/pihak">
          <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
            <ArrowLeft size={18} className="text-slate-600" />
          </button>
        </Link>
        <h1 className="text-lg font-semibold text-slate-800">Detail Pihak</h1>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center flex-shrink-0">
            <span className="text-xl font-bold text-emerald-700">{getInisial(pihak.namaLengkap)}</span>
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-slate-800">{pihak.namaLengkap}</h2>
            <span className={cn(
              'text-xs px-2 py-0.5 rounded-full font-medium inline-block mt-1',
              pihak.jenis === 'pelanggan' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
            )}>
              {pihak.jenis === 'pelanggan' ? 'Pelanggan' : 'Pemasok'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-slate-100">
          {pihak.nomorTelepon && (
            <div className="flex items-center gap-2">
              <Phone size={14} className="text-slate-400" />
              <span className="text-sm text-slate-600">{pihak.nomorTelepon}</span>
            </div>
          )}
          {pihak.alamat && (
            <div className="flex items-start gap-2">
              <MapPin size={14} className="text-slate-400 mt-0.5" />
              <span className="text-sm text-slate-600">{pihak.alamat}</span>
            </div>
          )}
        </div>
      </div>

      <div className={cn(
        'rounded-xl border p-5',
        pihak.statusSaldo === 'terima' ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'
      )}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-600">
              {pihak.statusSaldo === 'terima' ? 'Total Piutang' : 'Total Hutang'}
            </p>
            <p className={cn(
              'text-2xl font-bold mt-0.5',
              pihak.statusSaldo === 'terima' ? 'text-emerald-700' : 'text-red-600'
            )}>
              {formatRupiah(pihak.saldoBerjalan)}
            </p>
            <p className="text-xs text-slate-400 mt-1">Per {formatTanggal(pihak.perTanggal)}</p>
          </div>
          <FileText size={40} className={cn(pihak.statusSaldo === 'terima' ? 'text-emerald-200' : 'text-red-200')} />
        </div>
      </div>
    </div>
  );
}
