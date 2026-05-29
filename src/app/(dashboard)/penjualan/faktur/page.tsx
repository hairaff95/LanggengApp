'use client';
import Link from 'next/link';
import { Plus, FileText } from 'lucide-react';
import { useTransaksiStore } from '@/store/transaksiStore';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { formatRupiah, formatTanggalPendek } from '@/lib/utils';
import { cn } from '@/lib/utils';

export default function FakturPenjualanPage() {
  const { fakturList } = useTransaksiStore();

  return (
    <div className="space-y-4 max-w-screen-xl">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-xl font-semibold text-slate-800">
          Faktur Penjualan {fakturList.length > 0 && `(${fakturList.length})`}
        </h1>
        <Link href="/penjualan/faktur/baru">
          <Button size="sm" leftIcon={<Plus size={14} />}>Buat Faktur</Button>
        </Link>
      </div>

      {fakturList.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200">
          <EmptyState
            icon={<FileText size={28} />}
            title="Belum Ada Faktur Penjualan"
            description="Buat faktur penjualan pertama Anda untuk mulai mencatat transaksi."
            action={
              <Link href="/penjualan/faktur/baru">
                <Button size="sm" leftIcon={<Plus size={14} />}>Buat Faktur</Button>
              </Link>
            }
          />
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">No Faktur</th>
                  <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">Pihak</th>
                  <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">Tanggal</th>
                  <th className="text-right text-xs font-semibold text-slate-500 px-4 py-3">Total</th>
                  <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {fakturList.map((faktur) => (
                  <tr key={faktur.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-emerald-600">{faktur.noFaktur}</td>
                    <td className="px-4 py-3 text-sm text-slate-700">{faktur.namaPihak}</td>
                    <td className="px-4 py-3 text-sm text-slate-500">{formatTanggalPendek(faktur.tanggal)}</td>
                    <td className="px-4 py-3 text-right text-sm font-semibold text-slate-800">{formatRupiah(faktur.jumlahTotal)}</td>
                    <td className="px-4 py-3">
                      <span className={cn(
                        'text-xs px-2 py-0.5 rounded-full font-medium',
                        faktur.status === 'lunas'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-700'
                      )}>
                        {faktur.status === 'lunas' ? 'Lunas' : 'Belum Lunas'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
