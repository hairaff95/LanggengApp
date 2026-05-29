'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Dropdown } from '@/components/ui/Dropdown';
import { toast } from '@/components/ui/Toast';
import { ChevronDown, AlertTriangle, Plus } from 'lucide-react';

export default function ProfilBisnisPage() {
  const [dangerOpen, setDangerOpen] = useState(false);

  return (
    <div className="space-y-4">
      {/* Info Dasar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Informasi Bisnis</h2>
        <div className="flex gap-4">
          <div className="flex-1 space-y-3">
            <Input label="Nama Bisnis" defaultValue="langgeng" />
            <Input label="Nomor Kontak Bisnis" placeholder="08xxxxxxxxxx" />
            <Input label="Email Bisnis" placeholder="bisnis@email.com" />
            <div className="grid grid-cols-2 gap-3">
              <Dropdown
                label="Kategori Bisnis"
                value="pribadi"
                onChange={() => {}}
                options={[
                  { value: 'pribadi', label: 'Pribadi' },
                  { value: 'perusahaan', label: 'Perusahaan' },
                  { value: 'ukm', label: 'UKM' },
                ]}
              />
              <Dropdown
                label="Jenis Bisnis"
                value="retailer"
                onChange={() => {}}
                options={[
                  { value: 'retailer', label: 'Retailer' },
                  { value: 'grosir', label: 'Grosir' },
                  { value: 'jasa', label: 'Jasa' },
                  { value: 'manufaktur', label: 'Manufaktur' },
                ]}
              />
            </div>
          </div>

          {/* Foto Bisnis */}
          <div className="hidden sm:flex flex-col items-center gap-2 flex-shrink-0">
            <div className="w-24 h-24 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center gap-1 hover:border-emerald-400 cursor-pointer transition-colors">
              <span className="text-2xl">🏬</span>
              <span className="text-xs text-slate-400">Unggah Foto</span>
            </div>
          </div>
        </div>
      </div>

      {/* Alamat */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Alamat</h2>
        <textarea
          rows={3}
          placeholder="Masukkan alamat bisnis..."
          className="w-full px-3 py-2 text-sm text-slate-800 bg-white rounded-lg border border-slate-200 outline-none placeholder:text-slate-400 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 resize-none"
        />
      </div>

      {/* Rekening Bank */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Keuangan</h2>
        <button className="flex items-center gap-2 text-sm text-emerald-600 font-medium hover:text-emerald-700 transition-colors">
          <Plus size={14} /> Tambah Rekening Bank
        </button>
      </div>

      <Button onClick={() => toast.success('Detail bisnis berhasil disimpan')}>Simpan Detail</Button>

      {/* Danger Zone */}
      <div className="border border-red-200 rounded-xl overflow-hidden">
        <button
          onClick={() => setDangerOpen(!dangerOpen)}
          className="w-full flex items-center justify-between p-4 text-red-600 hover:bg-red-50 transition-colors"
        >
          <div className="flex items-center gap-2">
            <AlertTriangle size={16} />
            <span className="font-medium text-sm">⚠️ Zona Berbahaya</span>
          </div>
          <ChevronDown size={16} className={dangerOpen ? 'rotate-180' : ''} />
        </button>
        {dangerOpen && (
          <div className="p-4 border-t border-red-200 bg-red-50">
            <p className="text-sm text-slate-600 mb-3">Tindakan ini tidak dapat dibatalkan.</p>
            <button className="px-4 py-2 border border-red-500 text-red-600 rounded-lg text-sm font-medium hover:bg-red-500 hover:text-white transition-all">
              Hapus Semua Data
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
