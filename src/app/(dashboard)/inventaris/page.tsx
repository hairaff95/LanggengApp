'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Plus, Upload, Search, Package } from 'lucide-react';
import { useInventarisStore } from '@/store/inventarisStore';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { formatRupiah } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/lib/useIsMobile';

type TabFilter = 'semua' | 'produk' | 'layanan';

export default function InventarisPage() {
  const { barangList } = useInventarisStore();
  const [activeTab, setActiveTab] = useState<TabFilter>('semua');
  const [search, setSearch] = useState('');
  const isMobile = useIsMobile();

  const filtered = barangList.filter((b) => {
    const matchTab = activeTab === 'semua' || b.jenis === activeTab;
    const matchSearch = b.namaBarang.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  return (
    <div className="space-y-4 max-w-screen-xl px-4 pt-4 lg:p-0">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-xl font-semibold text-slate-800">
          Inventaris {barangList.length > 0 && `(${barangList.length})`}
        </h1>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" leftIcon={<Upload size={14} />} className="hidden sm:inline-flex">
            Impor Barang
          </Button>
          <Link href="/inventaris/tambah">
            <Button size="sm" leftIcon={<Plus size={14} />}>
              Tambah Barang
            </Button>
          </Link>
        </div>
      </div>

      {barangList.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200">
          <EmptyState
            icon={<Package size={28} />}
            title="Tambahkan Barang Pertama Anda"
            description="Kelola produk dan layanan bisnis Anda dengan mudah."
            action={
              <Link href="/inventaris/tambah">
                <Button size="sm" leftIcon={<Plus size={14} />}>Tambah Barang</Button>
              </Link>
            }
          />
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-3">
            <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
              {(['semua', 'produk', 'layanan'] as TabFilter[]).map((tab) => (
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
            <div className="flex items-center gap-2 flex-1 px-3 py-1.5 border border-slate-200 rounded-lg bg-slate-50">
              <Search size={15} className="text-slate-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Cari nama barang..."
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
                  <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">Nama Barang</th>
                  <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">Kategori</th>
                  <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">Jenis</th>
                  <th className="text-right text-xs font-semibold text-slate-500 px-4 py-3">Stok</th>
                  <th className="text-right text-xs font-semibold text-slate-500 px-4 py-3">Harga Jual</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((barang) => (
                  <tr key={barang.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Package size={16} className="text-slate-400" />
                        </div>
                        <span className="font-medium text-sm text-slate-800">{barang.namaBarang}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-500">{barang.kategori}</td>
                    <td className="px-4 py-3">
                      <span className={cn(
                        'text-xs px-2 py-0.5 rounded-full font-medium',
                        barang.jenis === 'produk' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                      )}>
                        {barang.jenis === 'produk' ? 'Produk' : 'Layanan'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className={cn(
                        'text-sm font-semibold',
                        barang.peringatanStokRendah && barang.batasStokRendah && barang.stokBerjalan <= barang.batasStokRendah
                          ? 'text-red-500'
                          : 'text-slate-700'
                      )}>
                        {barang.stokBerjalan} {barang.satuanUkur}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-semibold text-slate-700">
                      {formatRupiah(barang.hargaJual)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden divide-y divide-slate-100">
            {filtered.map((barang) => (
              <div key={barang.id} className="flex items-center gap-3 p-4">
                <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Package size={18} className="text-slate-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-800 text-sm truncate">{barang.namaBarang}</p>
                  <p className="text-xs text-slate-500">{barang.kategori} • {barang.stokBerjalan} {barang.satuanUkur}</p>
                </div>
                <p className="text-sm font-semibold text-slate-700">{formatRupiah(barang.hargaJual)}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mobile FAB */}
      {isMobile && (
        <Link href="/inventaris/tambah">
          <button
            aria-label="Tambah Barang"
            className="fixed z-40 w-14 h-14 rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-300 flex items-center justify-center mobile-tap"
            style={{ bottom: 'calc(76px + var(--safe-bottom))', right: '20px' }}
          >
            <Plus size={26} strokeWidth={2.5} />
          </button>
        </Link>
      )}
    </div>
  );
}
