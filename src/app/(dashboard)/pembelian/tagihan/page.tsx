'use client';
import Link from 'next/link';
import { Plus, Receipt } from 'lucide-react';
import { EmptyState } from '@/components/ui/EmptyState';

export default function TagihanPembelianPage() {
  return (
    <div className="space-y-4 max-w-screen-xl">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-slate-800">Faktur Pembelian</h1>
        <Link href="/pembelian/tagihan/baru">
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-emerald-500 rounded-lg hover:bg-emerald-600 transition-colors">
            <Plus size={16} /> Buat Tagihan Baru
          </button>
        </Link>
      </div>
      <div className="bg-white rounded-xl border border-slate-200">
        <EmptyState
          icon={<Receipt size={28} />}
          title="Belum Ada Tagihan Pembelian"
          description="Catat semua pembelian bisnis Anda di sini."
          action={
            <Link href="/pembelian/tagihan/baru">
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-emerald-500 rounded-lg hover:bg-emerald-600 transition-colors">
                <Plus size={14} /> Buat Tagihan Baru
              </button>
            </Link>
          }
        />
      </div>
    </div>
  );
}
