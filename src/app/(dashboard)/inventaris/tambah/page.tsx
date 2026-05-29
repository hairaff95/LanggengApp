'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Camera, Bell } from 'lucide-react';
import { useInventarisStore } from '@/store/inventarisStore';
import { useFeatureToggleStore } from '@/store/featureToggleStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { CurrencyInput } from '@/components/ui/CurrencyInput';
import { Dropdown } from '@/components/ui/Dropdown';
import { ToggleSwitch } from '@/components/ui/ToggleSwitch';
import { toast } from '@/components/ui/Toast';
import { cn } from '@/lib/utils';
import type { Barang } from '@/types';

const SATUAN_LIST = ['Pcs', 'Box', 'Kg', 'Gram', 'Liter', 'Unit', 'Lusin', 'Karton', 'Meter', 'Buah'];
const KATEGORI_DEFAULT = ['General', 'Makanan', 'Minuman', 'Elektronik', 'Pakaian'];

type BarangForm = Omit<Barang, 'id' | 'stokBerjalan' | 'createdAt'>;

export default function TambahBarangPage() {
  const router = useRouter();
  const { addBarang, kategoriList } = useInventarisStore();
  const { unggahGambarBarang, pindaiBarcode, mrp: mrpEnabled } = useFeatureToggleStore();
  const [activeTab, setActiveTab] = useState<'stok' | 'lainnya'>('stok');
  const [loading, setLoading] = useState(false);
  const [peringatan, setPeringatan] = useState(false);
  const [batasStok, setBatasStok] = useState(0);

  const [form, setForm] = useState<BarangForm>({
    namaBarang: '',
    kategori: 'General',
    jenis: 'produk',
    stokAwal: 0,
    satuanUkur: 'Pcs',
    hargaJual: 0,
    hargaBeli: 0,
    peringatanStokRendah: false,
    batasStokRendah: undefined,
    foto: undefined,
    barcode: undefined,
    mrp: undefined,
  });

  const setField = <K extends keyof BarangForm>(key: K, val: BarangForm[K]) => {
    setForm((f) => ({ ...f, [key]: val }));
  };

  const isProduk = form.jenis === 'produk';

  const doSave = async (redirect: boolean) => {
    if (!form.namaBarang) {
      toast.error('Nama barang wajib diisi');
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    addBarang({
      ...form,
      stokAwal: isProduk ? form.stokAwal : 0,
      peringatanStokRendah: isProduk ? peringatan : false,
      batasStokRendah: isProduk && peringatan ? batasStok : undefined,
    });
    toast.success(`"${form.namaBarang}" berhasil ditambahkan`);
    if (redirect) router.push('/inventaris');
    else {
      setForm({
        namaBarang: '', kategori: 'General', jenis: form.jenis,
        stokAwal: 0, satuanUkur: 'Pcs', hargaJual: 0, hargaBeli: 0,
        peringatanStokRendah: false,
      });
      setPeringatan(false);
    }
    setLoading(false);
  };

  const allKategori = Array.from(new Set([...KATEGORI_DEFAULT, ...kategoriList]));
  const kategoriOptions = allKategori.map((k) => ({ value: k, label: k }));
  const satuanOptions = SATUAN_LIST.map((s) => ({ value: s, label: s }));

  return (
    <div className="max-w-2xl px-4 pt-4 lg:p-0 space-y-4">
      <div className="flex items-center gap-3">
        <Link href="/inventaris">
          <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
            <ArrowLeft size={18} className="text-slate-600" />
          </button>
        </Link>
        <h1 className="text-lg font-semibold text-slate-800">Tambah Barang Baru</h1>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4 lg:p-6 space-y-4">
        {unggahGambarBarang && (
          <button
            type="button"
            className="w-24 h-24 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center gap-1 hover:border-emerald-400 hover:bg-emerald-50 transition-colors"
          >
            <Camera size={22} className="text-slate-400" />
            <span className="text-xs text-slate-400">Unggah Foto</span>
          </button>
        )}

        <Input
          label="Nama Barang"
          placeholder="misal: Mie Goreng"
          required
          value={form.namaBarang}
          onChange={(e) => setField('namaBarang', e.target.value)}
        />

        <div className="grid grid-cols-2 gap-3">
          <Dropdown
            label="Kategori Barang"
            value={form.kategori || 'General'}
            onChange={(v) => setField('kategori', v)}
            options={kategoriOptions}
          />
          <div>
            <label className="text-xs font-medium text-slate-600 block mb-2">Jenis Barang</label>
            <div className="flex gap-2">
              {[
                { value: 'produk', label: 'Produk' },
                { value: 'layanan', label: 'Layanan' },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setField('jenis', opt.value as 'produk' | 'layanan')}
                  className={cn(
                    'flex-1 py-2 px-3 rounded-lg border text-sm font-medium transition-all duration-200',
                    form.jenis === opt.value
                      ? 'bg-emerald-100 border-emerald-500 text-emerald-700'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div>
          <div className="flex border-b border-slate-200 mb-4">
            {[
              { key: 'stok', label: 'Detail Stok' },
              { key: 'lainnya', label: 'Lainnya' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
                className={cn(
                  'px-4 py-2 text-sm font-medium border-b-2 transition-colors',
                  activeTab === tab.key
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'stok' && (
            <div className="space-y-4">
              {/* Stok Awal — only visible for Produk */}
              <div
                className={cn(
                  'grid gap-3 transition-all duration-200 overflow-hidden',
                  isProduk ? 'grid-cols-2 opacity-100 max-h-40' : 'grid-cols-1 opacity-0 max-h-0 pointer-events-none'
                )}
              >
                {isProduk && (
                  <Input
                    type="number"
                    label="Stok Awal"
                    placeholder="0"
                    min="0"
                    value={form.stokAwal}
                    onChange={(e) => setField('stokAwal', parseFloat(e.target.value) || 0)}
                  />
                )}
              </div>

              {/* Satuan, Harga — always visible */}
              <div className="grid grid-cols-2 gap-3">
                <Dropdown
                  label="Satuan Ukur"
                  value={form.satuanUkur}
                  onChange={(v) => setField('satuanUkur', v)}
                  options={satuanOptions}
                />
                <div /> {/* spacer when stok hidden */}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <CurrencyInput
                  label="Harga Jual"
                  value={form.hargaJual}
                  onChange={(v) => setField('hargaJual', v)}
                />
                <CurrencyInput
                  label="Harga Beli"
                  value={form.hargaBeli}
                  onChange={(v) => setField('hargaBeli', v)}
                />
              </div>

              {/* Peringatan Stok Rendah — only for Produk */}
              <div
                className={cn(
                  'transition-all duration-200 overflow-hidden',
                  isProduk ? 'opacity-100 max-h-40' : 'opacity-0 max-h-0 pointer-events-none'
                )}
              >
                {isProduk && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Bell size={16} className="text-emerald-600" />
                        <span className="text-sm font-medium text-emerald-800">Peringatan Stok Rendah</span>
                      </div>
                      <ToggleSwitch value={peringatan} onChange={setPeringatan} />
                    </div>
                    {peringatan && (
                      <div className="mt-3">
                        <Input
                          type="number"
                          label="Batas Stok Rendah"
                          placeholder="misal: 10"
                          min="0"
                          value={batasStok}
                          onChange={(e) => setBatasStok(parseFloat(e.target.value) || 0)}
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'lainnya' && (
            <div className="space-y-3">
              {!pindaiBarcode && !mrpEnabled && (
                <div className="text-center py-8 text-slate-400 text-sm">
                  <p>Aktifkan fitur tambahan di <Link href="/pengaturan/fitur/inventaris" className="text-emerald-600 font-medium">Pengaturan Fitur</Link></p>
                </div>
              )}
              {pindaiBarcode && (
                <Input
                  label="Barcode"
                  placeholder="Scan atau ketik barcode..."
                  value={form.barcode || ''}
                  onChange={(e) => setField('barcode', e.target.value)}
                />
              )}
              {mrpEnabled && (
                <CurrencyInput
                  label="MRP (Harga Eceran Tertinggi)"
                  value={form.mrp || 0}
                  onChange={(v) => setField('mrp', v)}
                />
              )}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-16 left-0 right-0 lg:relative lg:bottom-auto bg-white border-t border-slate-200 p-4 lg:border-0 lg:p-0 lg:bg-transparent z-20">
        <div className="flex gap-3 justify-end max-w-2xl mx-auto lg:mx-0">
          <Button variant="outline" onClick={() => doSave(false)} loading={loading}>
            Simpan & Baru
          </Button>
          <Button onClick={() => doSave(true)} loading={loading}>
            Tambah Barang
          </Button>
        </div>
      </div>
    </div>
  );
}
