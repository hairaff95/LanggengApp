'use client';
import { useState } from 'react';
import { Plus, X, DollarSign, Camera, Calendar, Tag, Wallet, FileText, ChevronDown } from 'lucide-react';
import { cn, formatRupiah, formatTanggalPendek } from '@/lib/utils';
import { usePemasukanLainStore } from '@/store/pemasukanLainStore';
import { useAkunStore } from '@/store/akunStore';
import { toast } from '@/components/ui/Toast';

const KATEGORI_PEMASUKAN = [
  'Bunga Bank', 'Sewa', 'Komisi', 'Dividen', 'Royalti',
  'Hadiah', 'Hibah', 'Pendapatan Lain-lain',
];

const METODE_PEMBAYARAN = [
  { value: 'cash', label: 'Cash / Tunai' },
  { value: 'transfer', label: 'Transfer Bank' },
  { value: 'ewallet', label: 'E-Wallet' },
  { value: 'cek', label: 'Cek / Giro' },
];

interface FormState {
  tanggal: string;
  kategori: string;
  jumlahTotal: number;
  metodePembayaran: string;
  keterangan: string;
  akunId: string;
}

function TambahPemasukanModal({
  onClose,
  noPemasukan,
}: {
  onClose: () => void;
  noPemasukan: string;
}) {
  const { addPemasukan } = usePemasukanLainStore();
  const { akunList } = useAkunStore();
  const today = new Date().toISOString().split('T')[0];
  const [loading, setLoading] = useState(false);
  const [jumlahDisplay, setJumlahDisplay] = useState('');
  const [form, setForm] = useState<FormState>({
    tanggal: today,
    kategori: '',
    jumlahTotal: 0,
    metodePembayaran: 'cash',
    keterangan: '',
    akunId: akunList[0]?.id || 'default-cash',
  });

  const setField = <K extends keyof FormState>(key: K, val: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: val }));

  const handleJumlahChange = (raw: string) => {
    const digits = raw.replace(/\D/g, '');
    setJumlahDisplay(digits ? parseInt(digits).toLocaleString('id-ID') : '');
    setField('jumlahTotal', parseInt(digits) || 0);
  };

  const handleSave = async () => {
    if (!form.kategori) { toast.error('Kategori pemasukan wajib dipilih'); return; }
    if (!form.jumlahTotal) { toast.error('Jumlah total wajib diisi'); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    addPemasukan({ ...form, noPemasukan });
    toast.success(`Pemasukan ${noPemasukan} berhasil ditambahkan`);
    setLoading(false);
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="pointer-events-auto w-full max-w-lg bg-white rounded-2xl shadow-2xl transition-all duration-200 scale-100 opacity-100"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <div>
              <h2 className="font-semibold text-slate-800">Tambah Pemasukan Baru</h2>
              <p className="text-xs text-slate-400 mt-0.5">Kelola pemasukan bisnis Anda</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X size={18} className="text-slate-500" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
            {/* No Pemasukan (readonly) */}
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1.5">No Pemasukan.</label>
              <div className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg bg-slate-50">
                <span className="text-sm font-medium text-slate-700">{noPemasukan}</span>
                <span className="ml-auto text-xs bg-slate-200 text-slate-500 px-2 py-0.5 rounded-full">Manual</span>
              </div>
            </div>

            {/* Tanggal */}
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1.5">
                <span className="flex items-center gap-1.5"><Calendar size={12} />Tanggal</span>
              </label>
              <input
                type="date"
                value={form.tanggal}
                onChange={(e) => setField('tanggal', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150"
              />
            </div>

            {/* Kategori Pemasukan */}
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1.5">
                <span className="flex items-center gap-1.5"><Tag size={12} />Kategori Pemasukan</span>
              </label>
              <div className="relative">
                <select
                  value={form.kategori}
                  onChange={(e) => setField('kategori', e.target.value)}
                  className="w-full appearance-none px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150 bg-white"
                >
                  <option value="">Cari kategori...</option>
                  {KATEGORI_PEMASUKAN.map((k) => (
                    <option key={k} value={k}>{k}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Jumlah Total */}
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1.5">Jumlah Total</label>
              <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500 transition-colors duration-150">
                <span className="px-3 py-2 text-sm font-medium text-slate-500 bg-slate-50 border-r border-slate-200">Rp</span>
                <input
                  type="text"
                  value={jumlahDisplay}
                  onChange={(e) => handleJumlahChange(e.target.value)}
                  placeholder="0"
                  className="flex-1 px-3 py-2 text-sm outline-none text-right"
                />
              </div>
            </div>

            {/* Metode Pembayaran */}
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1.5">
                <span className="flex items-center gap-1.5"><Wallet size={12} />Metode Pembayaran</span>
              </label>
              <div className="relative">
                <select
                  value={form.metodePembayaran}
                  onChange={(e) => setField('metodePembayaran', e.target.value)}
                  className="w-full appearance-none px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150 bg-white"
                >
                  {METODE_PEMBAYARAN.map((m) => (
                    <option key={m.value} value={m.value}>{m.label}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Akun */}
            {akunList.length > 1 && (
              <div>
                <label className="text-xs font-medium text-slate-600 block mb-1.5">Masuk ke Akun</label>
                <div className="relative">
                  <select
                    value={form.akunId}
                    onChange={(e) => setField('akunId', e.target.value)}
                    className="w-full appearance-none px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150 bg-white"
                  >
                    {akunList.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.namaPemegang || a.namaBank || 'Kas Tunai'}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
              </div>
            )}

            {/* Keterangan */}
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1.5">
                <span className="flex items-center gap-1.5"><FileText size={12} />Keterangan</span>
              </label>
              <textarea
                rows={3}
                value={form.keterangan}
                onChange={(e) => setField('keterangan', e.target.value)}
                placeholder="Keterangan opsional..."
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150 resize-none placeholder:text-slate-400"
              />
            </div>

            {/* Lampiran */}
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1.5">Lampiran</label>
              <button
                type="button"
                className="w-full h-24 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center gap-2 hover:border-emerald-400 hover:bg-emerald-50 transition-colors duration-150"
              >
                <Camera size={22} className="text-slate-400" />
                <span className="text-xs text-slate-400">Klik untuk unggah bukti</span>
              </button>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="p-5 border-t border-slate-100 flex gap-3 justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Batal
            </button>
            <button
              onClick={handleSave}
              disabled={loading}
              className="px-5 py-2 text-sm font-semibold text-white bg-emerald-500 rounded-lg hover:bg-emerald-600 transition-colors disabled:opacity-60 flex items-center gap-2"
            >
              {loading && (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              )}
              Simpan Pemasukan
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default function PemasukanLainPage() {
  const { pemasukanList, getNoPemasukan } = usePemasukanLainStore();
  const [modalOpen, setModalOpen] = useState(false);

  const noPemasukan = getNoPemasukan();

  if (pemasukanList.length === 0) {
    return (
      <div className="space-y-4 max-w-screen-xl">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold text-slate-800">Pemasukan Lain</h1>
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-emerald-500 rounded-lg hover:bg-emerald-600 transition-colors"
          >
            <Plus size={16} /> Tambah Pemasukan Baru
          </button>
        </div>

        {/* Empty State */}
        <div className="bg-white rounded-2xl border border-slate-200 min-h-[480px] flex flex-col items-center justify-center text-center p-8">
          <div className="w-24 h-24 bg-slate-100 rounded-2xl flex items-center justify-center mb-5">
            <DollarSign size={40} className="text-slate-300" />
          </div>
          <h2 className="text-lg font-semibold text-slate-700 mb-2">Buat Pemasukan Pertama Anda</h2>
          <p className="text-sm text-slate-400 max-w-sm mb-6 leading-relaxed">
            Klik tombol buat pemasukan dan mulai kelola pemasukan Anda.
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-500 rounded-xl hover:bg-emerald-600 transition-colors shadow-sm shadow-emerald-200"
          >
            <Plus size={16} /> Tambah Pemasukan Baru
          </button>
        </div>

        {modalOpen && (
          <TambahPemasukanModal
            onClose={() => setModalOpen(false)}
            noPemasukan={noPemasukan}
          />
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4 max-w-screen-xl">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-slate-800">
          Pemasukan Lain ({pemasukanList.length})
        </h1>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-emerald-500 rounded-lg hover:bg-emerald-600 transition-colors"
        >
          <Plus size={16} /> Tambah Pemasukan Baru
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100">
              {['No Pemasukan', 'Tanggal', 'Kategori', 'Jumlah', 'Metode', 'Keterangan'].map((col) => (
                <th key={col} className="text-left text-xs font-semibold text-slate-500 px-4 py-3">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {pemasukanList.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 text-sm font-medium text-slate-800">{p.noPemasukan}</td>
                <td className="px-4 py-3 text-sm text-slate-500">{formatTanggalPendek(p.tanggal)}</td>
                <td className="px-4 py-3">
                  <span className="text-xs bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-medium">
                    {p.kategori}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm font-semibold text-emerald-600">
                  {formatRupiah(p.jumlahTotal)}
                </td>
                <td className="px-4 py-3 text-sm text-slate-500 capitalize">{p.metodePembayaran}</td>
                <td className="px-4 py-3 text-sm text-slate-400 truncate max-w-[200px]">
                  {p.keterangan || '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <TambahPemasukanModal
          onClose={() => setModalOpen(false)}
          noPemasukan={noPemasukan}
        />
      )}
    </div>
  );
}
