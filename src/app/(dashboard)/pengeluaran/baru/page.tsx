'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useAkunStore } from '@/store/akunStore';
import { toast } from '@/components/ui/Toast';

const KATEGORI_PENGELUARAN = [
  'Gaji & Tunjangan', 'Sewa Tempat', 'Listrik & Air', 'Internet & Telepon',
  'Transportasi', 'Marketing & Iklan', 'Pemeliharaan', 'Perlengkapan Kantor',
  'Pajak', 'Asuransi', 'Lain-lain',
];

const METODE_PEMBAYARAN = [
  { value: 'cash', label: 'Cash / Tunai' },
  { value: 'transfer', label: 'Transfer Bank' },
  { value: 'ewallet', label: 'E-Wallet' },
];

export default function TambahPengeluaranPage() {
  const router = useRouter();
  const { akunList } = useAkunStore();
  const [loading, setLoading] = useState(false);
  const today = new Date().toISOString().split('T')[0];
  const [jumlahDisplay, setJumlahDisplay] = useState('');
  const [form, setForm] = useState({
    tanggal: today,
    kategori: '',
    keterangan: '',
    jumlah: 0,
    metodePembayaran: 'cash',
    akunId: akunList[0]?.id || 'default-cash',
  });

  const setField = <K extends keyof typeof form>(key: K, val: typeof form[K]) =>
    setForm((f) => ({ ...f, [key]: val }));

  const handleJumlahChange = (raw: string) => {
    const digits = raw.replace(/\D/g, '');
    setJumlahDisplay(digits ? parseInt(digits).toLocaleString('id-ID') : '');
    setField('jumlah', parseInt(digits) || 0);
  };

  const handleSimpan = async () => {
    if (!form.kategori) { toast.error('Pilih kategori pengeluaran'); return; }
    if (!form.jumlah) { toast.error('Jumlah pengeluaran wajib diisi'); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    // TODO: persist to pengeluaranStore when created
    toast.success('Pengeluaran berhasil dicatat');
    router.push('/pengeluaran');
    setLoading(false);
  };

  return (
    <div className="max-w-lg space-y-4">
      <div className="flex items-center gap-3">
        <Link href="/pengeluaran">
          <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
            <ArrowLeft size={18} className="text-slate-600" />
          </button>
        </Link>
        <h1 className="text-lg font-semibold text-slate-800">Tambah Pengeluaran</h1>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
        {/* Tanggal */}
        <div>
          <label className="text-xs font-medium text-slate-600 block mb-1.5">Tanggal</label>
          <input type="date" value={form.tanggal} onChange={(e) => setField('tanggal', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150" />
        </div>

        {/* Kategori */}
        <div>
          <label className="text-xs font-medium text-slate-600 block mb-1.5">Kategori Pengeluaran</label>
          <div className="relative">
            <select value={form.kategori} onChange={(e) => setField('kategori', e.target.value)}
              className="w-full appearance-none px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150 bg-white">
              <option value="">Pilih kategori...</option>
              {KATEGORI_PENGELUARAN.map((k) => <option key={k} value={k}>{k}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* Jumlah */}
        <div>
          <label className="text-xs font-medium text-slate-600 block mb-1.5">Jumlah</label>
          <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500 transition-colors duration-150">
            <span className="px-3 py-2 text-sm font-medium text-slate-500 bg-slate-50 border-r border-slate-200">Rp</span>
            <input type="text" value={jumlahDisplay} onChange={(e) => handleJumlahChange(e.target.value)}
              placeholder="0" className="flex-1 px-3 py-2 text-sm outline-none text-right" />
          </div>
        </div>

        {/* Metode Pembayaran */}
        <div>
          <label className="text-xs font-medium text-slate-600 block mb-1.5">Metode Pembayaran</label>
          <div className="relative">
            <select value={form.metodePembayaran} onChange={(e) => setField('metodePembayaran', e.target.value)}
              className="w-full appearance-none px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150 bg-white">
              {METODE_PEMBAYARAN.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* Akun */}
        {akunList.length > 0 && (
          <div>
            <label className="text-xs font-medium text-slate-600 block mb-1.5">Akun</label>
            <div className="relative">
              <select value={form.akunId} onChange={(e) => setField('akunId', e.target.value)}
                className="w-full appearance-none px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150 bg-white">
                {akunList.map((a) => <option key={a.id} value={a.id}>{a.namaPemegang || a.namaBank || 'Kas Tunai'}</option>)}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>
        )}

        {/* Keterangan */}
        <div>
          <label className="text-xs font-medium text-slate-600 block mb-1.5">Keterangan</label>
          <textarea rows={3} value={form.keterangan} onChange={(e) => setField('keterangan', e.target.value)}
            placeholder="Keterangan opsional..."
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150 resize-none placeholder:text-slate-400" />
        </div>
      </div>

      <div className="flex gap-3 justify-end">
        <Link href="/pengeluaran">
          <button className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">Batal</button>
        </Link>
        <button onClick={handleSimpan} disabled={loading}
          className="px-5 py-2 text-sm font-semibold text-white bg-emerald-500 rounded-lg hover:bg-emerald-600 transition-colors disabled:opacity-60 flex items-center gap-2">
          {loading && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
          Simpan Pengeluaran
        </button>
      </div>
    </div>
  );
}
