import { Pihak } from '@/types';

// Parse data Excel/CSV ke format Pihak
export function parseExcelPihak(rows: (string | number | null)[][]): Partial<Pihak>[] {
  if (rows.length < 2) return [];
  const [, ...data] = rows;
  return data
    .filter((row) => row[0]) // skip baris kosong
    .map((row) => ({
      namaLengkap: String(row[0] || ''),
      nomorTelepon: row[1] ? String(row[1]) : undefined,
      jenis:
        String(row[2] || '').toLowerCase() === 'pemasok'
          ? 'pemasok'
          : 'pelanggan',
      saldoAwal: Number(row[3]) || 0,
      statusSaldo:
        String(row[4] || '').toLowerCase() === 'bayar' ? 'bayar' : 'terima',
      alamat: row[5] ? String(row[5]) : undefined,
    }));
}

// Generate template Excel untuk import pihak
export function getTemplatePihak(): (string | number)[][] {
  return [
    ['Nama Pihak', 'Nomor Telepon', 'Jenis', 'Saldo Awal', 'Status', 'Alamat'],
    ['Contoh Pelanggan', '08123456789', 'pelanggan', 1000000, 'terima', 'Jl. Contoh No. 1'],
    ['Contoh Pemasok', '08987654321', 'pemasok', 500000, 'bayar', 'Jl. Pemasok No. 2'],
  ];
}
