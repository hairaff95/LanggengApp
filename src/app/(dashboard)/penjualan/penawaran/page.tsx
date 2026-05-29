'use client';
import Link from 'next/link';
import { Plus, SendHorizontal } from 'lucide-react';
import { useTransaksiStore } from '@/store/transaksiStore';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { formatRupiah, formatTanggalPendek } from '@/lib/utils';
import { cn } from '@/lib/utils';

const statusLabel: Record<string, string> = {
  draft: 'Draft',
  terkirim: 'Terkirim',
  dikonversi: 'Dikonversi',
};
const statusColor: Record<string, string> = {
  draft: 'bg-slate-100 text-slate-600',
  terkirim: 'bg-blue-100 text-blue-700',
  dikonversi: 'bg-emerald-100 text-emerald-700',
};

export default function PenawaranPage() {
  const { penawaranList } = useTransaksiStore();

  return (
    <div className="space-y-4 max-w-screen-xl">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-xl font-semibold text-slate-800">
          Penawaran Harga {penawaranList.length > 0 && `(${penawaranList.length})`}
        </h1>
        <Link href="/penjualan/penawaran/baru">
          <Button size="sm" leftIcon={<Plus size={14} />}>Buat Penawaran</Button>
        </Link>
      </div>

      {penawaranList.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200">
          <EmptyState
            icon={<SendHorizontal size={28} />}
            title="Belum Ada Penawaran Harga"
            description="Buat penawaran harga untuk dikirim ke pelanggan Anda."
            action={
              <Link href="/penjualan/penawaran/baru">
                <Button size="sm" leftIcon={<Plus size={14} />}>Buat Penawaran</Button>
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
                  <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">No Penawaran</th>
                  <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">Pihak</th>
                  <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">Tanggal</th>
                  <th className="text-right text-xs font-semibold text-slate-500 px-4 py-3">Total</th>
                  <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {penawaranList.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 text-sm font-medium text-emerald-600">{p.noPenawaran}</td>
                    <td className="px-4 py-3 text-sm text-slate-700">{p.namaPihak}</td>
                    <td className="px-4 py-3 text-sm text-slate-500">{formatTanggalPendek(p.tanggal)}</td>
                    <td className="px-4 py-3 text-right text-sm font-semibold">{formatRupiah(p.jumlahTotal)}</td>
                    <td className="px-4 py-3">
                      <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', statusColor[p.statusPenawaran])}>
                        {statusLabel[p.statusPenawaran]}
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
