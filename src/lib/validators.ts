import { z } from 'zod';

// Schema Pihak
export const pihakSchema = z.object({
  foto: z.string().optional(),
  namaLengkap: z
    .string()
    .min(2, 'Nama minimal 2 karakter')
    .max(100, 'Nama maksimal 100 karakter'),
  nomorTelepon: z
    .string()
    .regex(/^[0-9+\-() ]*$/, 'Format nomor telepon tidak valid')
    .optional()
    .or(z.literal('')),
  jenis: z.enum(['pelanggan', 'pemasok']),
  saldoAwal: z.number().min(0).max(999_999_999_999),
  statusSaldo: z.enum(['terima', 'bayar']),
  perTanggal: z.string(),
  alamat: z.string().optional(),
  catatan: z.string().optional(),
});

export type PihakFormData = z.infer<typeof pihakSchema>;

// Schema Barang
export const barangSchema = z.object({
  foto: z.string().optional(),
  namaBarang: z
    .string()
    .min(2, 'Nama minimal 2 karakter')
    .max(100, 'Nama maksimal 100 karakter'),
  kategori: z.string().default('General'),
  jenis: z.enum(['produk', 'layanan']),
  stokAwal: z.number().min(0),
  satuanUkur: z.string().min(1, 'Satuan ukur wajib diisi'),
  hargaJual: z.number().min(0),
  hargaBeli: z.number().min(0),
  peringatanStokRendah: z.boolean().default(false),
  batasStokRendah: z.number().min(0).optional(),
});

export type BarangFormData = z.infer<typeof barangSchema>;

// Schema Item Faktur
export const itemFakturSchema = z.object({
  barangId: z.string(),
  namaBarang: z.string().min(1, 'Nama barang wajib diisi'),
  kuantitas: z.number().min(0.001, 'Kuantitas harus lebih dari 0'),
  tarif: z.number().min(0),
  diskon: z.number().min(0),
  tipeDiskon: z.enum(['persen', 'rupiah']),
  jumlah: z.number().min(0),
});

// Schema Faktur Penjualan
export const fakturSchema = z.object({
  pihakId: z.string().min(1, 'Pilih pihak terlebih dahulu'),
  noFaktur: z.string().min(1, 'Nomor faktur wajib diisi'),
  tanggal: z.string(),
  items: z
    .array(itemFakturSchema)
    .min(1, 'Minimal 1 item penagihan'),
  metodePembayaran: z.enum(['cash', 'transfer', 'ewallet']),
  akunId: z.string().optional(),
  catatan: z.string().optional(),
  lampiran: z.string().optional(),
  status: z.enum(['lunas', 'belum_lunas']),
});

export type FakturFormData = z.infer<typeof fakturSchema>;

// Schema Uang Masuk
export const uangMasukSchema = z.object({
  nomorStruk: z.string().min(1, 'Nomor struk wajib diisi'),
  tanggal: z.string(),
  pihakId: z.string().optional(),
  jumlahDiterima: z.number().min(1, 'Jumlah diterima harus lebih dari 0'),
  metodePembayaran: z.string().min(1, 'Pilih metode pembayaran'),
  akunId: z.string().min(1, 'Pilih akun kas'),
  keterangan: z.string().optional(),
  lampiran: z.string().optional(),
});

export type UangMasukFormData = z.infer<typeof uangMasukSchema>;

// Schema Akun Kas
export const akunKasSchema = z.object({
  jenisAkun: z.enum(['bank', 'cash', 'credit_card']),
  namaBank: z.string().optional(),
  namaPemegang: z.string().optional(),
  nomorRekening: z.string().optional(),
  saldoAwal: z.number().min(0),
});

export type AkunKasFormData = z.infer<typeof akunKasSchema>;
