'use client';
import Link from 'next/link';
import { ChevronRight, Minus, Plus } from 'lucide-react';
import { useFeatureToggleStore } from '@/store/featureToggleStore';
import { ToggleSwitch } from '@/components/ui/ToggleSwitch';
import type { FeatureToggles } from '@/types';

type BooleanFeatureKey = {
  [K in keyof FeatureToggles]: FeatureToggles[K] extends boolean ? K : never;
}[keyof FeatureToggles];

interface ToggleItem {
  key: BooleanFeatureKey;
  label: string;
}

export default function FiturInventarisPage() {
  const store = useFeatureToggleStore();
  const { setToggle, presisiDesimal } = store;

  const toggleItems: ToggleItem[] = [
    { key: 'pindaiBarcode', label: 'Aktifkan Pindai Barcode' },
    { key: 'unggahGambarBarang', label: 'Unggah Gambar Barang' },
    { key: 'hargaGrosir', label: 'Harga Grosir' },
    { key: 'mrp', label: 'MRP' },
    { key: 'lokasiBarang', label: 'Lokasi Barang' },
    { key: 'hargaPerPelanggan', label: 'Harga Barang per Pelanggan' },
    { key: 'dialogPeringatanStok', label: 'Dialog Peringatan Stok Rendah' },
    { key: 'satuanDefault', label: 'Satuan Default' },
  ];

  return (
    <div className="space-y-4">
      {/* Nav Card */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        {[
          { label: 'Kelola Kategori Barang', href: '#' },
          { label: 'Kelola Satuan Barang', href: '#' },
        ].map((item, i) => (
          <Link
            key={i}
            href={item.href}
            className="flex items-center justify-between px-4 py-3 hover:bg-slate-50 transition-colors border-b last:border-0 border-slate-100"
          >
            <span className="text-sm text-slate-700">{item.label}</span>
            <ChevronRight size={16} className="text-slate-400" />
          </Link>
        ))}
      </div>

      {/* Toggle Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Harga & Inventaris</h2>
        <div className="space-y-4">
          {toggleItems.map((t, i) => (
            <div key={t.key} className={i > 0 ? 'border-t border-slate-100 pt-4' : ''}>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-700">{t.label}</p>
                <ToggleSwitch
                  value={store[t.key] as boolean}
                  onChange={(v) => setToggle(t.key, v)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Presisi Desimal */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Presisi Desimal</h2>
        <p className="text-sm text-slate-600 mb-3">Jumlah (Hingga Tempat Desimal)</p>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setToggle('presisiDesimal', Math.max(0, presisiDesimal - 1))}
            className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
          >
            <Minus size={14} className="text-slate-600" />
          </button>
          <span className="text-lg font-bold text-slate-800 w-8 text-center">{presisiDesimal}</span>
          <button
            onClick={() => setToggle('presisiDesimal', Math.min(4, presisiDesimal + 1))}
            className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
          >
            <Plus size={14} className="text-slate-600" />
          </button>
        </div>
      </div>
    </div>
  );
}
