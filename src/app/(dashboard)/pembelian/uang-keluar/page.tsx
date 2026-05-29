'use client';
import Link from 'next/link';
import { Plus, ArrowUpRight } from 'lucide-react';
import { EmptyState } from '@/components/ui/EmptyState';

export default function UangKeluarPage() {
  return (
    <div className="space-y-4 max-w-screen-xl">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-slate-800">Uang Keluar</h1>
        <Link href="/pembelian/tagihan/baru">
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-emerald-500 rounded-lg hover:bg-emerald-600 transition-colors">
            <Plus size={16} /> Tambah Uang Keluar
          </button>
        </Link>
      </div>
      <div className="bg-white rounded-xl border border-slate-200">
        <EmptyState
          icon={<ArrowUpRight size={28} />}
          title="Belum Ada Uang Keluar"
          description="Catat pembayaran tagihan pembelian Anda di sini."
          action={
            <Link href="/pembelian/tagihan/baru">
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-emerald-500 rounded-lg hover:bg-emerald-600 transition-colors">
                <Plus size={14} /> Tambah Uang Keluar
              </button>
            </Link>
          }
        />
      </div>
    </div>
  );
}
