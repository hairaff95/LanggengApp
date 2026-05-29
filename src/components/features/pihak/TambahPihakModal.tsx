'use client';
import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Camera, Calendar } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { CurrencyInput } from '@/components/ui/CurrencyInput';
import { usePihakStore } from '@/store/pihakStore';
import { useFeatureToggleStore } from '@/store/featureToggleStore';
import { pihakSchema, PihakFormData } from '@/lib/validators';
import { toast } from '@/components/ui/Toast';
import { cn } from '@/lib/utils';

interface TambahPihakModalProps {
  open: boolean;
  onClose: () => void;
}

// Format tanggal: DD Bulan YYYY
function formatTanggalLokal(iso: string): string {
  const bulan = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ];
  const d = new Date(iso);
  return `${d.getDate()} ${bulan[d.getMonth()]} ${d.getFullYear()}`;
}

export function TambahPihakModal({ open, onClose }: TambahPihakModalProps) {
  const { addPihak } = usePihakStore();
  const { unggahGambarPihak } = useFeatureToggleStore();
  const [activeTab, setActiveTab] = useState<'kredit' | 'tambahan'>('kredit');
  const [loading, setLoading] = useState(false);
  const todayIso = new Date().toISOString().split('T')[0];

  const { register, handleSubmit, control, reset, watch, setValue, formState: { errors } } = useForm<PihakFormData>({
    resolver: zodResolver(pihakSchema),
    defaultValues: {
      jenis: 'pelanggan',
      statusSaldo: 'terima',      // pelanggan → piutang (terima)
      saldoAwal: 0,
      perTanggal: todayIso,
    },
  });

  const jenis = watch('jenis');

  // Auto-sync statusSaldo when jenis changes:
  //   pelanggan → 'terima' (piutang — we receive money)
  //   pemasok   → 'bayar'  (hutang  — we pay them)
  useEffect(() => {
    if (jenis === 'pelanggan') {
      setValue('statusSaldo', 'terima', { shouldValidate: false });
    } else {
      setValue('statusSaldo', 'bayar', { shouldValidate: false });
    }
  }, [jenis, setValue]);

  const onSubmit = async (data: PihakFormData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    addPihak({ ...data, perTanggal: data.perTanggal });
    toast.success(`Pihak "${data.namaLengkap}" berhasil ditambahkan`);
    reset({
      jenis: 'pelanggan',
      statusSaldo: 'terima',
      saldoAwal: 0,
      perTanggal: todayIso,
    });
    setActiveTab('kredit');
    onClose();
    setLoading(false);
  };

  const perTanggal = watch('perTanggal');

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Tambah Pihak Baru"
      size="md"
      footer={
        <div className="flex justify-end">
          <Button type="submit" form="form-pihak" loading={loading}>
            Simpan Pihak
          </Button>
        </div>
      }
    >
      <form id="form-pihak" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Upload Foto */}
        {unggahGambarPihak && (
          <div className="flex justify-center">
            <button
              type="button"
              className="w-20 h-20 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center gap-1 hover:border-emerald-400 hover:bg-emerald-50 transition-all duration-150"
            >
              <Camera size={20} className="text-slate-400" />
              <span className="text-xs text-slate-400">Foto</span>
            </button>
          </div>
        )}

        {/* Nama & Telepon */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Nama Lengkap"
            placeholder="cth: Budi Santoso"
            required
            error={errors.namaLengkap?.message}
            {...register('namaLengkap')}
          />
          <Input
            label="Nomor Telepon"
            placeholder="cth: 08123456789"
            type="tel"
            error={errors.nomorTelepon?.message}
            {...register('nomorTelepon')}
          />
        </div>

        {/* Jenis Pihak */}
        <div>
          <label className="text-xs font-medium text-slate-600 block mb-2">Jenis Pihak</label>
          <Controller
            name="jenis"
            control={control}
            render={({ field }) => (
              <div className="flex gap-2">
                {[
                  { value: 'pelanggan', label: '👤 Pelanggan', subtitle: 'Piutang / Terima' },
                  { value: 'pemasok', label: '🏭 Pemasok', subtitle: 'Hutang / Bayar' },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => field.onChange(opt.value)}
                    className={cn(
                      'flex-1 flex flex-col items-center py-2.5 px-3 rounded-xl border-2 text-sm font-medium transition-all duration-150',
                      field.value === opt.value
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    )}
                  >
                    <span>{opt.label}</span>
                    <span className={cn(
                      'text-[10px] mt-0.5',
                      field.value === opt.value ? 'text-emerald-500' : 'text-slate-400'
                    )}>
                      {opt.subtitle}
                    </span>
                  </button>
                ))}
              </div>
            )}
          />
        </div>

        {/* Internal Tabs */}
        <div>
          <div className="flex border-b border-slate-200 mb-3">
            {[
              { key: 'kredit', label: 'Info Kredit' },
              { key: 'tambahan', label: 'Info Tambahan' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
                className={cn(
                  'px-4 py-2 text-sm font-medium border-b-2 transition-all duration-150',
                  activeTab === tab.key
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'kredit' && (
            <div className="space-y-3">
              <Controller
                name="saldoAwal"
                control={control}
                render={({ field }) => (
                  <CurrencyInput
                    label="Saldo Awal"
                    value={field.value || 0}
                    onChange={field.onChange}
                    error={errors.saldoAwal?.message}
                  />
                )}
              />

              {/* Per Tanggal with date display */}
              <div>
                <label className="text-xs font-medium text-slate-600 block mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={12} />
                    Per Tanggal
                  </span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="date"
                    className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all duration-150"
                    {...register('perTanggal')}
                  />
                  <span className="text-xs text-slate-400 whitespace-nowrap">
                    {perTanggal ? formatTanggalLokal(perTanggal) : ''}
                  </span>
                </div>
              </div>

              {/* Status Saldo — auto-synced but still editable */}
              <div>
                <label className="text-xs font-medium text-slate-600 block mb-2">
                  Status Saldo
                  <span className="ml-1 text-slate-400 font-normal">
                    (otomatis berdasarkan jenis pihak)
                  </span>
                </label>
                <Controller
                  name="statusSaldo"
                  control={control}
                  render={({ field }) => (
                    <div className="flex gap-2 bg-slate-100 p-1 rounded-lg">
                      {[
                        { value: 'terima', label: 'Terima / Piutang' },
                        { value: 'bayar', label: 'Bayar / Hutang' },
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => field.onChange(opt.value)}
                          className={cn(
                            'flex-1 py-1.5 px-2 rounded-md text-xs font-medium transition-all duration-150',
                            field.value === opt.value
                              ? 'bg-emerald-500 text-white shadow-sm'
                              : 'text-slate-600 hover:bg-white/50'
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                />
              </div>
            </div>
          )}

          {activeTab === 'tambahan' && (
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-slate-600 block mb-1">Alamat</label>
                <textarea
                  rows={3}
                  placeholder="Masukkan alamat..."
                  className="w-full px-3 py-2 text-sm text-slate-800 bg-white rounded-lg border border-slate-200 outline-none placeholder:text-slate-400 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all resize-none"
                  {...register('alamat')}
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 block mb-1">Catatan</label>
                <textarea
                  rows={3}
                  placeholder="Catatan tambahan..."
                  className="w-full px-3 py-2 text-sm text-slate-800 bg-white rounded-lg border border-slate-200 outline-none placeholder:text-slate-400 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all resize-none"
                  {...register('catatan')}
                />
              </div>
            </div>
          )}
        </div>
      </form>
    </Modal>
  );
}
