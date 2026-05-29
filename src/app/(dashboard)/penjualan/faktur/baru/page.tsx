'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Plus, Trash2, ChevronDown, Camera } from 'lucide-react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { usePihakStore } from '@/store/pihakStore';
import { useInventarisStore } from '@/store/inventarisStore';
import { useTransaksiStore } from '@/store/transaksiStore';
import { useAkunStore } from '@/store/akunStore';
import { useFeatureToggleStore } from '@/store/featureToggleStore';
import { fakturSchema, FakturFormData } from '@/lib/validators';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Dropdown } from '@/components/ui/Dropdown';
import { CurrencyInput } from '@/components/ui/CurrencyInput';
import { toast } from '@/components/ui/Toast';
import { cn, formatRupiah, generateNomor, hitungJumlahItem } from '@/lib/utils';

export default function BuatFakturPage() {
  const router = useRouter();
  const { pihakList } = usePihakStore();
  const { barangList } = useInventarisStore();
  const { addFaktur, fakturList } = useTransaksiStore();
  const { akunList } = useAkunStore();
  const { awalanPenjualan } = useFeatureToggleStore();
  const [loading, setLoading] = useState(false);
  const [splitOpen, setSplitOpen] = useState(false);

  const noFaktur = generateNomor(awalanPenjualan, fakturList.map((f) => f.noFaktur));
  const today = new Date().toISOString().split('T')[0];

  const { register, handleSubmit, control, watch, setValue, formState: { errors } } = useForm<FakturFormData>({
    resolver: zodResolver(fakturSchema),
    defaultValues: {
      noFaktur,
      tanggal: today,
      metodePembayaran: 'cash',
      status: 'lunas',
      items: [{ barangId: '', namaBarang: '', kuantitas: 1, tarif: 0, diskon: 0, tipeDiskon: 'rupiah', jumlah: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'items' });
  const watchedItems = watch('items');
  const watchedMetode = watch('metodePembayaran');

  // Auto-calculate jumlah for each item
  useEffect(() => {
    watchedItems.forEach((item, idx) => {
      const jumlah = hitungJumlahItem(item.kuantitas, item.tarif, item.diskon, item.tipeDiskon);
      if (jumlah !== item.jumlah) {
        setValue(`items.${idx}.jumlah`, jumlah);
      }
    });
  }, [watchedItems, setValue]);

  const subTotal = watchedItems.reduce((sum, item) => sum + (item.kuantitas * item.tarif), 0);
  const diskonTotal = watchedItems.reduce((sum, item) => {
    const sub = item.kuantitas * item.tarif;
    return sum + (item.tipeDiskon === 'persen' ? sub * item.diskon / 100 : item.diskon);
  }, 0);
  const jumlahTotal = Math.max(0, subTotal - diskonTotal);

  const pihakOptions = pihakList.map((p) => ({ value: p.id, label: p.namaLengkap }));
  const barangOptions = barangList.map((b) => ({ value: b.id, label: `${b.namaBarang} (${formatRupiah(b.hargaJual)})` }));
  const metodePembayaranOptions = [
    { value: 'cash', label: 'Cash / Tunai' },
    { value: 'transfer', label: 'Transfer Bank' },
    { value: 'ewallet', label: 'E-Wallet' },
  ];
  const akunOptions = akunList.map((a) => ({
    value: a.id,
    label: a.namaPemegang || a.namaBank || 'Kas Tunai',
  }));

  const onSimpan = async (data: FakturFormData, status: 'lunas' | 'belum_lunas' = 'lunas') => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));

    const pihak = pihakList.find((p) => p.id === data.pihakId);
    addFaktur({
      ...data,
      status,
      namaPihak: pihak?.namaLengkap || '',
      subTotal,
      diskonTotal,
      jumlahTotal,
    });

    toast.success(`Faktur ${data.noFaktur} berhasil disimpan`);
    router.push('/penjualan/faktur');
    setLoading(false);
  };

  const handleBarangSelect = (idx: number, barangId: string) => {
    const barang = barangList.find((b) => b.id === barangId);
    if (barang) {
      setValue(`items.${idx}.barangId`, barangId);
      setValue(`items.${idx}.namaBarang`, barang.namaBarang);
      setValue(`items.${idx}.tarif`, barang.hargaJual);
    }
  };

  return (
    <div className="max-w-4xl px-4 pt-4 lg:p-0 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/penjualan/faktur">
          <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
            <ArrowLeft size={18} className="text-slate-600" />
          </button>
        </Link>
        <h1 className="text-lg font-semibold text-slate-800">Buat Faktur Penjualan</h1>
      </div>

      <form onSubmit={handleSubmit((data) => onSimpan(data, 'lunas'))} className="space-y-4">
        {/* Metadata */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Controller
              name="pihakId"
              control={control}
              render={({ field }) => (
                <Dropdown
                  label="Pilih Pihak"
                  value={field.value || ''}
                  onChange={field.onChange}
                  options={pihakOptions}
                  placeholder="Pilih pelanggan..."
                  error={errors.pihakId?.message}
                />
              )}
            />
            <div className="flex items-center gap-2">
              <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full font-medium">
                💰 Penjualan Tunai
              </span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="No Faktur"
              required
              error={errors.noFaktur?.message}
              {...register('noFaktur')}
            />
            <Input
              type="date"
              label="Tanggal Faktur"
              required
              error={errors.tanggal?.message}
              {...register('tanggal')}
            />
          </div>
        </div>

        {/* Tabel Items */}
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <h2 className="font-semibold text-slate-800 mb-3 text-sm">Item Penagihan</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-100">
                  {['No', 'Nama Barang', 'Qty', 'Tarif', 'Diskon', 'Jumlah', ''].map((col) => (
                    <th key={col} className="text-left text-xs font-semibold text-slate-500 px-2 py-2">{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {fields.map((field, idx) => (
                  <tr key={field.id}>
                    <td className="px-2 py-2 text-sm text-slate-400 w-8">{idx + 1}</td>
                    <td className="px-2 py-2 min-w-[200px]">
                      <select
                        className="w-full text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500"
                        value={watchedItems[idx]?.barangId || ''}
                        onChange={(e) => handleBarangSelect(idx, e.target.value)}
                      >
                        <option value="">Pilih barang...</option>
                        {barangList.map((b) => (
                          <option key={b.id} value={b.id}>{b.namaBarang}</option>
                        ))}
                      </select>
                      {!watchedItems[idx]?.barangId && (
                        <input
                          type="text"
                          placeholder="atau ketik manual..."
                          className="w-full mt-1 text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500"
                          {...register(`items.${idx}.namaBarang`)}
                        />
                      )}
                    </td>
                    <td className="px-2 py-2 w-20">
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        className="w-full text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 text-right"
                        {...register(`items.${idx}.kuantitas`, { valueAsNumber: true })}
                      />
                    </td>
                    <td className="px-2 py-2 w-32">
                      <Controller
                        name={`items.${idx}.tarif`}
                        control={control}
                        render={({ field }) => (
                          <input
                            type="number"
                            min="0"
                            className="w-full text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 text-right"
                            value={field.value}
                            onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                          />
                        )}
                      />
                    </td>
                    <td className="px-2 py-2 w-24">
                      <input
                        type="number"
                        min="0"
                        className="w-full text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 text-right"
                        {...register(`items.${idx}.diskon`, { valueAsNumber: true })}
                      />
                    </td>
                    <td className="px-2 py-2 w-28 text-right text-sm font-semibold text-slate-700">
                      {formatRupiah(watchedItems[idx]?.jumlah || 0)}
                    </td>
                    <td className="px-2 py-2 w-8">
                      {fields.length > 1 && (
                        <button
                          type="button"
                          onClick={() => remove(idx)}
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
            onClick={() => append({ barangId: '', namaBarang: '', kuantitas: 1, tarif: 0, diskon: 0, tipeDiskon: 'rupiah', jumlah: 0 })}
            className="mt-3 flex items-center gap-1.5 text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors"
          >
            <Plus size={14} /> Tambah Item Penagihan
          </button>
          {errors.items && typeof errors.items === 'object' && 'message' in errors.items && (
            <p className="text-xs text-red-500 mt-1">{(errors.items as { message?: string }).message}</p>
          )}
        </div>

        {/* Bottom Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Left: Catatan & Lampiran */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1">Catatan / Keterangan</label>
              <textarea
                rows={3}
                placeholder="Catatan opsional..."
                className="w-full px-3 py-2 text-sm text-slate-800 bg-white rounded-lg border border-slate-200 outline-none placeholder:text-slate-400 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 resize-none"
                {...register('catatan')}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1">Lampiran</label>
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 flex flex-col items-center gap-2 hover:border-emerald-300 transition-colors cursor-pointer">
                <Camera size={20} className="text-slate-400" />
                <span className="text-xs text-slate-400">Klik untuk unggah bukti</span>
              </div>
            </div>
          </div>

          {/* Right: Summary */}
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

            <Controller
              name="metodePembayaran"
              control={control}
              render={({ field }) => (
                <Dropdown
                  label="Metode Pembayaran"
                  value={field.value}
                  onChange={field.onChange}
                  options={metodePembayaranOptions}
                />
              )}
            />

            {(watchedMetode === 'transfer' || watchedMetode === 'ewallet') && (
              <Controller
                name="akunId"
                control={control}
                render={({ field }) => (
                  <Dropdown
                    label="Pilih Akun"
                    value={field.value || ''}
                    onChange={field.onChange}
                    options={akunOptions}
                    placeholder="Pilih akun..."
                  />
                )}
              />
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="fixed bottom-0 lg:relative left-0 right-0 bg-white border-t border-slate-200 p-4 z-20">
          <div className="flex gap-3 justify-end max-w-4xl mx-auto">
            <Button variant="outline" type="button" onClick={() => router.push('/penjualan/faktur')}>
              Batal
            </Button>
            <div className="relative">
              <Button type="submit" loading={loading} rightIcon={<ChevronDown size={14} />}>
                Simpan Faktur Penjualan
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
