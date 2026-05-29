import { TipeDiskon } from '@/types';

// Format mata uang Indonesia
export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Format angka biasa (tanpa Rp)
export function formatAngka(amount: number): string {
  return new Intl.NumberFormat('id-ID').format(amount);
}

// Parse string Rupiah ke number
export function parseRupiah(str: string): number {
  const cleaned = str.replace(/[^0-9]/g, '');
  return parseInt(cleaned, 10) || 0;
}

// Format tanggal Indonesia
export function formatTanggal(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d);
}

// Format tanggal pendek
export function formatTanggalPendek(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(d);
}

// Format hari ini (Hari, DD Bulan YYYY)
export function formatHariIni(): string {
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());
}

// Auto-increment nomor transaksi
export function generateNomor(awalan: string, existingList: string[]): string {
  const filtered = existingList.filter((n) => n.startsWith(awalan + '-'));
  const max =
    filtered.length > 0
      ? Math.max(
          ...filtered.map((n) => {
            const num = n.replace(awalan + '-', '');
            return parseInt(num, 10) || 0;
          })
        )
      : 0;
  return `${awalan}-${String(max + 1).padStart(3, '0')}`;
}

// Kalkulasi jumlah item faktur
export function hitungJumlahItem(
  qty: number,
  tarif: number,
  diskon: number,
  tipeDiskon: TipeDiskon
): number {
  const subtotal = qty * tarif;
  const potongan =
    tipeDiskon === 'persen' ? (subtotal * diskon) / 100 : diskon;
  return Math.max(0, subtotal - potongan);
}

// Generate ID unik
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Format tanggal ke ISO string (untuk disimpan)
export function toISODate(date: Date): string {
  return date.toISOString();
}

// Kelas CSS kondisional (cn utility)
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Inisial nama
export function getInisial(nama: string): string {
  return nama
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

// Singkat angka besar (1.5 jt, 2 M)
export function formatSingkat(amount: number): string {
  if (amount >= 1_000_000_000) return `${(amount / 1_000_000_000).toFixed(1)} M`;
  if (amount >= 1_000_000) return `${(amount / 1_000_000).toFixed(1)} jt`;
  if (amount >= 1_000) return `${(amount / 1_000).toFixed(0)} rb`;
  return String(amount);
}
