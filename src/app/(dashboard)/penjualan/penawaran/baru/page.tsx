'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Trash2, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import { usePihakStore } from '@/store/pihakStore';
import { useInventarisStore } from '@/store/inventarisStore';
import { useTransaksiStore } from '@/store/transaksiStore';
import { useAkunStore } from '@/store/akunStore';
import { useFeatureToggleStore } from '@/store/featureToggleStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Dropdown } from '@/components/ui/Dropdown';
import { toast } from '@/components/ui/Toast';
import { formatRupiah, generateNomor, hitungJumlahItem } from '@/lib/utils';
import type { ItemFaktur } from '@/types';

export default function BuatPenawaranPage() {
  const router = useRouter();
  const { pihakList } = usePihakStore();
  const { barangList } = useInventarisStore();
  const { addPenawaran, penawaranList } = useTransaksiStore();
  const { awalanPenawaran } = useFeatureToggleStore();
  const [loading, setLoading] = useState(false);
  const [pihakId, setPihakId] = useState('');
  const [noPenawaran, setNoPenawaran] = useState(() => generateNomor(awalanPenawaran, penawaranList.map((p) => p.noPenawaran)));
  const [tanggal, setTanggal] = useState(new Date().toISOString().split('T')[0]);
  const [items, setItems] = useState<ItemFaktur[]>([{ barangId: '', namaBarang: '', kuantitas: 1, tarif: 0, diskon: 0, tipeDiskon: 'rupiah', jumlah: 0 }]);
  const [catatan, setCatatan] = useState('');

  const updateItem = (idx: number, key: keyof ItemFaktur, value: string | number) => {
    setItems((prev) => {
      const next = [...prev];
      const updated = { ...next[idx], [key]: value };
      updated.jumlah = hitungJumlahItem(Number(updated.kuantitas), Number(updated.tarif), Number(updated.diskon), updated.tipeDiskon);
      next[idx] = updated;
      return next;
    });
  };

  const selectBarang = (idx: number, barangId: string) => {
    const barang = barangList.find((b) => b.id === barangId);
    if (barang) {
      setItems((prev) => {
        const next = [...prev];
        next[idx] = { ...next[idx], barangId, namaBarang: barang.namaBarang, tarif: barang.hargaJual, jumlah: hitungJumlahItem(next[idx].kuantitas, barang.hargaJual, next[idx].diskon, next[idx].tipeDiskon) };
        return next;
      });
    }
  };

  const subTotal = items.reduce((s, i) => s + i.kuantitas * i.tarif, 0);
  const diskonTotal = items.reduce((s, i) => {
    const sub = i.kuantitas * i.tarif;
    return s + (i.tipeDiskon === 'persen' ? sub * i.diskon / 100 : i.diskon);
  }, 0);
  const jumlahTotal = Math.max(0, subTotal - diskonTotal);

  const handleSimpan = async () => {
    if (!pihakId) { toast.error('Pilih pihak terlebih dahulu'); return; }
    if (items.length === 0 || !items[0].namaBarang) { toast.error('Tambahkan minimal 1 item'); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    const pihak = pihakList.find((p) => p.id === pihakId);
    addPenawaran({ noPenawaran, pihakId, namaPihak: pihak?.namaLengkap || '', tanggal, items, subTotal, diskonTotal, jumlahTotal, metodePembayaran: 'cash', catatan, statusPenawaran: 'draft' });
    toast.success(`Penawaran ${noPenawaran} berhasil dibuat`);
    router.push('/penjualan/penawaran');
    setLoading(false);
  };

  const pihakOptions = pihakList.map((p) => ({ value: p.id, label: p.namaLengkap }));

  return (
    <div className="max-w-4xl px-4 pt-4 lg:p-0 space-y-4">
      <div className="flex items-center gap-3">
        <Link href="/penjualan/penawaran">
          <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
            <ArrowLeft size={18} className="text-slate-600" />
          </button>
        </Link>
        <h1 className="text-lg font-semibold text-slate-800">Buat Penawaran Harga</h1>
      </div>

      {/* Metadata */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Dropdown label="Pilih Pihak" value={pihakId} onChange={setPihakId} options={pihakOptions} placeholder="Pilih pelanggan..." />
          <div />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="No Penawaran" value={noPenawaran} onChange={(e) => setNoPenawaran(e.target.value)} />
          <Input type="date" label="Tanggal" value={tanggal} onChange={(e) => setTanggal(e.target.value)} />
        </div>
      </div>

      {/* Items */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h2 className="font-semibold text-slate-800 mb-3 text-sm">Item Penawaran</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-100">
                {['No', 'Nama Barang', 'Qty', 'Tarif', 'Diskon', 'Jumlah', ''].map((col) => (
                  <th key={col} className="text-left text-xs font-semibold text-slate-500 px-2 py-2">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((item, idx) => (
                <tr key={idx}>
                  <td className="px-2 py-2 text-sm text-slate-400 w-8">{idx + 1}</td>
                  <td className="px-2 py-2 min-w-[180px]">
                    <select
                      className="w-full text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500"
                      value={item.barangId}
                      onChange={(e) => selectBarang(idx, e.target.value)}
                    >
                      <option value="">Pilih barang...</option>
                      {barangList.map((b) => <option key={b.id} value={b.id}>{b.namaBarang}</option>)}
                    </select>
                  </td>
                  <td className="px-2 py-2 w-16">
                    <input type="number" min="0" className="w-full text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 text-right" value={item.kuantitas} onChange={(e) => updateItem(idx, 'kuantitas', parseFloat(e.target.value) || 0)} />
                  </td>
                  <td className="px-2 py-2 w-28">
                    <input type="number" min="0" className="w-full text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 text-right" value={item.tarif} onChange={(e) => updateItem(idx, 'tarif', parseFloat(e.target.value) || 0)} />
                  </td>
                  <td className="px-2 py-2 w-20">
                    <input type="number" min="0" className="w-full text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 text-right" value={item.diskon} onChange={(e) => updateItem(idx, 'diskon', parseFloat(e.target.value) || 0)} />
                  </td>
                  <td className="px-2 py-2 w-24 text-right text-sm font-semibold text-slate-700">{formatRupiah(item.jumlah)}</td>
                  <td className="px-2 py-2">
                    {items.length > 1 && (
                      <button onClick={() => setItems((p) => p.filter((_, i) => i !== idx))} className="p-1 text-red-400 hover:text-red-600 rounded">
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
          onClick={() => setItems((p) => [...p, { barangId: '', namaBarang: '', kuantitas: 1, tarif: 0, diskon: 0, tipeDiskon: 'rupiah', jumlah: 0 }])}
          className="mt-3 flex items-center gap-1.5 text-sm font-medium text-emerald-600 hover:text-emerald-700"
        >
          <Plus size={14} /> Tambah Item
        </button>
      </div>

      {/* Summary */}
      <div className="bg-slate-50 rounded-xl p-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-slate-500">Sub Total</span>
          <span>{formatRupiah(subTotal)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-500">Diskon</span>
          <span className="text-red-500">- {formatRupiah(diskonTotal)}</span>
        </div>
        <div className="border-t border-slate-200 pt-2 flex justify-between font-bold text-slate-800">
          <span>Total</span>
          <span className="text-lg">{formatRupiah(jumlahTotal)}</span>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/penjualan/penawaran')}>Batal</Button>
        <Button loading={loading} onClick={handleSimpan}>Buat Penawaran Harga</Button>
      </div>
    </div>
  );
}
