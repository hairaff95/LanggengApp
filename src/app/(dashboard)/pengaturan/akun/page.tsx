'use client';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { toast } from '@/components/ui/Toast';

export default function AkunSayaPage() {
  return (
    <div className="space-y-4">
      {/* Info Dasar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Informasi Dasar</h2>
        <div className="flex gap-4">
          <div className="flex-1 space-y-3">
            <Input label="Nama Anda" defaultValue="vler coyy" />
            <div className="flex gap-2">
              <div className="w-20">
                <Input label="Kode" defaultValue="+62" />
              </div>
              <div className="flex-1">
                <Input label="Nomor Telepon" placeholder="08xxxxxxxxxx" />
              </div>
            </div>
            <Input label="Email" defaultValue="vlercoyy95@gmail.com" disabled className="bg-slate-50" />
          </div>

          {/* Avatar */}
          <div className="hidden sm:flex flex-col items-center gap-2 flex-shrink-0">
            <div className="w-24 h-24 bg-violet-500 rounded-2xl flex items-center justify-center">
              <span className="text-4xl font-bold text-white">V</span>
            </div>
            <button className="text-xs text-red-500 hover:text-red-600 transition-colors">🗑️ Hapus</button>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
          <Button onClick={() => toast.success('Akun berhasil diperbarui')}>
            Perbarui Akun
          </Button>
          <button className="text-sm text-red-500 underline hover:text-red-600 transition-colors">
            Keluar dari Akun
          </button>
        </div>
      </div>

      {/* Tautkan Akun */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Akun Terhubung</h2>
        <div className="space-y-3">
          {/* Google */}
          <div className="flex items-center justify-between p-3 border border-slate-200 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-lg">🔵</div>
              <div>
                <p className="text-sm font-medium text-slate-800">Google</p>
                <p className="text-xs text-slate-400">vlercoyy95@gmail.com</p>
              </div>
            </div>
            <button className="text-xs bg-red-100 text-red-600 border border-red-200 px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors">
              🔗 Putuskan
            </button>
          </div>

          {/* Apple */}
          <div className="flex items-center justify-between p-3 border border-slate-200 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-lg">🍎</div>
              <div>
                <p className="text-sm font-medium text-slate-800">Apple</p>
                <p className="text-xs text-slate-400">Tidak Terhubung</p>
              </div>
            </div>
            <button className="text-xs bg-emerald-100 text-emerald-600 border border-emerald-200 px-3 py-1.5 rounded-lg hover:bg-emerald-50 transition-colors">
              🔗 Hubungkan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
