'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Trash2, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { usePihakStore } from '@/store/pihakStore';
import { useInventarisStore } from '@/store/inventarisStore';
import { formatRupiah, generateId, hitungJumlahItem } from '@/lib/utils';
import { toast } from '@/components/ui/Toast';

interface LineItem {
  id: string;
  namaBarang: string;
  kuantitas: number;
  tarif: number;
  jumlah: number;
}

export default function BuatReturPenjualanPage() {
  const router = useRouter();
  const { pihakList } = usePihakStore();
  const { barangList } = useInventarisStore();
  const [loading, setLoading] = useState(false);
  const today = new Date().toISOString().split('T')[0];
  const [meta, setMeta] = useState({ pihakId: '', noRetur: `RET-${String(Date.now()).slice(-4)}`, tanggal: today, alasan: '' });
  const [items, setItems] = useState<LineItem[]>([
    { id: generateId(), namaBarang: '', kuantitas: 1, tarif: 0, jumlah: 0 },
  ]);

  const updateItem = (id: string, field: keyof LineItem, value: string | number) => {
    setItems((prev) => prev.map((item) => {
      if (item.id !== id) return item;
      const updated = { ...item, [field]: value };
      updated.jumlah = updated.kuantitas * updated.tarif;
      return updated;
    }));
  };

  const selectBarang = (itemId: string, namaBarang: string) => {
    const b = barangList.find((b) => b.namaBarang === namaBarang);
    setItems((prev) => prev.map((item) => {
      if (item.id !== itemId) return item;
      return { ...item, namaBarang, tarif: b?.hargaJual || 0, jumlah: item.kuantitas * (b?.hargaJual || 0) };
    }));
  };

  const jumlahTotal = items.reduce((sum, i) => sum + i.jumlah, 0);

  const handleSimpan = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    toast.success(`Retur ${meta.noRetur} berhasil dicatat`);
    router.push('/penjualan/retur');
    setLoading(false);
  };

  const pelangganOptions = pihakList.filter((p) => p.jenis === 'pelanggan');

  return (
    <div className="max-w-4xl px-4 pt-4 lg:p-0 space-y-4">
      <div className="flex items-center gap-3">
        <Link href="/penjualan/retur">
          <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors"><ArrowLeft size={18} className="text-slate-600" /></button>
        </Link>
        <h1 className="text-lg font-semibold text-slate-800">Buat Retur Penjualan</h1>
        <span className="text-xs bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full font-medium">🔄 Retur Penjualan</span>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium text-slate-600 block mb-1.5">Pilih Pelanggan</label>
            <select value={meta.pihakId} onChange={(e) => setMeta((m) => ({ ...m, pihakId: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150">
              <option value="">Pilih pelanggan...</option>
              {pelangganOptions.map((p) => <option key={p.id} value={p.id}>{p.namaLengkap}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600 block mb-1.5">Tanggal</label>
            <input type="date" value={meta.tanggal} onChange={(e) => setMeta((m) => ({ ...m, tanggal: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150" />
          </div>
        </div>
        <div>
          <label className="text-xs font-medium text-slate-600 block mb-1.5">No. Retur</label>
          <input value={meta.noRetur} onChange={(e) => setMeta((m) => ({ ...m, noRetur: e.target.value }))}
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150" />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-600 block mb-1.5">Alasan Retur</label>
          <textarea rows={2} value={meta.alasan} onChange={(e) => setMeta((m) => ({ ...m, alasan: e.target.value }))}
            placeholder="Jelaskan alasan retur..."
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150 resize-none" />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h2 className="font-semibold text-slate-800 mb-3 text-sm">Barang yang Diretur</h2>
        <div className="space-y-2">
          {items.map((item, idx) => (
            <div key={item.id} className="grid grid-cols-12 gap-2 items-center">
              <span className="col-span-1 text-sm text-slate-400 text-center">{idx + 1}</span>
              <select className="col-span-5 text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500"
                value={item.namaBarang} onChange={(e) => selectBarang(item.id, e.target.value)}>
                <option value="">Pilih barang...</option>
                {barangList.map((b) => <option key={b.id} value={b.namaBarang}>{b.namaBarang}</option>)}
              </select>
              <input type="number" min="0" placeholder="Qty" value={item.kuantitas} onChange={(e) => updateItem(item.id, 'kuantitas', parseFloat(e.target.value) || 0)}
                className="col-span-2 text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 text-right" />
              <input type="number" min="0" placeholder="Tarif" value={item.tarif} onChange={(e) => updateItem(item.id, 'tarif', parseFloat(e.target.value) || 0)}
                className="col-span-2 text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 text-right" />
              <span className="col-span-1 text-sm font-semibold text-slate-700 text-right">{formatRupiah(item.jumlah)}</span>
              <div className="col-span-1 flex justify-center">
                {items.length > 1 && (
                  <button onClick={() => setItems((p) => p.filter((i) => i.id !== item.id))} className="p-1 text-red-400 hover:text-red-600 rounded transition-colors">
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        <button onClick={() => setItems((p) => [...p, { id: generateId(), namaBarang: '', kuantitas: 1, tarif: 0, jumlah: 0 }])}
          className="mt-3 flex items-center gap-1.5 text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
          <Plus size={14} /> Tambah Barang Retur
        </button>
      </div>

      <div className="bg-slate-50 rounded-xl p-4 flex justify-between items-center">
        <span className="font-bold text-slate-800">Jumlah Total Retur</span>
        <span className="font-bold text-lg text-red-500">{formatRupiah(jumlahTotal)}</span>
      </div>

      <div className="flex gap-3 justify-end">
        <Link href="/penjualan/retur"><button className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">Batal</button></Link>
        <button onClick={handleSimpan} disabled={loading}
          className="px-5 py-2 text-sm font-semibold text-white bg-amber-500 rounded-lg hover:bg-amber-600 transition-colors disabled:opacity-60 flex items-center gap-2">
          {loading && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
          Simpan Retur
        </button>
      </div>
    </div>
  );
}
