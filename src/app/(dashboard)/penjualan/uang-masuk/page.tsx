'use client';
import { useState } from 'react';
import { Plus, ArrowDownLeft } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { usePihakStore } from '@/store/pihakStore';
import { useAkunStore } from '@/store/akunStore';
import { useTransaksiStore } from '@/store/transaksiStore';
import { useFeatureToggleStore } from '@/store/featureToggleStore';
import { uangMasukSchema, UangMasukFormData } from '@/lib/validators';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { CurrencyInput } from '@/components/ui/CurrencyInput';
import { Dropdown } from '@/components/ui/Dropdown';
import { EmptyState } from '@/components/ui/EmptyState';
import { toast } from '@/components/ui/Toast';
import { formatRupiah, formatTanggalPendek, generateNomor } from '@/lib/utils';

export default function UangMasukPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const { pihakList } = usePihakStore();
  const { akunList } = useAkunStore();
  const { addUangMasuk, uangMasukList } = useTransaksiStore();
  const { awalanUangMasuk } = useFeatureToggleStore();

  const nomorStruk = generateNomor(awalanUangMasuk, uangMasukList.map((u) => u.nomorStruk));
  const today = new Date().toISOString().split('T')[0];

  const { register, handleSubmit, control, reset, formState: { errors } } = useForm<UangMasukFormData>({
    resolver: zodResolver(uangMasukSchema),
    defaultValues: {
      nomorStruk,
      tanggal: today,
      jumlahDiterima: 0,
      metodePembayaran: 'cash',
      akunId: akunList[0]?.id || '',
    },
  });

  const pihakOptions = [
    { value: '', label: 'Tanpa Pihak (Umum)' },
    ...pihakList.map((p) => ({ value: p.id, label: p.namaLengkap })),
  ];
  const akunOptions = akunList.map((a) => ({
    value: a.id,
    label: a.namaPemegang || a.namaBank || 'Kas Tunai',
  }));

  const onSubmit = async (data: UangMasukFormData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    const pihak = pihakList.find((p) => p.id === data.pihakId);
    addUangMasuk({
      ...data,
      namaPihak: pihak?.namaLengkap,
    });
    toast.success(`Uang masuk ${data.nomorStruk} berhasil disimpan`);
    reset();
    setModalOpen(false);
    setLoading(false);
  };

  return (
    <div className="space-y-4 max-w-screen-xl">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-xl font-semibold text-slate-800">
          Uang Masuk {uangMasukList.length > 0 && `(${uangMasukList.length})`}
        </h1>
        <Button size="sm" leftIcon={<Plus size={14} />} onClick={() => setModalOpen(true)}>
          Tambah Uang Masuk
        </Button>
      </div>

      {uangMasukList.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200">
          <EmptyState
            icon={<ArrowDownLeft size={28} />}
            title="Belum Ada Uang Masuk"
            description="Catat penerimaan uang dari pelanggan atau sumber lainnya."
            action={
              <Button size="sm" leftIcon={<Plus size={14} />} onClick={() => setModalOpen(true)}>
                Tambah Uang Masuk
              </Button>
            }
          />
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">No Struk</th>
                  <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">Pihak</th>
                  <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">Tanggal</th>
                  <th className="text-right text-xs font-semibold text-slate-500 px-4 py-3">Jumlah</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {uangMasukList.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 text-sm font-medium text-emerald-600">{u.nomorStruk}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{u.namaPihak || '-'}</td>
                    <td className="px-4 py-3 text-sm text-slate-500">{formatTanggalPendek(u.tanggal)}</td>
                    <td className="px-4 py-3 text-right text-sm font-semibold text-emerald-600">{formatRupiah(u.jumlahDiterima)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal Uang Masuk */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Tambah Uang Masuk"
        size="md"
        footer={
          <Button
            type="submit"
            form="form-uang-masuk"
            className="w-full"
            loading={loading}
          >
            Simpan Uang Masuk
          </Button>
        }
      >
        <form id="form-uang-masuk" onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Nomor Struk"
              required
              error={errors.nomorStruk?.message}
              {...register('nomorStruk')}
            />
            <Input
              type="date"
              label="Tanggal"
              required
              error={errors.tanggal?.message}
              {...register('tanggal')}
            />
          </div>

          <Controller
            name="pihakId"
            control={control}
            render={({ field }) => (
              <Dropdown
                label="Nama Pihak (opsional)"
                value={field.value || ''}
                onChange={field.onChange}
                options={pihakOptions}
              />
            )}
          />

          <Controller
            name="jumlahDiterima"
            control={control}
            render={({ field }) => (
              <CurrencyInput
                label="Jumlah Diterima"
                value={field.value}
                onChange={field.onChange}
                error={errors.jumlahDiterima?.message}
              />
            )}
          />

          <Controller
            name="akunId"
            control={control}
            render={({ field }) => (
              <Dropdown
                label="Metode Pembayaran / Akun"
                value={field.value}
                onChange={field.onChange}
                options={akunOptions}
                error={errors.akunId?.message}
              />
            )}
          />

          <div>
            <label className="text-xs font-medium text-slate-600 block mb-1">Keterangan (opsional)</label>
            <textarea
              rows={2}
              placeholder="Keterangan tambahan..."
              className="w-full px-3 py-2 text-sm text-slate-800 bg-white rounded-lg border border-slate-200 outline-none placeholder:text-slate-400 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 resize-none"
              {...register('keterangan')}
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
