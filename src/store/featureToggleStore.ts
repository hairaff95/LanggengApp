'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { FeatureToggles } from '@/types';

interface FeatureToggleState extends FeatureToggles {
  setToggle: (key: keyof FeatureToggles, value: boolean | number | string) => void;
}

const defaultToggles: FeatureToggles = {
  // Pihak
  unggahGambarPihak: true,
  kategoriPihak: false,

  // Inventaris
  pindaiBarcode: false,
  unggahGambarBarang: true,
  hargaGrosir: false,
  mrp: false,
  lokasiBarang: false,
  hargaPerPelanggan: false,
  dialogPeringatanStok: true,
  satuanDefault: false,
  presisiDesimal: 2,

  // Transaksi
  penjualanTunaiDefault: false,
  pengingatJatuhTempo: false,
  pemasukanLain: true,
  awalanTransaksi: true,
  awalanPenjualan: 'INV',
  awalanReturPenjualan: 'RET',
  awalanUangMasuk: 'RCP',
  awalanPenawaran: 'QUO',
};

export const useFeatureToggleStore = create<FeatureToggleState>()(
  persist(
    (set) => ({
      ...defaultToggles,
      setToggle: (key, value) =>
        set((state) => ({ ...state, [key]: value })),
    }),
    { name: 'langgeng-features' }
  )
);
