'use client';
import Link from 'next/link';
import { RotateCcw } from 'lucide-react';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';

export default function ReturPage() {
  return (
    <div className="space-y-4 max-w-screen-xl">
      <h1 className="text-xl font-semibold text-slate-800">Retur Penjualan</h1>
      <div className="bg-white rounded-xl border border-slate-200">
        <EmptyState
          icon={<RotateCcw size={28} />}
          title="Belum Ada Retur Penjualan"
          description="Daftar retur dari pelanggan akan muncul di sini."
        />
      </div>
    </div>
  );
}
