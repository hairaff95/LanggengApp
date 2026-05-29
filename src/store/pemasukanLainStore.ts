'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { generateId, toISODate } from '@/lib/utils';
import { useAkunStore } from './akunStore';

export interface PemasukanLain {
  id: string;
  noPemasukan: string;
  tanggal: string;
  kategori: string;
  jumlahTotal: number;
  metodePembayaran: string;
  keterangan?: string;
  lampiran?: string;
  akunId: string;
  createdAt: string;
}

interface PemasukanLainState {
  pemasukanList: PemasukanLain[];
  addPemasukan: (data: Omit<PemasukanLain, 'id' | 'createdAt'>) => void;
  deletePemasukan: (id: string) => void;
  getNoPemasukan: () => string;
}

export const usePemasukanLainStore = create<PemasukanLainState>()(
  persist(
    (set, get) => ({
      pemasukanList: [],

      addPemasukan: (data) => {
        const item: PemasukanLain = {
          ...data,
          id: generateId(),
          createdAt: toISODate(new Date()),
        };
        set((state) => ({ pemasukanList: [item, ...state.pemasukanList] }));

        // Update akun saldo
        const akunStore = useAkunStore.getState();
        akunStore.updateSaldo(data.akunId, data.jumlahTotal, 'tambah');
        akunStore.addTransaksi({
          akunId: data.akunId,
          tanggal: data.tanggal,
          keterangan: `Pemasukan Lain - ${data.kategori}`,
          referensi: data.noPemasukan,
          masuk: data.jumlahTotal,
          keluar: 0,
          saldo: akunStore.getAkunById(data.akunId)?.saldoBerjalan ?? 0,
        });
      },

      deletePemasukan: (id) => {
        set((state) => ({
          pemasukanList: state.pemasukanList.filter((p) => p.id !== id),
        }));
      },

      getNoPemasukan: () => {
        const list = get().pemasukanList;
        const count = list.length + 1;
        return `PMS-${String(count).padStart(3, '0')}`;
      },
    }),
    { name: 'langgeng-pemasukan-lain' }
  )
);
