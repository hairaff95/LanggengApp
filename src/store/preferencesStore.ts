'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Preferences } from '@/types';

interface PreferencesState extends Preferences {
  setTema: (tema: Preferences['tema']) => void;
  setBahasa: (bahasa: Preferences['bahasa']) => void;
  setMatauang: (matauang: Preferences['matauang']) => void;
  setPreferences: (data: Partial<Preferences>) => void;
}

const defaultPreferences: Preferences = {
  tema: 'terang',
  bahasa: 'id',
  matauang: 'IDR',
  posisiMataUang: 'mulai',
  formatTanggal: 'DD MMM YYYY',
  formatWaktu: '24h',
  pemisahRibuan: '.',
  pemisahDesimal: ',',
  modeprivasi: false,
  kunciAplikasi: false,
};

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      ...defaultPreferences,
      setTema: (tema) => set({ tema }),
      setBahasa: (bahasa) => set({ bahasa }),
      setMatauang: (matauang) => set({ matauang }),
      setPreferences: (data) => set((state) => ({ ...state, ...data })),
    }),
    { name: 'langgeng-preferences' }
  )
);
