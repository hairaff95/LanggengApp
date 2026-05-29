// All TypeScript interfaces for LanggengApp

export type JenisPihak = 'pelanggan' | 'pemasok';
export type StatusSaldo = 'terima' | 'bayar';

export interface Pihak {
  id: string;
  foto?: string;
  namaLengkap: string;
  nomorTelepon?: string;
  alamat?: string;
  catatan?: string;
  jenis: JenisPihak;
  saldoAwal: number;
  statusSaldo: StatusSaldo;
  perTanggal: string; // ISO date string
  saldoBerjalan: number;
  createdAt: string;
}

export type JenisBarang = 'produk' | 'layanan';

export interface Barang {
  id: string;
  foto?: string;
  namaBarang: string;
  kategori: string;
  jenis: JenisBarang;
  stokAwal: number;
  stokBerjalan: number;
  satuanUkur: string;
  hargaJual: number;
  hargaBeli: number;
  peringatanStokRendah: boolean;
  batasStokRendah?: number;
  barcode?: string;
  mrp?: number;
  createdAt: string;
}

export type MetodePembayaran = 'cash' | 'transfer' | 'ewallet';
export type StatusFaktur = 'lunas' | 'belum_lunas';
export type TipeDiskon = 'persen' | 'rupiah';

export interface ItemFaktur {
  barangId: string;
  namaBarang: string;
  kuantitas: number;
  tarif: number;
  diskon: number;
  tipeDiskon: TipeDiskon;
  jumlah: number;
}

export interface FakturPenjualan {
  id: string;
  noFaktur: string;
  pihakId: string;
  namaPihak: string;
  tanggal: string;
  items: ItemFaktur[];
  subTotal: number;
  diskonTotal: number;
  jumlahTotal: number;
  metodePembayaran: MetodePembayaran;
  akunId?: string;
  catatan?: string;
  lampiran?: string;
  status: StatusFaktur;
  createdAt: string;
}

export type StatusPenawaran = 'draft' | 'terkirim' | 'dikonversi';

export interface Penawaran {
  id: string;
  noPenawaran: string;
  pihakId: string;
  namaPihak: string;
  tanggal: string;
  items: ItemFaktur[];
  subTotal: number;
  diskonTotal: number;
  jumlahTotal: number;
  metodePembayaran: MetodePembayaran;
  catatan?: string;
  lampiran?: string;
  statusPenawaran: StatusPenawaran;
  createdAt: string;
}

export interface UangMasuk {
  id: string;
  nomorStruk: string;
  tanggal: string;
  pihakId?: string;
  namaPihak?: string;
  jumlahDiterima: number;
  metodePembayaran: string;
  akunId: string;
  keterangan?: string;
  lampiran?: string;
  createdAt: string;
}

export type JenisAkun = 'bank' | 'cash' | 'credit_card';

export interface AkunKas {
  id: string;
  jenisAkun: JenisAkun;
  namaBank?: string;
  namaPemegang?: string;
  nomorRekening?: string;
  saldoAwal: number;
  saldoBerjalan: number;
  createdAt: string;
}

export type Tema = 'terang' | 'klasik' | 'gelap';
export type Bahasa = 'id' | 'en';
export type MataUang = 'IDR' | 'USD';
export type PosisiMataUang = 'mulai' | 'akhir';
export type FormatWaktu = '24h' | '12h';

export interface Preferences {
  tema: Tema;
  bahasa: Bahasa;
  matauang: MataUang;
  posisiMataUang: PosisiMataUang;
  formatTanggal: string;
  formatWaktu: FormatWaktu;
  pemisahRibuan: '.' | ',';
  pemisahDesimal: ',' | '.';
  modeprivasi: boolean;
  kunciAplikasi: boolean;
}

export interface FeatureToggles {
  unggahGambarPihak: boolean;
  kategoriPihak: boolean;
  pindaiBarcode: boolean;
  unggahGambarBarang: boolean;
  hargaGrosir: boolean;
  mrp: boolean;
  lokasiBarang: boolean;
  hargaPerPelanggan: boolean;
  dialogPeringatanStok: boolean;
  satuanDefault: boolean;
  presisiDesimal: number;
  penjualanTunaiDefault: boolean;
  pengingatJatuhTempo: boolean;
  pemasukanLain: boolean;
  awalanTransaksi: boolean;
  awalanPenjualan: string;
  awalanReturPenjualan: string;
  awalanUangMasuk: string;
  awalanPenawaran: string;
}

export interface JurnalEntry {
  id: string;
  tanggal: string;
  referensi: string;
  keterangan: string;
  debit: number;
  kredit: number;
  saldo: number;
  akunId: string;
}

export interface TransaksiAkun {
  id: string;
  akunId: string;
  tanggal: string;
  keterangan: string;
  referensi: string;
  masuk: number;
  keluar: number;
  saldo: number;
  createdAt: string;
}
