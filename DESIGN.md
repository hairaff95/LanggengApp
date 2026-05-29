# LanggengApp — Full-Stack Accounting Platform
## Blueprint Arsitektur & Spesifikasi Lengkap untuk AI Agent
**Versi**: 2.0 | **Terakhir Diperbarui**: 25 Mei 2026
**Referensi UI**: myBisnis (https://web.mybisnisapp.com)
**Target**: Aplikasi pembukuan digital minimalist, responsif penuh di semua device

---

## BAGIAN 0 — STACK TEKNOLOGI WAJIB

```
Framework    : Next.js 14+ (App Router)
Styling      : Tailwind CSS v3 + CSS Variables
State Global : Zustand (persisted via localStorage)
Icons        : Lucide React
Charts       : Recharts
Form         : React Hook Form + Zod (validasi)
Date Picker  : react-day-picker
File Import  : SheetJS (xlsx) / PapaParse (csv)
Animasi      : Framer Motion (transisi halaman & modal)
Font         : Geist Sans (judul) + DM Sans (body) — via Google Fonts / next/font
Warna Primer : Emerald-500 (#10B981) — konsisten di semua elemen aktif
```

**Catatan Penting untuk AI Agent:**
- Semua server actions menggunakan Next.js `'use server'`
- Semua client components yang butuh interaktivitas wajib `'use client'`
- Tidak menggunakan library UI eksternal (shadcn/MUI) — bangun komponen dari scratch dengan Tailwind
- Tidak ada database eksternal — semua state disimpan di Zustand + localStorage

---

## BAGIAN 1 — PANDUAN RESPONSIF (WAJIB DIIMPLEMENTASI)

### Breakpoint System
```
Mobile   : < 768px   (sm) → Layout single column, sidebar tersembunyi
Tablet   : 768–1024px (md) → Layout hybrid, sidebar collapsible
Desktop  : > 1024px  (lg) → Layout full split sidebar + content
```

### Aturan Responsif Global
| Elemen | Mobile | Tablet | Desktop |
|---|---|---|---|
| Sidebar | Hidden, buka via hamburger (drawer overlay) | Collapsible icon-only (64px) | Full width 260px |
| Top Header | Hanya hamburger + logo + avatar | Hamburger + search + avatar | Full: search + semua ikon |
| Grid Metrik Dashboard | 2 kolom | 3 kolom | 5 kolom |
| Grid Laporan | 1 kolom | 2 kolom | 4 kolom |
| Modal Form | Full screen (100vw/100vh) | Center 90% lebar | Center max-w-lg |
| Tabel Faktur | Horizontal scroll (`overflow-x-auto`) | Horizontal scroll | Full table |
| Tombol Footer Faktur | Fixed bottom bar full width | Fixed bottom bar full width | Inline di bawah form |
| Settings Layout | Single column | Single column | Split 240px + content |

### Implementasi Mobile Drawer Sidebar
```jsx
// Sidebar mobile: gunakan state `sidebarOpen` di Zustand
// Desktop: always visible (lg:flex)
// Mobile: absolute overlay dengan backdrop blur
<div className={`
  fixed inset-0 z-50 lg:hidden
  ${sidebarOpen ? 'visible' : 'invisible'}
`}>
  <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeSidebar} />
  <aside className={`
    absolute left-0 top-0 h-full w-[260px] bg-white transition-transform duration-300
    ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
  `}>
    {/* isi sidebar */}
  </aside>
</div>
```

### Bottom Navigation Mobile (Khusus < 768px)
Tampilkan bottom tab bar permanen di bawah layar menggantikan sidebar:
```
[ Dasbor ] [ Pihak ] [ + Tambah ] [ Inventaris ] [ Laporan ]
```
- Tombol tengah `+ Tambah` berwarna Emerald-500 (menonjol), membuka quick-action sheet
- Icon + label teks kecil (text-xs)
- Active state: warna Emerald-500 pada icon & teks

---

## BAGIAN 2 — DESIGN SYSTEM & TOKEN WARNA

```css
:root {
  /* Brand */
  --color-primary: #10B981;       /* Emerald-500 */
  --color-primary-hover: #059669; /* Emerald-600 */
  --color-primary-light: #D1FAE5; /* Emerald-100 */
  --color-primary-text: #065F46;  /* Emerald-900 */

  /* Neutral */
  --color-text-main: #1E293B;     /* Slate-800 */
  --color-text-sub: #64748B;      /* Slate-500 */
  --color-text-muted: #94A3B8;    /* Slate-400 */
  --color-border: #E2E8F0;        /* Slate-200 */
  --color-surface: #F8FAFC;       /* Slate-50 */
  --color-white: #FFFFFF;

  /* Status */
  --color-danger: #EF4444;
  --color-warning: #F59E0B;
  --color-info: #3B82F6;

  /* Tema */
  --sidebar-bg: #FFFFFF;
  --content-bg: #F8FAFC;
  --card-bg: #FFFFFF;
}

/* Tema Klasik */
[data-theme="classic"] {
  --sidebar-bg: #1E3A5F;
  --sidebar-text: #FFFFFF;
}

/* Tema Gelap */
[data-theme="dark"] {
  --sidebar-bg: #0F172A;
  --content-bg: #1E293B;
  --card-bg: #0F172A;
  --color-text-main: #F1F5F9;
  --color-border: #334155;
}
```

### Komponen Dasar
```
Input aktif/fokus  : border-emerald-500 ring-1 ring-emerald-500
Tombol primer      : bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg px-4 py-2
Tombol outline     : border border-emerald-500 text-emerald-600 rounded-lg
Tombol danger      : bg-red-500 hover:bg-red-600 text-white
Card               : bg-white rounded-xl border border-slate-200 shadow-sm p-4
Badge aktif        : bg-emerald-100 text-emerald-700 text-xs rounded-full px-2 py-0.5
Toggle Switch ON   : bg-emerald-500, Toggle OFF: bg-slate-300
```

---

## BAGIAN 3 — GLOBAL STATE MANAGEMENT (ZUSTAND)

Buat file: `src/store/index.ts` — gabungkan semua slice:

### 3.1 Pihak Store
```typescript
interface Pihak {
  id: string;
  foto?: string;           // URL atau base64
  namaLengkap: string;
  nomorTelepon?: string;
  jenis: 'pelanggan' | 'pemasok';
  saldoAwal: number;
  statusSaldo: 'terima' | 'bayar'; // piutang atau hutang
  perTanggal: Date;
  saldoBerjalan: number;   // dihitung otomatis
  createdAt: Date;
}
```

### 3.2 Inventaris Store
```typescript
interface Barang {
  id: string;
  foto?: string;
  namaBarang: string;
  kategori: string;         // default 'General'
  jenis: 'produk' | 'layanan';
  stokAwal: number;
  stokBerjalan: number;     // dihitung otomatis dari transaksi
  satuanUkur: string;
  hargaJual: number;
  hargaBeli: number;
  peringatanStokRendah: boolean;
  batasStokRendah?: number;
  createdAt: Date;
}
```

### 3.3 Transaksi Store
```typescript
interface FakturPenjualan {
  id: string;
  noFaktur: string;         // auto-increment dengan awalan
  pihakId: string;
  tanggal: Date;
  items: ItemFaktur[];
  subTotal: number;         // kalkulasi otomatis
  diskonTotal: number;
  jumlahTotal: number;      // kalkulasi otomatis
  metodePembayaran: 'cash' | 'transfer' | 'ewallet';
  catatan?: string;
  lampiran?: string;        // URL gambar
  status: 'lunas' | 'belum_lunas';
  createdAt: Date;
}

interface ItemFaktur {
  barangId: string;
  namaBarang: string;
  kuantitas: number;
  tarif: number;
  diskon: number;
  tipeDiskon: 'persen' | 'rupiah';
  jumlah: number;           // kalkulasi otomatis
}

interface UangMasuk {
  id: string;
  nomorStruk: string;
  tanggal: Date;
  pihakId?: string;
  jumlahDiterima: number;
  metodePembayaran: string;
  akunId: string;
  keterangan?: string;
  lampiran?: string;
}

interface Penawaran extends Omit<FakturPenjualan, 'status'> {
  noPenawaran: string;
  statusPenawaran: 'draft' | 'terkirim' | 'dikonversi';
}
```

### 3.4 Akun Store
```typescript
interface AkunKas {
  id: string;
  jenisAkun: 'bank' | 'cash' | 'credit_card';
  namaBank?: string;
  namaPemegang?: string;
  nomorRekening?: string;
  saldoAwal: number;
  saldoBerjalan: number;    // dihitung otomatis dari seluruh transaksi
  createdAt: Date;
}

// Computed:
totalSaldoKas = akun.reduce((sum, a) => sum + a.saldoBerjalan, 0)
```

### 3.5 Preferences Store (persist ke localStorage)
```typescript
interface Preferences {
  tema: 'terang' | 'klasik' | 'gelap';
  bahasa: 'id' | 'en';
  matauang: 'IDR' | 'USD';
  posisiMataUang: 'mulai' | 'akhir';
  formatTanggal: string;    // 'DD MMM YYYY'
  formatWaktu: '24h' | '12h';
  pemisahRibuan: '.' | ',';
  pemisahDesimal: ',' | '.';
  modeprivasi: boolean;
  kunciAplikasi: boolean;
}
```

### 3.6 Feature Toggle Store (persist ke localStorage)
```typescript
interface FeatureToggles {
  // Pihak
  unggahGambarPihak: boolean;      // default: true
  kategoriPihak: boolean;           // default: false

  // Inventaris
  pindaiBarcode: boolean;           // default: false
  unggahGambarBarang: boolean;      // default: true
  hargaGrosir: boolean;             // default: false
  mrp: boolean;                     // default: false
  lokasiBarang: boolean;            // default: false
  hargaPerPelanggan: boolean;       // default: false
  dialogPeringatanStok: boolean;    // default: true
  satuanDefault: boolean;           // default: false
  presisiDesimal: number;           // default: 2

  // Transaksi
  penjualanTunaiDefault: boolean;   // default: false
  pengingatJatuhTempo: boolean;     // default: false
  pemasukanLain: boolean;           // default: true
  awalanTransaksi: boolean;         // default: true
  awalanPenjualan: string;          // default: 'INV'
  awalanReturPenjualan: string;     // default: 'RET'
  awalanUangMasuk: string;          // default: 'RCP'
  awalanPenawaran: string;          // default: 'QUO'
}
```

### 3.7 Aturan Bisnis Otomatis (dipanggil di setiap action store)

```typescript
// Saat FakturPenjualan.simpan():
function onSimpanFaktur(faktur: FakturPenjualan) {
  // 1. Kurangi stok tiap item bertipe 'produk'
  faktur.items.forEach(item => {
    const barang = inventarisStore.getById(item.barangId);
    if (barang?.jenis === 'produk') {
      inventarisStore.updateStok(item.barangId, -item.kuantitas);
    }
  });
  // 2. Tambah piutang pihak (jika belum lunas)
  if (faktur.status === 'belum_lunas') {
    pihakStore.updateSaldo(faktur.pihakId, faktur.jumlahTotal, 'tambah_piutang');
  }
  // 3. Catat di jurnal akuntansi
  transaksiStore.addJurnal(faktur);
}

// Saat UangMasuk.simpan():
function onSimpanUangMasuk(uang: UangMasuk) {
  // 1. Tambah saldo akun kas yang dipilih
  akunStore.updateSaldo(uang.akunId, uang.jumlahDiterima, 'tambah');
  // 2. Kurangi piutang pihak (jika ada pihak terkait)
  if (uang.pihakId) {
    pihakStore.updateSaldo(uang.pihakId, uang.jumlahDiterima, 'kurangi_piutang');
  }
}

// Saat AkunKas.tambah():
function onTambahAkun(akun: AkunKas) {
  // Total saldo dashboard ter-update otomatis karena computed dari store
}
```

---

## BAGIAN 4 — LAYOUT MASTER & SIDEBAR

### 4.1 Struktur Layout Utama
```
/app/layout.tsx
  ├── Sidebar (260px, fixed, hidden di mobile)
  └── Main Wrapper (flex-1)
       ├── TopBar Header (h-14, sticky top-0)
       └── Page Content (flex-1, overflow-y-auto, p-4 lg:p-6)

/app/(dashboard)/layout.tsx  ← wrapper untuk semua halaman app
```

### 4.2 Sidebar — Detail Komponen
```
Lebar          : 260px (desktop), 64px (tablet icon-only), hidden (mobile)
Background     : var(--sidebar-bg) = white (tema terang)
Border kanan   : border-r border-slate-200
Padding        : p-4

── BRANDING ROW ──
Logo: SVG emerald + teks "LanggengApp" font-semibold text-slate-800
Hamburger: tombol ikon Menu (Lucide), hanya tampil di mobile (lg:hidden)

── PROFIL ORGANISASI ──
Card abu-abu rounded-xl p-2 flex items-center gap-2
Avatar: div 32x32 bg-emerald-500 rounded text-white font-bold = "L"
Nama: "langgeng" text-sm font-medium text-slate-800
Sub: "Bisnis Pribadi" text-xs text-slate-500
Ikon: ChevronDown — klik memunculkan dropdown switch entitas

── MENU NAVIGASI ──
Label grup: text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-1

Item menu aktif : bg-emerald-500 text-white rounded-lg
Item menu hover : bg-slate-100 text-slate-700 rounded-lg
Padding item    : px-3 py-2 text-sm font-medium
Ikon + teks     : gap-3, ikon size 18px

GRUP "BISNIS":
  • Dasbor         → /dasbor
  • Pihak          → /pihak
  • Inventaris     → /inventaris
  • Penjualan      → dropdown:
      - Faktur Penjualan → /penjualan/faktur
      - Uang Masuk       → /penjualan/uang-masuk
      - Penawaran Harga  → /penjualan/penawaran
      - Retur Penjualan  → /penjualan/retur
  • Pembelian      → dropdown (sama polanya)
  • Pengeluaran    → /pengeluaran
  • Pemasukan Lain → /pemasukan-lain (tampil jika toggle ON)
  • Kelola Akun    → /kelola-akun

GRUP "MANAJEMEN":
  • Laporan        → /laporan
  • Kelola Staf    → /staf
  • Impor Data     → /impor-data
  • Alat Bisnis    → /alat

GRUP "LAINNYA":
  • Bantuan        → /bantuan
  • Tutorial       → /tutorial
  • Yang Baru      → /changelog
```

### 4.3 Top Header Bar
```
Height     : h-14
Background : bg-white border-b border-slate-200 sticky top-0 z-30
Padding    : px-4 lg:px-6

KIRI   : Hamburger (mobile only) + Breadcrumb halaman aktif
TENGAH : Search bar (hidden di mobile, tampil di tablet+)
         Placeholder: "Cari atau buat apa saja..."
         Shortcut badge: ⌘K (text-xs bg-slate-100 rounded px-1)
         Shortcut keyboard: Ctrl+K / Cmd+K membuka command palette
KANAN  :
  • Bendera IDN + teks "IDN" (bahasa)
  • Ikon Keyboard (shortcuts help)
  • Ikon Bell (notifikasi) + badge merah jika ada
  • Ikon Sun/Moon (toggle tema terang/gelap)
  • Avatar "V" (bg-violet-500 text-white rounded-full w-8 h-8)
    → klik: dropdown profil (Pengaturan, Logout)
```

---

## BAGIAN 5 — HALAMAN-HALAMAN APLIKASI

### HALAMAN 1: Dasbor (`/dasbor`)

**Layout Desktop**: Header sapaan → Row aksi cepat → Grid 5 metrik → 2 kolom (grafik + widget)
**Layout Mobile**: Stack vertikal penuh, grafik full width, widget stack di bawah

#### Row Sapaan & Aksi Cepat
```
Kiri : "Selamat datang, vler coyy 👋" — text-xl font-semibold text-slate-800
        Sub: tanggal hari ini "Senin, 25 Mei 2026" — text-sm text-slate-500
Kanan:
  [⚡ POS Cepat]      bg-white border border-slate-200 + badge merah "Baru" (hidden mobile)
  [+ Tambah Penjualan] bg-emerald-500 text-white
  [+ Tambah Pembelian] bg-blue-500 text-white
  [↕ Tambah Lagi ▾]   bg-white border dropdown — mobile: gabungkan semua ke dropdown ini
```

#### Grid 5 Metrik Finansial
```
Responsif: grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3

Setiap kapsul metrik:
  bg-white rounded-xl border border-slate-200 p-4
  Ikon 36px di kiri (warna sesuai bg strip kiri)
  Nilai: "Rp 0" text-lg font-bold text-slate-800
  Label: text-xs text-slate-500

1. Terima     : strip/ikon hijau emerald, ikon ArrowDownLeft
2. Bayar      : strip/ikon merah,        ikon ArrowUpRight
3. Penjualan  : strip/ikon emerald,      ikon Tag + "(Mei)"
4. Pembelian  : strip/ikon biru,         ikon ShoppingCart + "(Mei)"
5. Pengeluaran: strip/ikon oranye,       ikon Wallet + "(Mei)"
```

#### Layout 2 Kolom Bawah
```
Desktop  : grid-cols-3, kolom kiri span-2, kolom kanan span-1
Mobile   : stack vertikal

KOLOM KIRI — Grafik Arus Kas:
  Card bg-white rounded-xl border p-4
  Header: "Arus Kas (7 Hari Terakhir)" + dropdown filter [Harian|Mingguan|Bulanan]
  Chart: Recharts LineChart atau BarChart
    - Data: 7 titik hari, default semua 0
    - Line 1: "Total Uang Masuk" warna #10B981 + titik hijau di legenda
    - Line 2: "Total Uang Keluar" warna #EF4444 + titik merah di legenda
  Tooltip hover interaktif menampilkan nominal Rp
  Tinggi chart: 200px mobile, 240px desktop

KOLOM KANAN — Widget Stack:
  Widget 1: Total Saldo Kas & Bank
    bg-emerald-50 rounded-xl border border-emerald-200 p-4
    Label: "Total Saldo (Kas & Bank)" text-sm text-emerald-700
    Nilai: computed dari akunStore.totalSaldoKas → format Rp
    Tombol: "Kelola Akun →" text-xs text-emerald-600

  Widget 2: Reminder Telepon
    bg-amber-50 rounded-xl border border-amber-200 p-4
    Ikon Phone amber, teks "Lengkapi Nomor Telepon"
    Tombol: "Klik Di Sini" → navigasi ke /pengaturan/akun

  Widget 3: Pengingat Mendatang
    bg-white rounded-xl border p-4
    Header: "Pengingat Mendatang (0)"
    Empty state: ilustrasi SVG kecil + teks "Belum ada pengingat"
    (Tampil jika toggle pengingatJatuhTempo = ON)
```

---

### HALAMAN 2: Manajemen Pihak (`/pihak`)

**State kosong (empty state)**:
```
Tengah halaman:
  Ilustrasi SVG dokumen/orang abstrak (warna slate)
  Teks: "Tambahkan Pihak Pertama Anda"
  Sub: "Klik tombol tambah pihak baru dan kelola piutang & hutang dengan mereka."
  Tombol: [+ Tambah Pihak Baru] (emerald) [📥 Impor Pihak] (outline)
```

**State ada data**:
```
Header: "Pihak (N)" + tombol [+ Tambah] + [Impor] + [Filter] + [Search bar]
Tab filter: [Semua] [Pelanggan] [Pemasok]
Tabel/List:
  Kolom: Avatar, Nama, Jenis badge, Nomor Telepon, Saldo, Aksi
  Mobile: card list (bukan tabel), saldo di bawah nama
Klik baris: buka halaman detail /pihak/[id]
```

**Modal Tambah Pihak Baru**:
```
Trigger: tombol "+ Tambah Pihak Baru"
Ukuran: max-w-lg mx-auto (desktop), fullscreen (mobile)
Animasi: slide-up mobile, fade+scale desktop (Framer Motion)

STRUKTUR MODAL:
─ Header ──────────────────────────────────────────
  Judul: "Tambah Pihak Baru" font-semibold
  Tombol ✕ kanan atas untuk tutup (klik backdrop juga tutup)
─ Upload Foto (kondisional: tampil jika unggahGambarPihak = true) ─
  Kotak 80x80px border-dashed border-slate-300 rounded-xl
  Ikon Camera abu-abu + teks "Unggah Foto" text-xs
  Klik: input type="file" accept="image/*" tersembunyi
─ Form Grid ───────────────────────────────────────
  Row 1: [Nama Lengkap*] [Nomor Telepon]
    Input focus: border-emerald-500 ring-emerald-500
    Error: border-red-400 + teks error text-red-500 text-xs
  Row 2: Jenis Pihak (Radio Kapsul)
    [Pelanggan] [Pemasok]
    Active: bg-emerald-100 border-emerald-500 text-emerald-700
    Inactive: bg-white border-slate-200 text-slate-600
─ Tab Internal ────────────────────────────────────
  [Info Kredit] [Info Tambahan]
  Active tab: border-b-2 border-emerald-500 text-emerald-600
  
  TAB INFO KREDIT:
    Input: Saldo Awal (prefix "Rp", format angka otomatis)
    Datepicker: Per Tanggal (default: 25 Mei 2026)
    Toggle Status:
      [Terima / Piutang] [Bayar / Hutang]
      Active: bg-emerald-500 text-white rounded-lg
      
  TAB INFO TAMBAHAN:
    Input: Alamat (textarea 3 baris)
    Input: Catatan
─ Footer ──────────────────────────────────────────
  Kanan: [Simpan Pihak] bg-emerald-500 → menutup modal + update store
  Validasi: nama wajib diisi, pesan error muncul inline
  Loading state: tombol disabled + spinner saat menyimpan
```

---

### HALAMAN 3: Inventaris (`/inventaris`)

**Header & Aksi**:
```
"Inventaris (N)" + [+ Tambah Barang] (emerald) [Impor Barang] (outline)
Tab filter: [Semua] [Produk] [Layanan]
Search bar + Filter dropdown
Tabel: Foto, Nama, Kategori, Jenis badge, Stok, Harga Jual, Aksi
Mobile: card list kompak
```

**Halaman Tambah Barang Baru** (`/inventaris/tambah`):
```
Header Navigasi:
  [← Kembali] "Tambah Barang Baru" [⚙️]
  Tombol kembali: navigasi ke /inventaris

FORM UTAMA (card bg-white rounded-xl border p-4 lg:p-6):

  Upload Foto (kondisional: tampil jika unggahGambarBarang = true):
    Kotak 100x100px border-dashed, klik upload

  Field Nama Barang:
    Input panjang full-width, placeholder "misal: Mie Goreng"
    
  Row: [Kategori Barang ▾] [Jenis Barang: (Produk)(Layanan)]
    Kategori: dropdown select, default "General", bisa tambah kategori baru inline
    Jenis: radio kapsul sama seperti pihak

─ TAB SYSTEM ──────────────────────────────────────
  [Detail Stok] [Lainnya]
  
  TAB DETAIL STOK:
    Grid 2 kolom:
      [Stok Awal (angka)] [Satuan Ukur ▾ (Pcs/Box/Kg/...)]
      [Harga Jual (Rp)] [Harga Beli (Rp)]
    
    Alert Stok Rendah:
      bg-emerald-50 border border-emerald-200 rounded-xl p-3
      flex items-center justify-between
      Kiri: ikon Bell emerald + "Peringatan Stok Rendah" text-sm
      Kanan: Toggle Switch (kondisional: ikut setting dialogPeringatanStok)
      Jika toggle ON: muncul input "Batas Stok Rendah" di bawah

  TAB LAINNYA:
    Kondisional berdasarkan feature toggles:
      - Harga Grosir: tabel input (jika hargaGrosir = ON)
      - MRP: input (jika mrp = ON)
      - Barcode: input + scanner button (jika pindaiBarcode = ON)

─ FOOTER ACTIONS (sticky bottom di mobile) ────────
  [Simpan & Baru] (outline)  [Tambah Barang] (emerald)
  Simpan & Baru: simpan ke store → reset form → tetap di halaman ini
  Tambah Barang: simpan ke store → redirect ke /inventaris
```

---

### HALAMAN 4: Buat Faktur Penjualan (`/penjualan/faktur/baru`)

```
Header: [←] "Buat Faktur Penjualan"

─ FORM METADATA (card p-4) ────────────────────────
  Row 1: [Pilih Pihak ▾ (search)] [Badge: Penjualan Tunai 💰]
  Row 2: [No Faktur (auto: INV-001, editable)] [Tanggal Faktur (datepicker)]
  Nomor faktur: auto-increment berdasarkan awalan dari settings
  Badge Penjualan Tunai: muncul jika penjualanTunaiDefault = ON

─ TABEL ITEM PENAGIHAN ────────────────────────────
  overflow-x-auto untuk mobile
  
  Header kolom: No | Nama Barang | Qty | Tarif | Diskon | Jumlah | [hapus]
  
  Setiap baris:
    No: nomor urut otomatis
    Nama: Dropdown autocomplete dari inventarisStore, bisa ketik manual
          Setelah pilih barang → Tarif otomatis terisi dari hargaJual
    Qty: input angka, presisi dari settings presisiDesimal
    Tarif: input Rp, editable
    Diskon: input angka + toggle % / Rp
    Jumlah: (Qty × Tarif) - Diskon — READ ONLY, kalkulasi real-time
    [🗑️]: tombol hapus baris (merah, konfirmasi tidak perlu)
  
  [+ Tambah Item Penagihan]: teks emerald, klik = insert baris baru kosong
  Minimal 1 baris saat simpan (validasi)

─ FORM BAWAH (2 kolom di desktop, stack di mobile) ─
  KIRI:
    Textarea "Catatan atau Keterangan" (3 baris, optional)
    Lampiran: kotak border-dashed, ikon Camera, klik upload gambar
              Preview thumbnail jika ada gambar
  
  KANAN (Summary):
    bg-slate-50 rounded-xl p-4
    Sub Total   : Rp N (jumlah sebelum diskon)
    Diskon Total: Rp N
    ─────────────────
    Jumlah Total: Rp N (font-bold text-lg text-slate-800)
    
    Dropdown "Metode Pembayaran": [Cash] [Transfer Bank] [E-Wallet]
    Jika Transfer/E-Wallet: muncul dropdown pilih akun bank dari akunStore

─ FOOTER FIXED BAR ────────────────────────────────
  (sticky bottom-0 bg-white border-t p-3)
  Mobile: full width stack 2 tombol
  Desktop: align right row
  
  [Simpan & Baru] (outline) | [Simpan Faktur Penjualan ▾] (emerald split-button)
  
  Split button ▾ dropdown:
    - Simpan sebagai Draft
    - Simpan & Kirim ke Pihak
    - Pratinjau Faktur

  Saat klik "Simpan Faktur Penjualan":
    1. Validasi form (pihak wajib, minimal 1 item, qty > 0)
    2. Panggil onSimpanFaktur() → update stok + piutang
    3. Toast success: "Faktur INV-001 berhasil disimpan"
    4. Redirect ke /penjualan/faktur
```

---

### HALAMAN 5: Modal Uang Masuk (`/penjualan/uang-masuk`)

```
Tampil sebagai:
  Desktop: modal overlay max-w-md center screen
  Mobile: bottom sheet slide-up fullscreen

Backdrop: bg-black/50 backdrop-blur-sm

FORM:
  [Nomor Struk (auto)]  [Tanggal (datepicker, default hari ini)]
  [Nama Pihak ▾ (search dari pihakStore, optional)]
  [Jumlah Diterima: Rp ______] — required
  [Metode Pembayaran ▾] → pilihan dari akunStore (Cash, nama rekening)
  [Keterangan (textarea optional)]
  [Lampiran: tombol upload bukti]
  
FOOTER:
  [Simpan Uang Masuk] full-width bg-emerald-500 text-white
  Saat simpan: panggil onSimpanUangMasuk() → update saldo akun
```

---

### HALAMAN 6: Buat Penawaran Harga (`/penjualan/penawaran/baru`)

```
Identik 100% dengan Halaman 4 (Buat Faktur Penjualan) dengan perubahan:
  - Judul: "Buat Penawaran Harga"
  - "No Faktur" → "No Penawaran" (awalan: QUO-001)
  - Tombol: "Buat Penawaran Harga" (bukan Simpan Faktur)
  - TIDAK memotong stok saat disimpan
  - TIDAK menambah piutang pihak
  - Status: draft → bisa dikonversi ke faktur via tombol "Buat Faktur dari Penawaran"
```

---

### HALAMAN 7: Kelola Akun Kas & Bank (`/kelola-akun`)

```
Layout Desktop: Split 2 kolom (panel kiri 320px | panel kanan flexible)
Layout Mobile: Tab view [Daftar Akun] [Detail Transaksi]

─ PANEL KIRI ──────────────────────────────────────
  Header: "Kelola Akun (N)" + [+ Tambah Akun] tombol kecil emerald
  
  Total Saldo Row:
    "Total Saldo:"  font-medium text-slate-600
    Rp XXXXXXX     font-bold text-slate-800 text-lg
    (computed dari semua akun)
  
  List Item Akun (setiap item klik → update panel kanan):
    [Ikon uang/bank berwarna] [Nama Akun] [Saldo Berjalan]
    Active: bg-emerald-50 border-l-2 border-emerald-500
    Hover: bg-slate-50
    
  Akun default: "Cash" saldo Rp 0

─ PANEL KANAN ─────────────────────────────────────
  STATE BELUM DIPILIH:
    Center: ikon FolderOpen abu-abu + "Akun Tidak Dipilih"
    Sub: "Klik akun mana saja untuk melihat transaksinya."
  
  STATE AKTIF (setelah klik akun):
    Header: Nama Akun + Saldo Berjalan
    Filter: [Semua] [Masuk] [Keluar] + Range tanggal
    Tabel transaksi:
      Kolom: Tanggal | Keterangan | Referensi | Masuk (+) | Keluar (-) | Saldo
      Mobile: card list kompak
      Masuk: text-emerald-600 | Keluar: text-red-500

─ MODAL TAMBAH AKUN ───────────────────────────────
  [Jenis Akun ▾]: Bank Account / Cash / Credit Card
  [Nama Bank] (jika Bank Account)
  [Nama Pemegang Akun]
  [Nomor Rekening] (jika Bank Account)
  [Saldo Rekening Saat Ini: Rp] — saldo awal buku
  
  Footer: [Batal] (outline) | [Tambah Akun] (emerald)
  Saat simpan: tambah ke akunStore → update totalSaldo otomatis
```

---

### HALAMAN 8: Pusat Laporan (`/laporan`)

```
Header:
  "Jelajahi Berbagai Laporan" text-2xl font-bold
  Search: input "Cari laporan..." right-aligned

Filter Kapsul Horizontal (overflow-x-scroll di mobile):
  [Semua Laporan] [Transaksi] [Pihak] [Inventaris] [Pemasukan Pengeluaran] [Status Bisnis]
  Active: bg-emerald-500 text-white rounded-full px-4 py-1.5

Grid Laporan:
  Desktop: grid-cols-4 gap-4
  Tablet: grid-cols-2
  Mobile: grid-cols-1

Setiap card laporan:
  bg-white rounded-xl border border-slate-200 p-4 hover:border-emerald-400 cursor-pointer
  Ikon warna (sesuai kategori) + Nama Laporan + deskripsi singkat
  Klik: redirect ke halaman laporan detail masing-masing

KELOMPOK TRANSAKSI:
  Penjualan | Pembelian | Retur Penjualan | Retur Pembelian | Buku Harian | Semua Transaksi | Laba Rugi

KELOMPOK PIHAK:
  Laporan Pihak | Laporan Semua Pihak

KELOMPOK INVENTARIS:
  Detail Barang | Daftar Barang | Ringkasan Stok Rendah | Jumlah Stok

KELOMPOK PEMASUKAN PENGELUARAN:
  Pemasukan Pengeluaran | Kategori Pengeluaran | Kategori Pemasukan

KELOMPOK STATUS BISNIS:
  Kas Tunai | Bank | Diskon | Pajak Penjualan | Pajak Pembelian
```

---

### HALAMAN 9: Impor Data (`/impor-data/pihak`)

```
Header: "Impor Data Pihak" + Tab: [Impor Pihak] [Impor Barang]

Layout Desktop: Split 50:50
Layout Mobile: Stack vertikal (instruksi atas, upload bawah)

─ KOLOM KIRI (Instruksi) ──────────────────────────
  "Impor Pihak dalam 3 Langkah" text-xl font-bold
  
  LANGKAH 1: Unduh File Contoh
    Preview tabel mini (screenshot/SVG) dengan header kolom:
    Nama Pihak | Nomor Telepon | Jenis | Saldo Awal | Status | Alamat
    [Unduh File Contoh .xlsx] tombol outline border-slate-300

  LANGKAH 2: Isi Data
    Ikon edit + teks "Isi data sesuai format kolom yang tersedia"

  LANGKAH 3: Unggah & Konfirmasi
    Ikon upload + teks "Unggah file dan konfirmasi pemetaan kolom"

─ KOLOM KANAN (Upload Zone) ───────────────────────
  Dropzone:
    border-2 border-dashed border-slate-300 bg-slate-50 rounded-2xl
    p-8 lg:p-12 flex flex-col items-center justify-center
    min-height: 300px
    
    Ikon CloudUpload slate-400 w-12 h-12
    Teks: "Klik untuk Mengunggah atau seret & lepas" font-medium
    Sub: "Hanya file .xlsx/.csv, maks 500 baris & 1MB"
    
    Hover/drag-over: border-emerald-400 bg-emerald-50
    
  STATE SETELAH UPLOAD:
    Tampilkan preview tabel 5 baris pertama
    Pemetaan kolom: dropdown mapping (Kolom File → Field Sistem)
    Progress bar emerald saat processing
    
  STATE BERHASIL:
    Ringkasan: "Berhasil membaca N baris data"
    [Batalkan] [Konfirmasi & Impor N Pihak] (emerald)
    Saat konfirmasi: loop insert ke pihakStore
    Toast: "N pihak berhasil diimpor"
```

---

### HALAMAN 10–11: Pengaturan Umum (`/pengaturan/umum`)

```
Layout: Sidebar kiri 240px + content area (sama seperti layout master tapi nested)

─ SIDEBAR PENGATURAN ──────────────────────────────
  [← Kembali ke Dasbor]
  Menu vertikal:
    ⚙️ Umum         (active)
    👤 Akun Saya
    🏬 Profil Bisnis
    💳 Langganan
    🛠️ Fitur ▾
       - Pihak
       - Inventaris
       - Transaksi
       - Cetak Faktur
  
  Mobile: tampil sebagai select/dropdown di atas halaman

─ CONTENT AREA ────────────────────────────────────
  Stack card vertikal gap-4:
  
  CARD TAMPILAN (Theme Switcher):
    "Tampilan" text-sm font-semibold text-slate-500 mb-3
    Grid 3 kolom:
      [Preview Tema Terang] [Preview Tema Klasik] [Preview Tema Gelap]
      Setiap preview: rounded-xl border-2 overflow-hidden h-24
        - Terang: sidebar putih + content putih bersih
        - Klasik: sidebar biru tua (#1E3A5F) + content abu
        - Gelap:  sidebar hitam + content gelap
      Active: border-emerald-500 + checkmark badge emerald
      Klik: update preferences.tema → apply data-theme ke <html>

  CARD BAHASA:
    Label + Dropdown bendera Indonesia "Indonesian"

  CARD MATA UANG:
    Row: [Mata Uang ▾ (Rp)] [Posisi ▾ (Mulai)]

  CARD KALENDER & WAKTU:
    Row: [Format Tanggal ▾] [Format Waktu ▾]
    Preview live: "25 Mei 2026" | "14:20"

  CARD FORMAT ANGKA:
    Dropdown "Pemisah Ribuan & Desimal"
    Preview live: "1.000.000,00" atau "1,000,000.00"

  CARD KEAMANAN & PRIVASI:
    Row toggle: "Mode Privasi" — sembunyikan nominal di beranda
    Row toggle: "Kunci Aplikasi" — lock screen setelah idle
    
    (Toggle UI: div rounded-full w-10 h-6, knob putih animasi translate)
    ON: bg-emerald-500 | OFF: bg-slate-300
    
  [Simpan Pengaturan] tombol emerald sticky bottom atau di akhir form
```

---

### HALAMAN 12: Akun Saya (`/pengaturan/akun`)

```
CARD INFORMASI DASAR:
  Layout: Form kiri + Avatar kanan
  
  Form:
    [Nama Anda: vler coyy]
    [Nomor Telepon: [+62 ▾] ____________]
    [Email: vlercoyy95@gmail.com] — readonly bg-slate-50
  
  Avatar Panel (kanan, hanya desktop):
    Kotak 96x96 bg-violet-500 rounded-2xl
    Teks "V" text-4xl font-bold text-white text-center
    [🗑️ Hapus] tombol merah kecil di bawah
  
  Footer:
    [Perbarui Akun] emerald | [Keluar dari Akun] text-red-500 underline

CARD TAUTKAN AKUN:
  Judul: "Akun Terhubung"
  
  Baris Google:
    Ikon Google + "Google" + email terhubung
    [🔗 Putuskan Tautan] bg-red-100 text-red-600 border border-red-200
  
  Baris Apple:
    Ikon Apple + "Apple" + "Tidak Terhubung" text-slate-400
    [🔗 Hubungkan] bg-emerald-100 text-emerald-600 border border-emerald-200
```

---

### HALAMAN 13–14: Profil Bisnis (`/pengaturan/profil-bisnis`)

```
CARD INFORMASI DASAR:
  Layout: Form kiri 2/3 + Foto Bisnis kanan 1/3
  
  Input fields:
    [Nama Bisnis: langgeng]
    [Nomor Kontak Bisnis]
    [Email Bisnis]
    Row: [Kategori Bisnis ▾ (Pribadi)] [Jenis Bisnis ▾ (Retailer)]
  
  Foto sisi kanan:
    Placeholder 96x96 border-dashed
    [Unggah Foto] tombol kecil

CARD ALAMAT:
  Textarea full-width "Alamat Jalan" 3 baris

CARD KEUANGAN:
  [+ Tambah Rekening Bank] — teks emerald, ikon Plus
  List rekening yang sudah ditambahkan

FOOTER:
  [Simpan Detail] emerald
  
ZONA BERBAHAYA (accordion):
  Header: "⚠️ Zona Berbahaya" text-red-600 — klik untuk expand
  Content: [Hapus Semua Data] tombol merah outline
```

---

### HALAMAN 15–17: Pengaturan Fitur

**Fitur Pihak** (`/pengaturan/fitur/pihak`):
```
CARD:
  Toggle row: "Kategori Pihak"
    Sub: "Kelompokkan kontak ke dalam kategori"
  Toggle row: "Unggah Gambar Pihak"
    Sub: "Tampilkan opsi foto pada form tambah pihak"
    Default: ON (emerald)
  
  Efek: perubahan toggle → langsung update featureToggles store
         → form pihak re-render kondisional
```

**Fitur Inventaris** (`/pengaturan/fitur/inventaris`):
```
CARD NAVIGASI:
  Link → "Kelola Kategori Barang" [>]
  Link → "Kelola Satuan Barang" [>]

CARD TOGGLE:
  "Aktifkan Pindai Barcode"     [OFF]
  "Unggah Gambar Barang"        [ON]

CARD HARGA & INVENTARIS (multi-toggle list):
  "Harga Grosir"                [OFF]
  "MRP"                         [OFF]
  "Lokasi Barang"               [OFF]
  "Harga Barang per Pelanggan"  [OFF]
  "Dialog Peringatan Stok Rendah" [ON]
  "Satuan Default"              [OFF]

CARD PRESISI DESIMAL:
  "Jumlah (Hingga Tempat Desimal)"
  Counter: [−] [2] [+]
  Min: 0, Max: 4
```

**Fitur Transaksi** (`/pengaturan/fitur/transaksi`):
```
CARD TOGGLE:
  "Atur Penjualan Tunai sebagai Default" [OFF]
  "Aktifkan Pengingat Tanggal Jatuh Tempo" [OFF]
  "Aktifkan Transaksi Pemasukan Lainnya"   [ON]

CARD NAVIGASI:
  Link → "Kelola Kategori Pemasukan" [>]
  Link → "Kelola Kategori Pengeluaran" [>]

CARD AWALAN TRANSAKSI:
  Toggle: "Aktifkan Awalan Transaksi" [ON]
  
  (Jika ON, tampilkan):
  [Awalan Penjualan: INV]
  [Awalan Retur Penjualan: RET]
  [Awalan Uang Masuk: RCP]
  [Awalan Penawaran: QUO]
  
  Semua input text-sm, max 5 karakter, uppercase otomatis
```

---

## BAGIAN 6 — KOMPONEN REUSABLE

### 6.1 ToggleSwitch Component
```jsx
// Gunakan konsisten di semua halaman setting
function ToggleSwitch({ value, onChange, disabled }) {
  return (
    <button
      role="switch"
      aria-checked={value}
      onClick={() => onChange(!value)}
      className={`
        relative inline-flex h-6 w-10 rounded-full transition-colors duration-200
        ${value ? 'bg-emerald-500' : 'bg-slate-300'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      `}
    >
      <span className={`
        absolute top-0.5 left-0.5 h-5 w-5 bg-white rounded-full shadow
        transition-transform duration-200
        ${value ? 'translate-x-4' : 'translate-x-0'}
      `} />
    </button>
  );
}
```

### 6.2 CurrencyInput Component
```jsx
// Format Rp otomatis saat mengetik
function CurrencyInput({ value, onChange, placeholder = "0" }) {
  const formatted = formatRupiah(value); // "1.500.000"
  return (
    <div className="flex items-center border rounded-lg focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500">
      <span className="px-3 text-slate-500 text-sm border-r">Rp</span>
      <input
        type="text"
        value={formatted}
        onChange={(e) => onChange(parseRupiah(e.target.value))}
        className="flex-1 px-3 py-2 text-sm outline-none rounded-r-lg"
      />
    </div>
  );
}
```

### 6.3 Modal/Dialog Component
```jsx
// Responsif: center (desktop) / bottom-sheet (mobile)
function Modal({ open, onClose, title, children, size = "md" }) {
  const sizeClass = {
    sm: "max-w-sm",
    md: "max-w-lg",
    lg: "max-w-2xl",
    full: "max-w-4xl"
  }[size];
  
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <motion.div className="absolute inset-0 bg-black/50" onClick={onClose} />
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            className={`relative bg-white w-full sm:${sizeClass} rounded-t-2xl sm:rounded-2xl`}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="font-semibold text-slate-800">{title}</h2>
              <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-lg">
                <X size={18} />
              </button>
            </div>
            <div className="p-4">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

### 6.4 Empty State Component
```jsx
function EmptyState({ icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="font-semibold text-slate-700 mb-1">{title}</h3>
      <p className="text-sm text-slate-500 max-w-xs mb-4">{description}</p>
      {action}
    </div>
  );
}
```

### 6.5 Toast Notification
```jsx
// Muncul pojok kanan atas (desktop) atau bawah tengah (mobile)
// Tipe: success (emerald), error (merah), warning (amber), info (biru)
// Auto-dismiss: 3 detik
// Implementasi: gunakan react-hot-toast atau buat sendiri via Zustand
```

---

## BAGIAN 7 — ANIMASI & TRANSISI

```
Transisi halaman   : Framer Motion layout animation, fade + slide 200ms ease-out
Modal open/close   : slide-up dari bawah (mobile), scale + fade (desktop), 250ms
Dropdown menu      : fade + scale-y dari atas, 150ms
Toggle switch      : translate CSS transition 200ms
Sidebar drawer     : translate-x CSS transition 300ms ease-in-out
Loading skeleton   : pulse animation bg-slate-200 (saat data belum tersedia)
Toast notification : slide-in dari kanan (desktop), slide-up dari bawah (mobile)
Chart rendering    : Recharts animasi default (isAnimationActive={true})
```

---

## BAGIAN 8 — VALIDASI FORM & ERROR HANDLING

```
Library: React Hook Form + Zod

Aturan validasi umum:
  - Nama (pihak/barang): required, min 2 karakter, max 100 karakter
  - Nomor telepon: optional, hanya angka + + - ()
  - Saldo/Harga: angka, min 0, max 999.999.999.999
  - Tanggal: tidak boleh lebih dari 1 tahun ke belakang atau ke depan
  - Nama faktur: required, unique check di store
  - Item faktur: min 1 baris, qty > 0, tarif >= 0

Error display:
  - Border merah pada input: border-red-400
  - Teks error di bawah input: text-xs text-red-500 mt-1
  - Scroll otomatis ke error pertama saat submit gagal
  
Loading states:
  - Tombol simpan: disabled + spinner icon saat proses
  - Text berubah: "Menyimpan..." saat loading
```

---

## BAGIAN 9 — UTILITAS & HELPER FUNCTIONS

```typescript
// Format mata uang Indonesia
export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
  // Output: "Rp 1.500.000"
}

// Format tanggal Indonesia
export function formatTanggal(date: Date): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric'
  }).format(date);
  // Output: "25 Mei 2026"
}

// Auto-increment nomor transaksi
export function generateNomor(awalan: string, existingList: string[]): string {
  const filtered = existingList.filter(n => n.startsWith(awalan));
  const max = filtered.length > 0
    ? Math.max(...filtered.map(n => parseInt(n.replace(awalan + '-', '') || '0')))
    : 0;
  return `${awalan}-${String(max + 1).padStart(3, '0')}`;
  // Output: "INV-001", "INV-002", dst
}

// Kalkulasi item faktur
export function hitungJumlahItem(qty: number, tarif: number, diskon: number, tipeDiskon: 'persen' | 'rupiah'): number {
  const subtotal = qty * tarif;
  const potongan = tipeDiskon === 'persen' ? (subtotal * diskon / 100) : diskon;
  return Math.max(0, subtotal - potongan);
}

// Parse import excel ke model Pihak
export function parseExcelPihak(rows: any[][]): Partial<Pihak>[] {
  const [header, ...data] = rows;
  return data.map(row => ({
    namaLengkap: row[0],
    nomorTelepon: row[1],
    jenis: row[2]?.toLowerCase() === 'pemasok' ? 'pemasok' : 'pelanggan',
    saldoAwal: Number(row[3]) || 0,
    statusSaldo: row[4]?.toLowerCase() === 'bayar' ? 'bayar' : 'terima',
  }));
}
```

---

## BAGIAN 10 — STRUKTUR FOLDER PROYEK

```
src/
├── app/
│   ├── layout.tsx                    ← Root layout (font, theme provider)
│   ├── page.tsx                      ← Redirect ke /dasbor
│   ├── (auth)/
│   │   └── login/page.tsx
│   └── (dashboard)/
│       ├── layout.tsx                ← Sidebar + TopBar wrapper
│       ├── dasbor/page.tsx
│       ├── pihak/
│       │   ├── page.tsx
│       │   └── [id]/page.tsx
│       ├── inventaris/
│       │   ├── page.tsx
│       │   └── tambah/page.tsx
│       ├── penjualan/
│       │   ├── faktur/
│       │   │   ├── page.tsx
│       │   │   └── baru/page.tsx
│       │   ├── uang-masuk/page.tsx
│       │   ├── penawaran/
│       │   │   ├── page.tsx
│       │   │   └── baru/page.tsx
│       │   └── retur/page.tsx
│       ├── pembelian/page.tsx
│       ├── pengeluaran/page.tsx
│       ├── kelola-akun/page.tsx
│       ├── laporan/page.tsx
│       ├── impor-data/
│       │   ├── pihak/page.tsx
│       │   └── barang/page.tsx
│       └── pengaturan/
│           ├── layout.tsx            ← Sidebar pengaturan
│           ├── umum/page.tsx
│           ├── akun/page.tsx
│           ├── profil-bisnis/page.tsx
│           ├── langganan/page.tsx
│           └── fitur/
│               ├── pihak/page.tsx
│               ├── inventaris/page.tsx
│               ├── transaksi/page.tsx
│               └── cetak-faktur/page.tsx
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── TopBar.tsx
│   │   └── BottomNav.tsx             ← Mobile only
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── CurrencyInput.tsx
│   │   ├── Modal.tsx
│   │   ├── ToggleSwitch.tsx
│   │   ├── Dropdown.tsx
│   │   ├── DatePicker.tsx
│   │   ├── EmptyState.tsx
│   │   ├── Skeleton.tsx
│   │   └── Toast.tsx
│   ├── features/
│   │   ├── dashboard/
│   │   │   ├── MetricCard.tsx
│   │   │   └── CashflowChart.tsx
│   │   ├── pihak/
│   │   │   └── TambahPihakModal.tsx
│   │   ├── inventaris/
│   │   │   └── FormTambahBarang.tsx
│   │   └── faktur/
│   │       └── TabelItemFaktur.tsx
│   └── shared/
│       └── FileDropzone.tsx
│
├── store/
│   ├── index.ts                      ← Gabungkan semua slice
│   ├── pihakStore.ts
│   ├── inventarisStore.ts
│   ├── transaksiStore.ts
│   ├── akunStore.ts
│   ├── preferencesStore.ts
│   └── featureToggleStore.ts
│
├── lib/
│   ├── utils.ts                      ← formatRupiah, formatTanggal, dll
│   ├── validators.ts                 ← Zod schemas
│   └── importParser.ts               ← parseExcelPihak, parseExcelBarang
│
└── types/
    └── index.ts                      ← Semua TypeScript interfaces
```

---

## BAGIAN 11 — CHECKLIST IMPLEMENTASI UNTUK AI AGENT

**Fase 1 — Foundation:**
- [ ] Setup Next.js 14 dengan App Router, Tailwind, TypeScript
- [ ] Konfigurasi font (Geist + DM Sans via next/font)
- [ ] Setup Zustand semua store dengan localStorage persistence
- [ ] Buat komponen UI dasar (Button, Input, Modal, Toggle, Dropdown)
- [ ] Implementasi layout master (Sidebar + TopBar + BottomNav)
- [ ] Implementasi responsive breakpoints semua komponen layout

**Fase 2 — Core Pages:**
- [ ] Dashboard dengan grafik Recharts dan widget
- [ ] Halaman Pihak + Modal Tambah Pihak
- [ ] Halaman Inventaris + Form Tambah Barang
- [ ] Sistem tema (terang/klasik/gelap) via CSS variables

**Fase 3 — Transaksi:**
- [ ] Halaman Faktur Penjualan (tabel dinamis + kalkulasi)
- [ ] Modal Uang Masuk
- [ ] Halaman Penawaran Harga
- [ ] Halaman Kelola Akun

**Fase 4 — Business Logic:**
- [ ] Aturan bisnis otomatis (potong stok, update piutang, update saldo)
- [ ] Auto-increment nomor transaksi
- [ ] Format mata uang + desimal dari settings

**Fase 5 — Settings & Import:**
- [ ] Semua halaman pengaturan (Umum, Akun, Profil, Fitur)
- [ ] Feature toggle → conditional rendering real-time
- [ ] Wizard impor Excel (dropzone + preview + mapping)
- [ ] Halaman Laporan (grid kartu, belum perlu data nyata)

**Fase 6 — Polish:**
- [ ] Animasi Framer Motion
- [ ] Toast notifications
- [ ] Loading skeleton states
- [ ] Form validasi (React Hook Form + Zod)
- [ ] Testing responsif semua breakpoint
```
