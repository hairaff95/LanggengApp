'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Pihak } from '@/types';
import { generateId, toISODate } from '@/lib/utils';

interface PihakState {
  pihakList: Pihak[];
  addPihak: (data: Omit<Pihak, 'id' | 'saldoBerjalan' | 'createdAt'>) => void;
  updatePihak: (id: string, data: Partial<Pihak>) => void;
  deletePihak: (id: string) => void;
  updateSaldo: (
    id: string,
    jumlah: number,
    tipe: 'tambah_piutang' | 'kurangi_piutang' | 'tambah_hutang' | 'kurangi_hutang'
  ) => void;
  getPihakById: (id: string) => Pihak | undefined;
}

export const usePihakStore = create<PihakState>()(
  persist(
    (set, get) => ({
      pihakList: [],
      addPihak: (data) => {
        const pihak: Pihak = {
          ...data,
          id: generateId(),
          saldoBerjalan: data.saldoAwal,
          createdAt: toISODate(new Date()),
        };
        set((state) => ({ pihakList: [...state.pihakList, pihak] }));
      },
      updatePihak: (id, data) => {
        set((state) => ({
          pihakList: state.pihakList.map((p) =>
            p.id === id ? { ...p, ...data } : p
          ),
        }));
      },
      deletePihak: (id) => {
        set((state) => ({
          pihakList: state.pihakList.filter((p) => p.id !== id),
        }));
      },
      updateSaldo: (id, jumlah, tipe) => {
        set((state) => ({
          pihakList: state.pihakList.map((p) => {
            if (p.id !== id) return p;
            let newSaldo = p.saldoBerjalan;
            if (tipe === 'tambah_piutang') newSaldo += jumlah;
            if (tipe === 'kurangi_piutang') newSaldo = Math.max(0, newSaldo - jumlah);
            if (tipe === 'tambah_hutang') newSaldo += jumlah;
            if (tipe === 'kurangi_hutang') newSaldo = Math.max(0, newSaldo - jumlah);
            return { ...p, saldoBerjalan: newSaldo };
          }),
        }));
      },
      getPihakById: (id) => get().pihakList.find((p) => p.id === id),
    }),
    { name: 'langgeng-pihak' }
  )
);
