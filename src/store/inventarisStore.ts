'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Barang } from '@/types';
import { generateId, toISODate } from '@/lib/utils';

interface InventarisState {
  barangList: Barang[];
  addBarang: (data: Omit<Barang, 'id' | 'stokBerjalan' | 'createdAt'>) => void;
  updateBarang: (id: string, data: Partial<Barang>) => void;
  deleteBarang: (id: string) => void;
  updateStok: (id: string, delta: number) => void;
  getBarangById: (id: string) => Barang | undefined;
  kategoriList: string[];
  addKategori: (kategori: string) => void;
}

export const useInventarisStore = create<InventarisState>()(
  persist(
    (set, get) => ({
      barangList: [],
      kategoriList: ['General', 'Makanan', 'Minuman', 'Elektronik', 'Pakaian'],
      addBarang: (data) => {
        const barang: Barang = {
          ...data,
          id: generateId(),
          stokBerjalan: data.stokAwal,
          createdAt: toISODate(new Date()),
        };
        set((state) => ({ barangList: [...state.barangList, barang] }));
      },
      updateBarang: (id, data) => {
        set((state) => ({
          barangList: state.barangList.map((b) =>
            b.id === id ? { ...b, ...data } : b
          ),
        }));
      },
      deleteBarang: (id) => {
        set((state) => ({
          barangList: state.barangList.filter((b) => b.id !== id),
        }));
      },
      updateStok: (id, delta) => {
        set((state) => ({
          barangList: state.barangList.map((b) =>
            b.id === id
              ? { ...b, stokBerjalan: Math.max(0, b.stokBerjalan + delta) }
              : b
          ),
        }));
      },
      getBarangById: (id) => get().barangList.find((b) => b.id === id),
      addKategori: (kategori) => {
        set((state) => ({
          kategoriList: state.kategoriList.includes(kategori)
            ? state.kategoriList
            : [...state.kategoriList, kategori],
        }));
      },
    }),
    { name: 'langgeng-inventaris' }
  )
);
