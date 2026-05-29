'use client';
import { CreditCard } from 'lucide-react';
import { EmptyState } from '@/components/ui/EmptyState';
export default function LanggananPage() {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <CreditCard size={24} className="text-emerald-500" />
          <h1 className="text-lg font-semibold text-slate-800">Langganan</h1>
        </div>
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
          <p className="text-sm font-semibold text-emerald-800">Paket Gratis</p>
          <p className="text-xs text-emerald-600 mt-1">Nikmati fitur dasar LanggengApp tanpa biaya</p>
        </div>
      </div>
    </div>
  );
}
