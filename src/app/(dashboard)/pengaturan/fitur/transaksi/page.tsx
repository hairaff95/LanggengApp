'use client';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { useFeatureToggleStore } from '@/store/featureToggleStore';
import { ToggleSwitch } from '@/components/ui/ToggleSwitch';
import { Input } from '@/components/ui/Input';
import type { FeatureToggles } from '@/types';

type BooleanFeatureKey = {
  [K in keyof FeatureToggles]: FeatureToggles[K] extends boolean ? K : never;
}[keyof FeatureToggles];

type StringFeatureKey = {
  [K in keyof FeatureToggles]: FeatureToggles[K] extends string ? K : never;
}[keyof FeatureToggles];

export default function FiturTransaksiPage() {
  const store = useFeatureToggleStore();
  const {
    penjualanTunaiDefault, pengingatJatuhTempo, pemasukanLain,
    awalanTransaksi, awalanPenjualan, awalanReturPenjualan,
    awalanUangMasuk, awalanPenawaran, setToggle,
  } = store;

  const toggleItems: { key: BooleanFeatureKey; label: string; value: boolean }[] = [
    { key: 'penjualanTunaiDefault', label: 'Atur Penjualan Tunai sebagai Default', value: penjualanTunaiDefault },
    { key: 'pengingatJatuhTempo', label: 'Aktifkan Pengingat Tanggal Jatuh Tempo', value: pengingatJatuhTempo },
    { key: 'pemasukanLain', label: 'Aktifkan Transaksi Pemasukan Lainnya', value: pemasukanLain },
  ];

  const awalanItems: { key: StringFeatureKey; label: string; value: string }[] = [
    { key: 'awalanPenjualan', label: 'Awalan Penjualan', value: awalanPenjualan },
    { key: 'awalanReturPenjualan', label: 'Awalan Retur Penjualan', value: awalanReturPenjualan },
    { key: 'awalanUangMasuk', label: 'Awalan Uang Masuk', value: awalanUangMasuk },
    { key: 'awalanPenawaran', label: 'Awalan Penawaran', value: awalanPenawaran },
  ];

  return (
    <div className="space-y-4">
      {/* Toggle Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Pengaturan Transaksi</h2>
        <div className="space-y-4">
          {toggleItems.map((t, i) => (
            <div key={t.key} className={i > 0 ? 'border-t border-slate-100 pt-4' : ''}>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-700">{t.label}</p>
                <ToggleSwitch
                  value={t.value}
                  onChange={(v) => setToggle(t.key, v)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Nav Card */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        {[
          { label: 'Kelola Kategori Pemasukan', href: '#' },
          { label: 'Kelola Kategori Pengeluaran', href: '#' },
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

      {/* Awalan Transaksi */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Awalan Transaksi</h2>
          <ToggleSwitch
            value={awalanTransaksi}
            onChange={(v) => setToggle('awalanTransaksi', v)}
          />
        </div>

        {awalanTransaksi && (
          <div className="space-y-3">
            {awalanItems.map((item) => (
              <Input
                key={item.key}
                label={item.label}
                value={item.value}
                maxLength={5}
                onChange={(e) => setToggle(item.key, e.target.value.toUpperCase())}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
