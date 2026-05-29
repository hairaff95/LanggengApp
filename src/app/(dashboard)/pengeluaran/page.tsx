'use client';
import { Wallet } from 'lucide-react';
import { EmptyState } from '@/components/ui/EmptyState';
export default function PengeluaranPage() {
  return (
    <div className="space-y-4 max-w-screen-xl">
      <h1 className="text-xl font-semibold text-slate-800">Pengeluaran</h1>
      <div className="bg-white rounded-xl border border-slate-200">
        <EmptyState icon={<Wallet size={28} />} title="Belum Ada Pengeluaran" description="Catat pengeluaran bisnis Anda di sini." />
      </div>
    </div>
  );
}
