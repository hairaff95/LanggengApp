'use client';
import { useState } from 'react';
import { useAkunStore } from '@/store/akunStore';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { akunKasSchema, AkunKasFormData } from '@/lib/validators';
import {
  Plus, Wallet, Landmark, CreditCard, FolderOpen,
  ArrowDownLeft, ArrowUpRight, FileText, RefreshCw, ChevronRight,
  Search
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { CurrencyInput } from '@/components/ui/CurrencyInput';
import { Dropdown } from '@/components/ui/Dropdown';
import { Modal } from '@/components/ui/Modal';
import { toast } from '@/components/ui/Toast';
import { formatRupiah, formatTanggalPendek, cn } from '@/lib/utils';

const jenisAkunOptions = [
  { value: 'cash', label: 'Kas Tunai', icon: <Wallet size={14} /> },
  { value: 'bank', label: 'Bank Account', icon: <Landmark size={14} /> },
  { value: 'credit_card', label: 'Kartu Kredit', icon: <CreditCard size={14} /> },
];

const jenisIcon: Record<string, React.ReactNode> = {
  cash: <Wallet size={18} className="text-emerald-500" />,
  bank: <Landmark size={18} className="text-blue-500" />,
  credit_card: <CreditCard size={18} className="text-violet-500" />,
};

const jenisLabel: Record<string, string> = {
  cash: 'Kas Tunai',
  bank: 'Bank',
  credit_card: 'Kartu Kredit',
};

// ─── Sesuaikan Saldo Modal ─────────────────────────────────────────────────────
function SesuaikanSaldoModal({
  open,
  akunNama,
  saldoSaatIni,
  onClose,
}: {
  open: boolean;
  akunNama: string;
  saldoSaatIni: number;
  onClose: () => void;
}) {
  const [saldoBaru, setSaldoBaru] = useState(saldoSaatIni);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    toast.success(`Saldo ${akunNama} berhasil disesuaikan`);
    onClose();
    setLoading(false);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Sesuaikan Saldo"
      size="sm"
      footer={
        <Button onClick={handleSave} loading={loading} className="w-full">
          Simpan Penyesuaian
        </Button>
      }
    >
      <div className="space-y-4">
        <div className="bg-slate-50 rounded-xl p-4">
          <p className="text-xs text-slate-500">Akun</p>
          <p className="text-sm font-semibold text-slate-800 mt-0.5">{akunNama}</p>
        </div>
        <CurrencyInput
          label="Saldo Baru"
          value={saldoBaru}
          onChange={setSaldoBaru}
        />
        <p className="text-xs text-slate-400 text-center">
          Selisih akan dicatat sebagai penyesuaian saldo otomatis.
        </p>
      </div>
    </Modal>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function KelolaAkunPage() {
  const { akunList, addAkun, getTotalSaldo, getTransaksiByAkun } = useAkunStore();
  const [selectedAkunId, setSelectedAkunId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [sesuaikanOpen, setSesuaikanOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [txSearch, setTxSearch] = useState('');

  const selectedAkun = akunList.find((a) => a.id === selectedAkunId);
  const allTx = selectedAkunId ? getTransaksiByAkun(selectedAkunId) : [];
  const filteredTx = txSearch
    ? allTx.filter((t) => t.keterangan.toLowerCase().includes(txSearch.toLowerCase()) || (t.referensi || '').toLowerCase().includes(txSearch.toLowerCase()))
    : allTx;

  const { register, handleSubmit, control, reset, watch, formState: { errors } } = useForm<AkunKasFormData>({
    resolver: zodResolver(akunKasSchema),
    defaultValues: { jenisAkun: 'cash', saldoAwal: 0 },
  });

  const jenisAkun = watch('jenisAkun');

  const onSubmit = async (data: AkunKasFormData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    addAkun(data);
    toast.success('Akun berhasil ditambahkan');
    reset();
    setModalOpen(false);
    setLoading(false);
  };

  return (
    <div className="space-y-4 max-w-screen-xl">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-slate-800">Kelola Akun ({akunList.length})</h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-4">
        {/* ─── Left Panel ──────────────────────────────────────────────── */}
        <div className="lg:w-80 flex-shrink-0">
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            {/* Total Saldo Header */}
            <div className="p-4 border-b border-slate-100">
              <p className="text-xs text-slate-500 font-medium">Total Saldo</p>
              <p className="text-2xl font-bold text-slate-800 mt-0.5">{formatRupiah(getTotalSaldo())}</p>
              <Button
                size="sm"
                leftIcon={<Plus size={13} />}
                onClick={() => setModalOpen(true)}
                className="mt-3 w-full"
              >
                Tambah Akun
              </Button>
            </div>

            {/* Account List */}
            <div className="divide-y divide-slate-50">
              {akunList.length === 0 ? (
                <div className="py-10 text-center">
                  <Wallet size={28} className="text-slate-300 mx-auto mb-2" />
                  <p className="text-sm text-slate-400">Belum ada akun</p>
                </div>
              ) : (
                akunList.map((akun) => (
                  <button
                    key={akun.id}
                    onClick={() => setSelectedAkunId(akun.id)}
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-3.5 hover:bg-slate-50 transition-all duration-150 text-left',
                      selectedAkunId === akun.id && 'bg-emerald-50 border-l-[3px] border-l-emerald-500'
                    )}
                  >
                    <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      {jenisIcon[akun.jenisAkun]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-800 truncate">
                        {akun.namaPemegang || akun.namaBank || 'Kas Tunai'}
                      </p>
                      <p className="text-xs text-slate-400">{jenisLabel[akun.jenisAkun]}</p>
                    </div>
                    <p className="text-sm font-bold text-slate-700 flex-shrink-0">
                      {formatRupiah(akun.saldoBerjalan)}
                    </p>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        {/* ─── Right Panel ─────────────────────────────────────────────── */}
        <div className="flex-1 min-w-0">
          {!selectedAkun ? (
            <div className="bg-white rounded-xl border border-slate-200 flex flex-col items-center justify-center py-24 text-center px-8">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
                <FolderOpen size={28} className="text-slate-300" />
              </div>
              <p className="font-semibold text-slate-600">Pilih Akun</p>
              <p className="text-sm text-slate-400 mt-1 max-w-xs">
                Klik salah satu akun di panel kiri untuk melihat detail dan riwayat transaksi.
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              {/* ── Workspace Header ──────────────────────────────────── */}
              <div className="p-5 border-b border-slate-100">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      {jenisIcon[selectedAkun.jenisAkun]}
                    </div>
                    <div>
                      <h2 className="font-bold text-slate-800 text-base">
                        {selectedAkun.namaPemegang || selectedAkun.namaBank || 'Kas Tunai'}
                      </h2>
                      <p className="text-xs text-slate-400">
                        {jenisLabel[selectedAkun.jenisAkun]}
                        {selectedAkun.nomorRekening && ` · ${selectedAkun.nomorRekening}`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => setSesuaikanOpen(true)}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-white bg-teal-500 hover:bg-teal-600 rounded-lg transition-all duration-150"
                    >
                      <RefreshCw size={14} />
                      Sesuaikan Saldo
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-emerald-600 hover:text-emerald-700 border border-slate-200 rounded-lg hover:border-emerald-300 hover:bg-emerald-50 transition-all duration-150">
                      <FileText size={14} />
                      Lihat Laporan
                    </button>
                  </div>
                </div>

                {/* ── Saldo Metric ─────────────────────────────────── */}
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">Saldo Saat Ini</p>
                  <p className="text-3xl font-extrabold text-slate-800 mt-1">
                    {formatRupiah(selectedAkun.saldoBerjalan)}
                  </p>

                  {/* Quick stat pills */}
                  <div className="flex gap-3 mt-3">
                    <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5">
                      <ArrowDownLeft size={13} className="text-emerald-500" />
                      <span className="text-xs font-semibold text-emerald-700">
                        {formatRupiah(allTx.reduce((s, t) => s + t.masuk, 0))} masuk
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-red-50 border border-red-200 rounded-lg px-3 py-1.5">
                      <ArrowUpRight size={13} className="text-red-500" />
                      <span className="text-xs font-semibold text-red-600">
                        {formatRupiah(allTx.reduce((s, t) => s + t.keluar, 0))} keluar
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Transaction Search + Table ────────────────────────── */}
              <div className="p-4 border-b border-slate-100">
                <div className="flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-lg bg-slate-50">
                  <Search size={14} className="text-slate-400 flex-shrink-0" />
                  <input
                    type="text"
                    value={txSearch}
                    onChange={(e) => setTxSearch(e.target.value)}
                    placeholder="Cari transaksi..."
                    className="flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              {filteredTx.length === 0 ? (
                <div className="py-16 flex flex-col items-center text-center px-8">
                  <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
                    <FileText size={28} className="text-slate-300" />
                  </div>
                  <p className="font-semibold text-slate-600 text-sm">Tidak Ada Transaksi Ditemukan</p>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    {txSearch
                      ? 'Coba cari dengan kata kunci lain'
                      : 'Belum ada transaksi untuk akun ini. Mulai catat transaksi pertama Anda.'}
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">Tanggal</th>
                        <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">Keterangan</th>
                        <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">Referensi</th>
                        <th className="text-right text-xs font-semibold text-slate-500 px-4 py-3">Masuk</th>
                        <th className="text-right text-xs font-semibold text-slate-500 px-4 py-3">Keluar</th>
                        <th className="text-right text-xs font-semibold text-slate-500 px-4 py-3">Saldo</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {filteredTx.map((t) => (
                        <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-3 text-sm text-slate-500">{formatTanggalPendek(t.tanggal)}</td>
                          <td className="px-4 py-3 text-sm text-slate-700">{t.keterangan}</td>
                          <td className="px-4 py-3 text-sm text-slate-400">{t.referensi || '-'}</td>
                          <td className="px-4 py-3 text-right text-sm font-medium text-emerald-600">
                            {t.masuk > 0 ? formatRupiah(t.masuk) : <span className="text-slate-300">-</span>}
                          </td>
                          <td className="px-4 py-3 text-right text-sm font-medium text-red-500">
                            {t.keluar > 0 ? formatRupiah(t.keluar) : <span className="text-slate-300">-</span>}
                          </td>
                          <td className="px-4 py-3 text-right text-sm font-bold text-slate-800">
                            {formatRupiah(t.saldo)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Modal Tambah Akun ───────────────────────────────────────────── */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Tambah Akun Baru"
        size="sm"
        footer={
          <Button type="submit" form="form-akun" className="w-full" loading={loading}>
            Tambah Akun
          </Button>
        }
      >
        <form id="form-akun" onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <Controller
            name="jenisAkun"
            control={control}
            render={({ field }) => (
              <Dropdown
                label="Jenis Akun"
                value={field.value}
                onChange={field.onChange}
                options={jenisAkunOptions}
              />
            )}
          />
          {jenisAkun === 'bank' && (
            <Input label="Nama Bank" placeholder="cth: Bank BCA" {...register('namaBank')} />
          )}
          <Input label="Nama Pemegang" placeholder="cth: Kas Utama" {...register('namaPemegang')} />
          {jenisAkun === 'bank' && (
            <Input label="Nomor Rekening" placeholder="cth: 1234567890" {...register('nomorRekening')} />
          )}
          <Controller
            name="saldoAwal"
            control={control}
            render={({ field }) => (
              <CurrencyInput
                label="Saldo Rekening Saat Ini"
                value={field.value}
                onChange={field.onChange}
                error={errors.saldoAwal?.message}
              />
            )}
          />
        </form>
      </Modal>

      {/* ── Modal Sesuaikan Saldo ────────────────────────────────────────── */}
      {selectedAkun && (
        <SesuaikanSaldoModal
          open={sesuaikanOpen}
          akunNama={selectedAkun.namaPemegang || selectedAkun.namaBank || 'Kas Tunai'}
          saldoSaatIni={selectedAkun.saldoBerjalan}
          onClose={() => setSesuaikanOpen(false)}
        />
      )}
    </div>
  );
}
