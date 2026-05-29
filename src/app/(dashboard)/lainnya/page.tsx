'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ChevronRight, Crown, Bell, CreditCard, Image, BarChart2,
  Users, Package, Building, Wrench, Upload, BookOpen, Calculator,
  Monitor, HelpCircle, DatabaseBackup, Info, Share2, Star,
  LogOut, Settings, User, Smartphone, Layers, BookMarked, Receipt
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/lib/useIsMobile';

// ─── Section data ──────────────────────────────────────────────────────────────
const MANAJEMEN_ITEMS = [
  { label: 'Profil Bisnis', icon: <Building size={18} />, href: '/pengaturan/profil-bisnis', iconBg: 'bg-blue-100 text-blue-600' },
  { label: 'Kelola Staf', icon: <Users size={18} />, href: '/kelola-staf', iconBg: 'bg-violet-100 text-violet-600' },
  { label: 'Kelola Akun', icon: <CreditCard size={18} />, href: '/kelola-akun', iconBg: 'bg-emerald-100 text-emerald-600' },
  { label: 'Kelola Kategori', icon: <Layers size={18} />, href: '/pengaturan/fitur/pihak', iconBg: 'bg-amber-100 text-amber-600' },
  { label: 'Lihat Laporan', icon: <BarChart2 size={18} />, href: '/laporan', iconBg: 'bg-rose-100 text-rose-600' },
  { label: 'Pengaturan', icon: <Settings size={18} />, href: '/pengaturan/umum', iconBg: 'bg-slate-100 text-slate-600' },
];

const UTILITAS_ITEMS = [
  { label: 'Impor Data', icon: <Upload size={18} />, href: '/impor-data/pihak', iconBg: 'bg-cyan-100 text-cyan-600', badge: null },
  { label: 'Galeri Tagihan', icon: <Image size={18} />, href: '/alat-bisnis/galeri-tagihan', iconBg: 'bg-pink-100 text-pink-600', badge: 'Baru' },
  { label: 'Buku Catatan', icon: <BookMarked size={18} />, href: '/alat-bisnis/catatan', iconBg: 'bg-indigo-100 text-indigo-600', badge: 'Baru' },
  { label: 'Kalkulator', icon: <Calculator size={18} />, href: '#', iconBg: 'bg-orange-100 text-orange-600', badge: null },
];

const LAINNYA_ITEMS = [
  { label: 'Gunakan Versi Web Desktop', icon: <Monitor size={18} />, href: '#', iconBg: 'bg-slate-100 text-slate-600' },
  { label: 'Bantuan dan Dukungan', icon: <HelpCircle size={18} />, href: '#', iconBg: 'bg-blue-100 text-blue-600' },
  { label: 'Informasi Cadangan', icon: <DatabaseBackup size={18} />, href: '#', iconBg: 'bg-amber-100 text-amber-600' },
  { label: 'Tentang Aplikasi Ini', icon: <Info size={18} />, href: '#', iconBg: 'bg-slate-100 text-slate-600' },
  { label: 'Bagikan Aplikasi Ini', icon: <Share2 size={18} />, href: '#', iconBg: 'bg-emerald-100 text-emerald-600' },
  { label: 'Nilai Aplikasi Ini', icon: <Star size={18} />, href: '#', iconBg: 'bg-yellow-100 text-yellow-600' },
];

// ─── List item component ───────────────────────────────────────────────────────
function MenuItem({
  label, icon, href, iconBg, badge, rightEl,
}: {
  label: string;
  icon: React.ReactNode;
  href: string;
  iconBg: string;
  badge?: string | null;
  rightEl?: React.ReactNode;
}) {
  return (
    <Link href={href}>
      <div className="mobile-list-item">
        <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0', iconBg)}>
          {icon}
        </div>
        <span className="flex-1 text-[14px] font-medium text-slate-800">{label}</span>
        {badge && <span className="badge-new mr-2">{badge}</span>}
        {rightEl || <ChevronRight size={16} className="text-slate-300 flex-shrink-0" />}
      </div>
    </Link>
  );
}

// ─── Section wrapper ───────────────────────────────────────────────────────────
function MenuSection({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <section className="px-4 mb-4">
      {title && (
        <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2 px-0">
          {title}
        </p>
      )}
      <div className="mobile-card overflow-hidden">
        {children}
      </div>
    </section>
  );
}

// ─── Mobile Lainnya Screen ─────────────────────────────────────────────────────
function MobileLainnyaScreen() {
  const router = useRouter();

  return (
    <div
      className="min-h-screen bg-[#F5F5F5]"
      style={{ paddingBottom: 'calc(64px + var(--safe-bottom))' }}
    >
      {/* ── Profile Header ─────────────────────────────────────────────────── */}
      <section className="px-4 pt-3 pb-4">
        <div className="mobile-card p-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-violet-500 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
              V
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[16px] font-semibold text-slate-800 truncate">vler coyy</p>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full mt-0.5">
                Admin
              </span>
            </div>
            <button aria-label="Ganti perangkat" className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
              <Smartphone size={20} className="text-slate-500" />
            </button>
          </div>
        </div>
      </section>

      {/* ── Feature Cards ──────────────────────────────────────────────────── */}
      <section className="px-4 pb-4">
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: <Image size={24} className="text-pink-500" />, label: 'Kartu Ucapan', href: '/alat-bisnis/kartu-ucapan', bg: 'bg-pink-50' },
            { icon: <CreditCard size={24} className="text-blue-500" />, label: 'Kartu Bisnis', href: '/alat-bisnis/kartu-bisnis', bg: 'bg-blue-50' },
            { icon: <Bell size={24} className="text-amber-500" />, label: 'Pengingat', href: '/alat-bisnis/pengingat', bg: 'bg-amber-50' },
          ].map((item) => (
            <Link key={item.label} href={item.href}>
              <div className={cn('mobile-card mobile-tap p-4 flex flex-col items-center gap-2 text-center', item.bg)}>
                <div className="w-12 h-12 rounded-2xl bg-white/80 flex items-center justify-center shadow-sm">
                  {item.icon}
                </div>
                <span className="text-[12px] font-medium text-slate-700 leading-tight">{item.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Akun Saya / Berlangganan ───────────────────────────────────────── */}
      <MenuSection>
        <Link href="/pengaturan/akun">
          <div className="mobile-list-item">
            <div className="w-9 h-9 rounded-xl bg-violet-100 flex items-center justify-center flex-shrink-0">
              <User size={18} className="text-violet-600" />
            </div>
            <span className="flex-1 text-[14px] font-medium text-slate-800">Akun Saya</span>
            <ChevronRight size={16} className="text-slate-300" />
          </div>
        </Link>
        <Link href="/pengaturan/langganan">
          <div className="mobile-list-item border-b-0">
            <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
              <Crown size={18} className="text-amber-500" />
            </div>
            <span className="flex-1 text-[14px] font-medium text-slate-800">Berlangganan</span>
            <Crown size={14} className="text-amber-400 mr-1" />
            <ChevronRight size={16} className="text-slate-300" />
          </div>
        </Link>
      </MenuSection>

      {/* ── Manajemen ─────────────────────────────────────────────────────── */}
      <MenuSection title="Manajemen">
        {MANAJEMEN_ITEMS.map((item, i) => (
          <Link key={item.label} href={item.href}>
            <div className={cn('mobile-list-item', i === MANAJEMEN_ITEMS.length - 1 && 'border-b-0')}>
              <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0', item.iconBg)}>
                {item.icon}
              </div>
              <span className="flex-1 text-[14px] font-medium text-slate-800">{item.label}</span>
              <ChevronRight size={16} className="text-slate-300" />
            </div>
          </Link>
        ))}
      </MenuSection>

      {/* ── Utilitas ──────────────────────────────────────────────────────── */}
      <MenuSection title="Utilitas">
        {UTILITAS_ITEMS.map((item, i) => (
          <Link key={item.label} href={item.href}>
            <div className={cn('mobile-list-item', i === UTILITAS_ITEMS.length - 1 && 'border-b-0')}>
              <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0', item.iconBg)}>
                {item.icon}
              </div>
              <span className="flex-1 text-[14px] font-medium text-slate-800">{item.label}</span>
              {item.badge && <span className="badge-new mr-2">{item.badge}</span>}
              <ChevronRight size={16} className="text-slate-300" />
            </div>
          </Link>
        ))}
      </MenuSection>

      {/* ── Lainnya ───────────────────────────────────────────────────────── */}
      <MenuSection title="Lainnya">
        {LAINNYA_ITEMS.map((item, i) => (
          <Link key={item.label} href={item.href}>
            <div className={cn('mobile-list-item', i === LAINNYA_ITEMS.length - 1 && 'border-b-0')}>
              <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0', item.iconBg)}>
                {item.icon}
              </div>
              <span className="flex-1 text-[14px] font-medium text-slate-800">{item.label}</span>
              <ChevronRight size={16} className="text-slate-300" />
            </div>
          </Link>
        ))}
      </MenuSection>

      {/* ── Logout ────────────────────────────────────────────────────────── */}
      <section className="px-4 pb-6">
        <button
          className="w-full mobile-card mobile-tap py-4 flex items-center justify-center gap-2 text-red-500 font-semibold text-[15px]"
          onClick={() => {}}
        >
          <LogOut size={18} />
          Keluar
        </button>
      </section>
    </div>
  );
}

// ─── Desktop fallback ──────────────────────────────────────────────────────────
type AnyMenuItem = { label: string; icon: React.ReactNode; href: string; iconBg: string; badge?: string | null };

function DesktopLainnyaView() {
  const allItems: AnyMenuItem[] = [
    ...MANAJEMEN_ITEMS,
    ...UTILITAS_ITEMS,
    ...LAINNYA_ITEMS,
  ];
  return (
    <div className="space-y-4 max-w-screen-md px-4 pt-4 lg:p-0">
      <h1 className="text-xl font-semibold text-slate-800">Lainnya</h1>
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        {allItems.map((item, i) => (
          <Link key={item.label} href={item.href}>
            <div className={cn(
              'flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors',
              i < allItems.length - 1 && 'border-b border-slate-50'
            )}>
              <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', item.iconBg)}>
                {item.icon}
              </div>
              <span className="flex-1 text-sm font-medium text-slate-700">{item.label}</span>
              {item.badge && <span className="badge-new">{item.badge}</span>}
              <ChevronRight size={14} className="text-slate-300" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function LainnyaPage() {
  const isMobile = useIsMobile();
  if (isMobile) return <MobileLainnyaScreen />;
  return <DesktopLainnyaView />;
}
