'use client';
import { useState } from 'react';
import { Plus, Lock, X, Shield, UserCheck, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Staf {
  id: string;
  nama: string;
  peran: string;
  status: 'Diterima' | 'Menunggu' | 'Ditolak';
  tanggalBergabung: string;
  isOwner?: boolean;
}

const MOCK_STAF: Staf[] = [
  {
    id: 'owner',
    nama: 'vler coyy',
    peran: 'Admin',
    status: 'Diterima',
    tanggalBergabung: '25 Mei 2026',
    isOwner: true,
  },
];

const STATUS_STYLE: Record<Staf['status'], string> = {
  Diterima: 'bg-green-50 text-green-600',
  Menunggu: 'bg-amber-50 text-amber-600',
  Ditolak: 'bg-red-50 text-red-600',
};

const PERAN_STYLE: Record<string, string> = {
  Admin: 'bg-violet-100 text-violet-700',
  Kasir: 'bg-blue-100 text-blue-700',
  Gudang: 'bg-amber-100 text-amber-700',
};

export default function KelolaStafPage() {
  const [stafList] = useState<Staf[]>(MOCK_STAF);
  const [bannerOpen, setBannerOpen] = useState(true);

  return (
    <div className="space-y-4 max-w-screen-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h1 className="text-xl font-semibold text-slate-800">
          Kelola Staf ({stafList.length})
        </h1>
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-emerald-500 rounded-lg hover:bg-emerald-600 transition-colors w-fit">
          <Plus size={16} /> Tambah Staf Baru
        </button>
      </div>

      {/* Info Banner */}
      {bannerOpen && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-4">
          <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <Users size={18} className="text-blue-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-blue-800">Multi Pengguna</p>
            <p className="text-sm text-blue-600 mt-0.5 leading-relaxed">
              Tambahkan staf bisnis Anda untuk mengelola bisnis bersama-sama. Anda dapat menyesuaikan peran &amp; izin akses mereka sesuai kebutuhan.
            </p>
          </div>
          <button
            onClick={() => setBannerOpen(false)}
            className="text-sm font-medium text-blue-500 hover:text-blue-700 transition-colors flex-shrink-0 flex items-center gap-1 ml-2"
          >
            <X size={14} /> Tutup
          </button>
        </div>
      )}

      {/* Staff Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                {['Nama Staf', 'Peran', 'Status', 'Tanggal Bergabung', 'Aksi'].map((col) => (
                  <th key={col} className="text-left text-xs font-semibold text-slate-500 px-4 py-3">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {stafList.map((staf) => (
                <tr key={staf.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-violet-500 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                        {staf.nama.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{staf.nama}</p>
                        {staf.isOwner && (
                          <p className="text-xs text-slate-400 flex items-center gap-1">
                            <Shield size={10} /> Pemilik Akun
                          </p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={cn(
                        'text-xs font-semibold px-2.5 py-1 rounded-full',
                        PERAN_STYLE[staf.peran] || 'bg-slate-100 text-slate-600'
                      )}
                    >
                      {staf.peran}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={cn(
                        'text-xs font-semibold px-2.5 py-1 rounded-full',
                        STATUS_STYLE[staf.status]
                      )}
                    >
                      {staf.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-500">{staf.tanggalBergabung}</td>
                  <td className="px-4 py-4">
                    {staf.isOwner ? (
                      <div className="flex items-center gap-2 text-slate-400">
                        <Lock size={15} />
                        <span className="text-xs">Tidak dapat dihapus</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button className="text-xs text-emerald-600 hover:text-emerald-700 font-medium transition-colors">
                          Edit
                        </button>
                        <button className="text-xs text-red-500 hover:text-red-600 font-medium transition-colors">
                          Hapus
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-slate-100">
          {stafList.map((staf) => (
            <div key={staf.id} className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-violet-500 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                {staf.nama.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-800 text-sm">{staf.nama}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', PERAN_STYLE[staf.peran] || 'bg-slate-100 text-slate-600')}>
                    {staf.peran}
                  </span>
                  <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', STATUS_STYLE[staf.status])}>
                    {staf.status}
                  </span>
                </div>
              </div>
              {staf.isOwner && <Lock size={16} className="text-slate-300 flex-shrink-0" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
