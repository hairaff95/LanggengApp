'use client';
import { useFeatureToggleStore } from '@/store/featureToggleStore';
import { ToggleSwitch } from '@/components/ui/ToggleSwitch';

export default function FiturPihakPage() {
  const store = useFeatureToggleStore();
  const { setToggle, unggahGambarPihak, kategoriPihak } = store;

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Fitur Pihak</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-700">Kategori Pihak</p>
              <p className="text-xs text-slate-400">Kelompokkan kontak ke dalam kategori</p>
            </div>
            <ToggleSwitch value={kategoriPihak} onChange={(v) => setToggle('kategoriPihak', v)} />
          </div>
          <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-700">Unggah Gambar Pihak</p>
              <p className="text-xs text-slate-400">Tampilkan opsi foto pada form tambah pihak</p>
            </div>
            <ToggleSwitch value={unggahGambarPihak} onChange={(v) => setToggle('unggahGambarPihak', v)} />
          </div>
        </div>
      </div>
    </div>
  );
}
