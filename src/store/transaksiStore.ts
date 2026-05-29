'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { FakturPenjualan, UangMasuk, Penawaran } from '@/types';
import { generateId, toISODate } from '@/lib/utils';
import { useInventarisStore } from './inventarisStore';
import { usePihakStore } from './pihakStore';
import { useAkunStore } from './akunStore';

interface TransaksiState {
  fakturList: FakturPenjualan[];
  uangMasukList: UangMasuk[];
  penawaranList: Penawaran[];

  addFaktur: (data: Omit<FakturPenjualan, 'id' | 'createdAt'>) => void;
  updateFaktur: (id: string, data: Partial<FakturPenjualan>) => void;
  deleteFaktur: (id: string) => void;
  getFakturById: (id: string) => FakturPenjualan | undefined;

  addUangMasuk: (data: Omit<UangMasuk, 'id' | 'createdAt'>) => void;
  deleteUangMasuk: (id: string) => void;

  addPenawaran: (data: Omit<Penawaran, 'id' | 'createdAt'>) => void;
  updatePenawaran: (id: string, data: Partial<Penawaran>) => void;
  deletePenawaran: (id: string) => void;
  konversiPenawaranKeFaktur: (penawaranId: string) => string | null;

  // Stats
  getTotalPenjualanBulanIni: () => number;
}

export const useTransaksiStore = create<TransaksiState>()(
  persist(
    (set, get) => ({
      fakturList: [],
      uangMasukList: [],
      penawaranList: [],

      addFaktur: (data) => {
        const faktur: FakturPenjualan = {
          ...data,
          id: generateId(),
          createdAt: toISODate(new Date()),
        };
        set((state) => ({ fakturList: [faktur, ...state.fakturList] }));

        // Business logic
        const inventarisStore = useInventarisStore.getState();
        const pihakStore = usePihakStore.getState();
        const akunStore = useAkunStore.getState();

        // 1. Kurangi stok produk
        faktur.items.forEach((item) => {
          const barang = inventarisStore.getBarangById(item.barangId);
          if (barang?.jenis === 'produk') {
            inventarisStore.updateStok(item.barangId, -item.kuantitas);
          }
        });

        // 2. Update piutang pihak
        if (faktur.status === 'belum_lunas') {
          pihakStore.updateSaldo(faktur.pihakId, faktur.jumlahTotal, 'tambah_piutang');
        } else {
          // Langsung update saldo kas jika lunas
          if (faktur.akunId) {
            akunStore.updateSaldo(faktur.akunId, faktur.jumlahTotal, 'tambah');
            akunStore.addTransaksi({
              akunId: faktur.akunId,
              tanggal: faktur.tanggal,
              keterangan: `Penjualan - ${faktur.namaPihak}`,
              referensi: faktur.noFaktur,
              masuk: faktur.jumlahTotal,
              keluar: 0,
              saldo: akunStore.getAkunById(faktur.akunId)?.saldoBerjalan ?? 0,
            });
          }
        }
      },

      updateFaktur: (id, data) => {
        set((state) => ({
          fakturList: state.fakturList.map((f) =>
            f.id === id ? { ...f, ...data } : f
          ),
        }));
      },

      deleteFaktur: (id) => {
        set((state) => ({
          fakturList: state.fakturList.filter((f) => f.id !== id),
        }));
      },

      getFakturById: (id) => get().fakturList.find((f) => f.id === id),

      addUangMasuk: (data) => {
        const uang: UangMasuk = {
          ...data,
          id: generateId(),
          createdAt: toISODate(new Date()),
        };
        set((state) => ({
          uangMasukList: [uang, ...state.uangMasukList],
        }));

        // Business logic
        const akunStore = useAkunStore.getState();
        const pihakStore = usePihakStore.getState();

        // 1. Tambah saldo akun kas
        akunStore.updateSaldo(uang.akunId, uang.jumlahDiterima, 'tambah');
        akunStore.addTransaksi({
          akunId: uang.akunId,
          tanggal: uang.tanggal,
          keterangan: uang.keterangan || `Uang Masuk${uang.namaPihak ? ` - ${uang.namaPihak}` : ''}`,
          referensi: uang.nomorStruk,
          masuk: uang.jumlahDiterima,
          keluar: 0,
          saldo: akunStore.getAkunById(uang.akunId)?.saldoBerjalan ?? 0,
        });

        // 2. Kurangi piutang pihak
        if (uang.pihakId) {
          pihakStore.updateSaldo(uang.pihakId, uang.jumlahDiterima, 'kurangi_piutang');
        }
      },

      deleteUangMasuk: (id) => {
        set((state) => ({
          uangMasukList: state.uangMasukList.filter((u) => u.id !== id),
        }));
      },

      addPenawaran: (data) => {
        const penawaran: Penawaran = {
          ...data,
          id: generateId(),
          createdAt: toISODate(new Date()),
        };
        set((state) => ({
          penawaranList: [penawaran, ...state.penawaranList],
        }));
      },

      updatePenawaran: (id, data) => {
        set((state) => ({
          penawaranList: state.penawaranList.map((p) =>
            p.id === id ? { ...p, ...data } : p
          ),
        }));
      },

      deletePenawaran: (id) => {
        set((state) => ({
          penawaranList: state.penawaranList.filter((p) => p.id !== id),
        }));
      },

      konversiPenawaranKeFaktur: (penawaranId) => {
        const penawaran = get().penawaranList.find((p) => p.id === penawaranId);
        if (!penawaran) return null;

        const fakturData: Omit<FakturPenjualan, 'id' | 'createdAt'> = {
          noFaktur: `INV-${Date.now()}`,
          pihakId: penawaran.pihakId,
          namaPihak: penawaran.namaPihak,
          tanggal: penawaran.tanggal,
          items: penawaran.items,
          subTotal: penawaran.subTotal,
          diskonTotal: penawaran.diskonTotal,
          jumlahTotal: penawaran.jumlahTotal,
          metodePembayaran: penawaran.metodePembayaran,
          catatan: penawaran.catatan,
          status: 'belum_lunas',
        };

        get().addFaktur(fakturData);
        get().updatePenawaran(penawaranId, { statusPenawaran: 'dikonversi' });
        return fakturData.noFaktur;
      },

      getTotalPenjualanBulanIni: () => {
        const now = new Date();
        return get()
          .fakturList.filter((f) => {
            const d = new Date(f.tanggal);
            return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
          })
          .reduce((sum, f) => sum + f.jumlahTotal, 0);
      },
    }),
    { name: 'langgeng-transaksi' }
  )
);
