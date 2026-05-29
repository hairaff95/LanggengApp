'use client';
import Link from 'next/link';
import { Wrench } from 'lucide-react';
const SUB_MENU = [
  { label: 'Kartu Bisnis', href: '/alat-bisnis/kartu-bisnis' },
  { label: 'Kartu Ucapan', href: '/alat-bisnis/kartu-ucapan' },
  { label: 'Pengingat', href: '/alat-bisnis/pengingat' },
  { label: 'Galeri Tagihan', href: '/alat-bisnis/galeri-tagihan' },
  { label: 'Catatan', href: '/alat-bisnis/catatan' },
  { label: 'Generator Barcode', href: '/alat-bisnis/barcode' },
];
export default function AlatBisnisSubPage() {
  const current = typeof window !== 'undefined' ? window.location.pathname : '';
  return (
    <div className="space-y-5 max-w-screen-xl">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {SUB_MENU.map((item) => (
          <Link key={item.href} href={item.href}>
            <span className="flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer whitespace-nowrap bg-white border border-slate-200 text-slate-600 hover:border-emerald-300">
              {item.label}
            </span>
          </Link>
        ))}
      </div>
      <div className="bg-white rounded-xl border border-slate-200 min-h-[400px] flex flex-col items-center justify-center text-center p-8">
        <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
          <Wrench size={28} className="text-slate-400" />
        </div>
        <h2 className="text-lg font-semibold text-slate-700 mb-2">Segera Hadir</h2>
        <p className="text-sm text-slate-400 max-w-sm">Fitur ini sedang dalam pengembangan.</p>
      </div>
    </div>
  );
}
