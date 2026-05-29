'use client';
import { ShoppingCart } from 'lucide-react';
import { EmptyState } from '@/components/ui/EmptyState';
export default function PembelianPage() {
  return (
    <div className="space-y-4 max-w-screen-xl">
      <h1 className="text-xl font-semibold text-slate-800">Pembelian</h1>
      <div className="bg-white rounded-xl border border-slate-200">
        <EmptyState icon={<ShoppingCart size={28} />} title="Belum Ada Pembelian" description="Transaksi pembelian akan muncul di sini." />
      </div>
    </div>
  );
}
