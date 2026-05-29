'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Plus, Trash2, ChevronDown, Camera } from 'lucide-react';
import { usePihakStore } from '@/store/pihakStore';
import { useInventarisStore } from '@/store/inventarisStore';
import { useAkunStore } from '@/store/akunStore';
import { formatRupiah, generateId, hitungJumlahItem, toISODate } from '@/lib/utils';
import { toast } from '@/components/ui/Toast';
import { cn } from '@/lib/utils';

interface LineItem {
  id: string;
  barangId: string;
  namaBarang: string;
  kuantitas: number;
  tarif: number;
  diskon: number;
  tipeDiskon: 'persen' | 'rupiah';
  jumlah: number;
}

const METODE_OPTIONS = [
  { value: 'cash', label: 'Cash / Tunai' },
  { value: 'transfer', label: 'Transfer Bank' },
  { value: 'ewallet', label: 'E-Wallet' },
];

export default function BuatTagihanPembelianPage() {
  const router = useRouter();
  const { pihakList } = usePihakStore();
  const { barangList } = useInventarisStore();
  const { akunList } = useAkunStore();
  const [loading, setLoading] = useState(false);
  const today = new Date().toISOString().split('T')[0];

  const [meta, setMeta] = useState({
    pihakId: '',
    noTagihan: `PB-${String(Date.now()).slice(-4)}`,
    tanggal: today,
    metodePembayaran: 'cash',
    catatan: '',
  });

  const [items, setItems] = useState<LineItem[]>([
    { id: generateId(), barangId: '', namaBarang: '', kuantitas: 1, tarif: 0, diskon: 0, tipeDiskon: 'rupiah', jumlah: 0 },
  ]);

  // Auto-recalculate each row
  useEffect(() => {
    setItems((prev) =>
      prev.map((item) => ({
        ...item,
        jumlah: hitungJumlahItem(item.kuantitas, item.tarif, item.diskon, item.tipeDiskon),
      }))
    );
  }, []);

  const updateItem = (id: string, field: keyof LineItem, value: string | number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const updated = { ...item, [field]: value };
        updated.jumlah = hitungJumlahItem(updated.kuantitas, updated.tarif, updated.diskon, updated.tipeDiskon);
        return updated;
      })
    );
  };

  const selectBarang = (itemId: string, barangId: string) => {
    const b = barangList.find((b) => b.id === barangId);
    if (!b) return;
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item;
        const updated = { ...item, barangId, namaBarang: b.namaBarang, tarif: b.hargaBeli };
        updated.jumlah = hitungJumlahItem(updated.kuantitas, updated.tarif, updated.diskon, updated.tipeDiskon);
        return updated;
      })
    );
  };

  const addRow = () =>
    setItems((prev) => [
      ...prev,
      { id: generateId(), barangId: '', namaBarang: '', kuantitas: 1, tarif: 0, diskon: 0, tipeDiskon: 'rupiah', jumlah: 0 },
    ]);

  const removeRow = (id: string) =>
    setItems((prev) => prev.filter((item) => item.id !== id));

  const subTotal = items.reduce((sum, i) => sum + i.kuantitas * i.tarif, 0);
  const diskonTotal = items.reduce((sum, i) => {
    const sub = i.kuantitas * i.tarif;
    return sum + (i.tipeDiskon === 'persen' ? (sub * i.diskon) / 100 : i.diskon);
  }, 0);
  const jumlahTotal = Math.max(0, subTotal - diskonTotal);

  const handleSimpan = async () => {
    const validItems = items.filter((i) => i.namaBarang);
    if (!validItems.length) { toast.error('Tambahkan minimal satu item'); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    // TODO: persist to pembelianStore when created
    toast.success(`Tagihan ${meta.noTagihan} berhasil disimpan`);
    router.push('/pembelian/tagihan');
    setLoading(false);
  };

  const pemasokOptions = pihakList.filter((p) => p.jenis === 'pemasok');

  return (
    <div className="max-w-4xl px-4 pt-4 lg:p-0 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/pembelian/tagihan">
          <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
            <ArrowLeft size={18} className="text-slate-600" />
          </button>
        </Link>
        <h1 className="text-lg font-semibold text-slate-800">Buat Tagihan Pembelian</h1>
      </div>

      <div className="space-y-4">
        {/* Metadata */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Pilih Pihak */}
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1.5">Pilih Pihak (Pemasok)</label>
              <div className="relative">
                <select
                  value={meta.pihakId}
                  onChange={(e) => setMeta((m) => ({ ...m, pihakId: e.target.value }))}
                  className="w-full appearance-none px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150 bg-white"
                >
                  <option value="">Pilih Pihak...</option>
                  {pemasokOptions.map((p) => (
                    <option key={p.id} value={p.id}>{p.namaLengkap}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>
            {/* Status Badge */}
            <div className="flex items-center">
              <span className="text-xs bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full font-medium">
                🛒 Pembelian Tunai
              </span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* No Tagihan */}
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1.5">No Tagihan</label>
              <input
                value={meta.noTagihan}
                onChange={(e) => setMeta((m) => ({ ...m, noTagihan: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150"
              />
            </div>
            {/* Tanggal Faktur */}
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1.5">Tanggal Faktur</label>
              <input
                type="date"
                value={meta.tanggal}
                onChange={(e) => setMeta((m) => ({ ...m, tanggal: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150"
              />
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <h2 className="font-semibold text-slate-800 mb-3 text-sm">Item Penagihan</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-100">
                  {['No. Urut', 'Nama', 'Kuantitas', 'Tarif', 'Diskon (% / Rp)', 'Jumlah', ''].map((col) => (
                    <th key={col} className="text-left text-xs font-semibold text-slate-500 px-2 py-2">{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {items.map((item, idx) => (
                  <tr key={item.id}>
                    <td className="px-2 py-2 text-sm text-slate-400 w-10">{idx + 1}</td>
                    <td className="px-2 py-2 min-w-[200px]">
                      <select
                        className="w-full text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 transition-colors duration-150"
                        value={item.barangId}
                        onChange={(e) => selectBarang(item.id, e.target.value)}
                      >
                        <option value="">Pilih barang...</option>
                        {barangList.map((b) => (
                          <option key={b.id} value={b.id}>{b.namaBarang}</option>
                        ))}
                      </select>
                      {!item.barangId && (
                        <input
                          type="text"
                          placeholder="atau ketik manual..."
                          value={item.namaBarang}
                          onChange={(e) => updateItem(item.id, 'namaBarang', e.target.value)}
                          className="w-full mt-1 text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 transition-colors duration-150"
                        />
                      )}
                    </td>
                    <td className="px-2 py-2 w-24">
                      <input
                        type="number"
                        min="0"
                        value={item.kuantitas}
                        onChange={(e) => updateItem(item.id, 'kuantitas', parseFloat(e.target.value) || 0)}
                        className="w-full text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 transition-colors duration-150 text-right"
                      />
                    </td>
                    <td className="px-2 py-2 w-32">
                      <input
                        type="number"
                        min="0"
                        value={item.tarif}
                        onChange={(e) => updateItem(item.id, 'tarif', parseFloat(e.target.value) || 0)}
                        className="w-full text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 transition-colors duration-150 text-right"
                      />
                    </td>
                    <td className="px-2 py-2 w-28">
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          min="0"
                          value={item.diskon}
                          onChange={(e) => updateItem(item.id, 'diskon', parseFloat(e.target.value) || 0)}
                          className="flex-1 text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 transition-colors duration-150 text-right"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateItem(item.id, 'tipeDiskon', item.tipeDiskon === 'persen' ? 'rupiah' : 'persen')
                          }
                          className="text-xs px-1.5 py-1.5 border border-slate-200 rounded-lg hover:border-emerald-400 transition-colors text-slate-500 whitespace-nowrap"
                        >
                          {item.tipeDiskon === 'persen' ? '%' : 'Rp'}
                        </button>
                      </div>
                    </td>
                    <td className="px-2 py-2 w-28 text-right text-sm font-semibold text-slate-700">
                      {formatRupiah(item.jumlah)}
                    </td>
                    <td className="px-2 py-2 w-8">
                      {items.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeRow(item.id)}
                          className="p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            type="button"
            onClick={addRow}
            className="mt-3 flex items-center gap-1.5 text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors"
          >
            <Plus size={14} /> Tambah Item Penagihan
          </button>
        </div>

        {/* Bottom: Notes + Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Catatan + Lampiran */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1.5">Catatan / Keterangan</label>
              <textarea
                rows={3}
                value={meta.catatan}
                onChange={(e) => setMeta((m) => ({ ...m, catatan: e.target.value }))}
                placeholder="Catatan opsional..."
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150 resize-none placeholder:text-slate-400"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1.5">Lampiran</label>
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 flex flex-col items-center gap-2 hover:border-emerald-300 transition-colors cursor-pointer">
                <Camera size={20} className="text-slate-400" />
                <span className="text-xs text-slate-400">Klik untuk unggah bukti</span>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-slate-50 rounded-xl p-4 space-y-3">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Sub Total</span>
                <span className="font-medium">{formatRupiah(subTotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Diskon Total</span>
                <span className="font-medium text-red-500">- {formatRupiah(diskonTotal)}</span>
              </div>
              <div className="border-t border-slate-200 pt-2 flex justify-between">
                <span className="font-bold text-slate-800">Jumlah Total</span>
                <span className="font-bold text-lg text-slate-800">{formatRupiah(jumlahTotal)}</span>
              </div>
            </div>
            {/* Metode Pembayaran */}
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1.5">Metode Pembayaran</label>
              <div className="relative">
                <select
                  value={meta.metodePembayaran}
                  onChange={(e) => setMeta((m) => ({ ...m, metodePembayaran: e.target.value }))}
                  className="w-full appearance-none px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150 bg-white"
                >
                  {METODE_OPTIONS.map((m) => (
                    <option key={m.value} value={m.value}>{m.label}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="fixed bottom-0 lg:relative left-0 right-0 bg-white border-t border-slate-200 p-4 z-20">
          <div className="flex gap-3 justify-end max-w-4xl mx-auto">
            <Link href="/pembelian/tagihan">
              <button className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                Batal
              </button>
            </Link>
            <button
              onClick={handleSimpan}
              disabled={loading}
              className="px-5 py-2 text-sm font-semibold text-white bg-emerald-500 rounded-lg hover:bg-emerald-600 transition-colors disabled:opacity-60 flex items-center gap-2"
            >
              {loading && (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              )}
              Simpan Tagihan Pembelian
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
