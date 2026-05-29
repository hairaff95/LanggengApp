'use client';
import { usePreferencesStore } from '@/store/preferencesStore';
import { ToggleSwitch } from '@/components/ui/ToggleSwitch';
import { Button } from '@/components/ui/Button';
import { Dropdown } from '@/components/ui/Dropdown';
import { toast } from '@/components/ui/Toast';
import { cn } from '@/lib/utils';
import type { Tema } from '@/types';

const temaOptions: { key: Tema; label: string; preview: string }[] = [
  {
    key: 'terang',
    label: 'Terang',
    preview: 'bg-white border-slate-200',
  },
  {
    key: 'klasik',
    label: 'Klasik',
    preview: 'bg-[#1E3A5F] border-[#1E3A5F]',
  },
  {
    key: 'gelap',
    label: 'Gelap',
    preview: 'bg-slate-900 border-slate-800',
  },
];

export default function PengaturanUmumPage() {
  const {
    tema, setTema,
    bahasa, setBahasa,
    modeprivasi, kunciAplikasi,
    setPreferences,
  } = usePreferencesStore();

  const handleSave = () => {
    toast.success('Pengaturan berhasil disimpan');
  };

  return (
    <div className="space-y-4">
      {/* Theme Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Tampilan</h2>
        <div className="grid grid-cols-3 gap-3">
          {temaOptions.map((t) => (
            <button
              key={t.key}
              onClick={() => setTema(t.key)}
              className={cn(
                'relative rounded-xl border-2 overflow-hidden h-24 transition-all',
                tema === t.key ? 'border-emerald-500' : 'border-slate-200 hover:border-slate-300'
              )}
            >
              {/* Preview */}
              <div className={cn('h-full flex', t.preview.includes('1E3A5F') ? 'bg-[#1E3A5F]' : t.preview.includes('slate-900') ? 'bg-slate-900' : 'bg-white')}>
                <div className={cn('w-8 h-full', t.key === 'terang' ? 'bg-white border-r border-slate-200' : t.key === 'klasik' ? 'bg-[#1E3A5F]' : 'bg-slate-950')} />
                <div className={cn('flex-1', t.key === 'terang' ? 'bg-slate-50' : t.key === 'klasik' ? 'bg-slate-100' : 'bg-slate-800')} />
              </div>

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 bg-black/20 py-1 text-center">
                <span className="text-xs font-medium text-white">{t.label}</span>
              </div>

              {/* Active checkmark */}
              {tema === t.key && (
                <div className="absolute top-2 right-2 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Language */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Bahasa</h2>
        <Dropdown
          value={bahasa}
          onChange={(v) => setBahasa(v as 'id' | 'en')}
          options={[
            { value: 'id', label: '🇮🇩 Indonesian' },
            { value: 'en', label: '🇺🇸 English' },
          ]}
        />
      </div>

      {/* Currency */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Mata Uang</h2>
        <div className="grid grid-cols-2 gap-3">
          <Dropdown
            label="Mata Uang"
            value="IDR"
            onChange={() => {}}
            options={[
              { value: 'IDR', label: 'Rp — Rupiah' },
              { value: 'USD', label: '$ — Dollar' },
            ]}
          />
          <Dropdown
            label="Posisi"
            value="mulai"
            onChange={() => {}}
            options={[
              { value: 'mulai', label: 'Mulai (Rp 100)' },
              { value: 'akhir', label: 'Akhir (100 Rp)' },
            ]}
          />
        </div>
      </div>

      {/* Calendar & Time */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Kalender & Waktu</h2>
        <div className="grid grid-cols-2 gap-3">
          <Dropdown
            label="Format Tanggal"
            value="DD MMM YYYY"
            onChange={() => {}}
            options={[
              { value: 'DD MMM YYYY', label: '25 Mei 2026' },
              { value: 'DD/MM/YYYY', label: '25/05/2026' },
              { value: 'MM/DD/YYYY', label: '05/25/2026' },
            ]}
          />
          <Dropdown
            label="Format Waktu"
            value="24h"
            onChange={() => {}}
            options={[
              { value: '24h', label: '24 Jam (14:00)' },
              { value: '12h', label: '12 Jam (2:00 PM)' },
            ]}
          />
        </div>
        <p className="text-xs text-slate-400 mt-2">Preview: 25 Mei 2026 | 14:20</p>
      </div>

      {/* Format Angka */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Format Angka</h2>
        <Dropdown
          label="Pemisah Ribuan & Desimal"
          value="id"
          onChange={() => {}}
          options={[
            { value: 'id', label: '1.000.000,00 (Indonesia)' },
            { value: 'en', label: '1,000,000.00 (English)' },
          ]}
        />
      </div>

      {/* Security */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Keamanan & Privasi</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-700">Mode Privasi</p>
              <p className="text-xs text-slate-400">Sembunyikan nominal di beranda</p>
            </div>
            <ToggleSwitch
              value={modeprivasi}
              onChange={(v) => setPreferences({ modeprivasi: v })}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-700">Kunci Aplikasi</p>
              <p className="text-xs text-slate-400">Lock screen setelah idle</p>
            </div>
            <ToggleSwitch
              value={kunciAplikasi}
              onChange={(v) => setPreferences({ kunciAplikasi: v })}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <Button onClick={handleSave}>Simpan Pengaturan</Button>
      </div>
    </div>
  );
}
