'use client';
import { useState } from 'react';
import { Plus, Upload, Search, Users, ChevronRight } from 'lucide-react';
import { usePihakStore } from '@/store/pihakStore';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { TambahPihakModal } from '@/components/features/pihak/TambahPihakModal';
import { formatRupiah, getInisial } from '@/lib/utils';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { useIsMobile } from '@/lib/useIsMobile';

type TabFilter = 'semua' | 'pelanggan' | 'pemasok';

export default function PihakPage() {
  const { pihakList } = usePihakStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabFilter>('semua');
  const [search, setSearch] = useState('');

  const filtered = pihakList.filter((p) => {
    const matchTab = activeTab === 'semua' || p.jenis === activeTab;
    const matchSearch = p.namaLengkap.toLowerCase().includes(search.toLowerCase()) ||
      (p.nomorTelepon || '').includes(search);
    return matchTab && matchSearch;
  });

  const isMobile = useIsMobile();

  return (
    <div className="space-y-4 max-w-screen-xl px-4 pt-4 lg:p-0">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-xl font-semibold text-slate-800">
          Pihak {pihakList.length > 0 && `(${pihakList.length})`}
        </h1>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" leftIcon={<Upload size={14} />} className="hidden sm:inline-flex">
            Impor Pihak
          </Button>
          <Button size="sm" leftIcon={<Plus size={14} />} onClick={() => setModalOpen(true)}>
            Tambah Pihak Baru
          </Button>
        </div>
      </div>

      {/* Empty State */}
      {pihakList.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200">
          <EmptyState
            icon={<Users size={28} />}
            title="Tambahkan Pihak Pertama Anda"
            description="Klik tombol tambah pihak baru dan kelola piutang & hutang dengan mereka."
            action={
              <>
                <Button size="sm" leftIcon={<Plus size={14} />} onClick={() => setModalOpen(true)}>
                  Tambah Pihak Baru
                </Button>
                <Button variant="outline" size="sm" leftIcon={<Upload size={14} />}>
                  Impor Pihak
                </Button>
              </>
            }
          />
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          {/* Filters */}
          <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-3">
            {/* Tab Filters */}
            <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
              {(['semua', 'pelanggan', 'pemasok'] as TabFilter[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    'px-3 py-1 rounded-md text-xs font-medium capitalize transition-all',
                    activeTab === tab ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                  )}
                >
                  {tab === 'semua' ? 'Semua' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="flex items-center gap-2 flex-1 px-3 py-1.5 border border-slate-200 rounded-lg bg-slate-50">
              <Search size={15} className="text-slate-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Cari nama atau nomor telepon..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">Nama</th>
                  <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">Jenis</th>
                  <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">Nomor Telepon</th>
                  <th className="text-right text-xs font-semibold text-slate-500 px-4 py-3">Saldo</th>
                  <th className="text-xs font-semibold text-slate-500 px-4 py-3">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((pihak) => (
                  <tr key={pihak.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-bold text-emerald-700">{getInisial(pihak.namaLengkap)}</span>
                        </div>
                        <Link href={`/pihak/${pihak.id}`} className="font-medium text-slate-800 text-sm hover:text-emerald-600 transition-colors">
                          {pihak.namaLengkap}
                        </Link>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn(
                        'text-xs px-2 py-0.5 rounded-full font-medium',
                        pihak.jenis === 'pelanggan'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-blue-100 text-blue-700'
                      )}>
                        {pihak.jenis === 'pelanggan' ? 'Pelanggan' : 'Pemasok'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">{pihak.nomorTelepon || '-'}</td>
                    <td className="px-4 py-3 text-right">
                      <div>
                        <p className={cn(
                          'text-sm font-semibold',
                          pihak.statusSaldo === 'terima' ? 'text-emerald-600' : 'text-red-500'
                        )}>
                          {formatRupiah(pihak.saldoBerjalan)}
                        </p>
                        <p className="text-xs text-slate-400">
                          {pihak.statusSaldo === 'terima' ? 'Piutang' : 'Hutang'}
                        </p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <Link href={`/pihak/${pihak.id}`}>
                        <button className="text-xs text-emerald-600 hover:text-emerald-700 font-medium">
                          Detail
                        </button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List */}
          <div className="md:hidden divide-y divide-slate-100">
            {filtered.map((pihak) => (
              <Link key={pihak.id} href={`/pihak/${pihak.id}`}>
                <div className="flex items-center gap-3 p-4 hover:bg-slate-50 transition-colors">
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-emerald-700">{getInisial(pihak.namaLengkap)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-800 text-sm truncate">{pihak.namaLengkap}</p>
                    <p className="text-xs text-slate-500">{pihak.nomorTelepon || '-'}</p>
                  </div>
                  <div className="text-right">
                    <p className={cn(
                      'text-sm font-semibold',
                      pihak.statusSaldo === 'terima' ? 'text-emerald-600' : 'text-red-500'
                    )}>
                      {formatRupiah(pihak.saldoBerjalan)}
                    </p>
                    <p className="text-xs text-slate-400">
                      {pihak.statusSaldo === 'terima' ? 'Piutang' : 'Hutang'}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-sm text-slate-400">Tidak ada pihak yang ditemukan</p>
            </div>
          )}
        </div>
      )}

      {/* Modal */}
      <TambahPihakModal open={modalOpen} onClose={() => setModalOpen(false)} />

      {/* Mobile FAB */}
      {isMobile && (
        <button
          onClick={() => setModalOpen(true)}
          aria-label="Tambah Pihak Baru"
          className="fixed z-40 w-14 h-14 rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-300 flex items-center justify-center mobile-tap"
          style={{ bottom: 'calc(76px + var(--safe-bottom))', right: '20px' }}
        >
          <Plus size={26} strokeWidth={2.5} />
        </button>
      )}
    </div>
  );
}
