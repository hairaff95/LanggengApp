'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AkunKas, TransaksiAkun } from '@/types';
import { generateId, toISODate } from '@/lib/utils';

interface AkunState {
  akunList: AkunKas[];
  transaksiList: TransaksiAkun[];
  addAkun: (data: Omit<AkunKas, 'id' | 'saldoBerjalan' | 'createdAt'>) => void;
  updateAkun: (id: string, data: Partial<AkunKas>) => void;
  deleteAkun: (id: string) => void;
  updateSaldo: (id: string, jumlah: number, tipe: 'tambah' | 'kurangi') => void;
  addTransaksi: (transaksi: Omit<TransaksiAkun, 'id' | 'createdAt'>) => void;
  getTotalSaldo: () => number;
  getAkunById: (id: string) => AkunKas | undefined;
  getTransaksiByAkun: (akunId: string) => TransaksiAkun[];
}

export const useAkunStore = create<AkunState>()(
  persist(
    (set, get) => ({
      akunList: [
        {
          id: 'default-cash',
          jenisAkun: 'cash',
          namaPemegang: 'Kas Tunai',
          saldoAwal: 0,
          saldoBerjalan: 0,
          createdAt: toISODate(new Date()),
        },
      ],
      transaksiList: [],
      addAkun: (data) => {
        const akun: AkunKas = {
          ...data,
          id: generateId(),
          saldoBerjalan: data.saldoAwal,
          createdAt: toISODate(new Date()),
        };
        set((state) => ({ akunList: [...state.akunList, akun] }));
      },
      updateAkun: (id, data) => {
        set((state) => ({
          akunList: state.akunList.map((a) =>
            a.id === id ? { ...a, ...data } : a
          ),
        }));
      },
      deleteAkun: (id) => {
        if (id === 'default-cash') return;
        set((state) => ({
          akunList: state.akunList.filter((a) => a.id !== id),
        }));
      },
      updateSaldo: (id, jumlah, tipe) => {
        set((state) => ({
          akunList: state.akunList.map((a) => {
            if (a.id !== id) return a;
            const newSaldo =
              tipe === 'tambah'
                ? a.saldoBerjalan + jumlah
                : Math.max(0, a.saldoBerjalan - jumlah);
            return { ...a, saldoBerjalan: newSaldo };
          }),
        }));
      },
      addTransaksi: (data) => {
        const transaksi: TransaksiAkun = {
          ...data,
          id: generateId(),
          createdAt: toISODate(new Date()),
        };
        set((state) => ({
          transaksiList: [transaksi, ...state.transaksiList],
        }));
      },
      getTotalSaldo: () =>
        get().akunList.reduce((sum, a) => sum + a.saldoBerjalan, 0),
      getAkunById: (id) => get().akunList.find((a) => a.id === id),
      getTransaksiByAkun: (akunId) =>
        get().transaksiList.filter((t) => t.akunId === akunId),
    }),
    { name: 'langgeng-akun' }
  )
);
