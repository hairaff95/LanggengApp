'use client';
import { useState, useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, RotateCcw, Download, Phone, Mail, MapPin, Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const WARNA_OPTIONS = [
  { id: 'emerald', label: 'Emerald', value: '#10B981', text: 'white' },
  { id: 'crimson', label: 'Merah', value: '#DC2626', text: 'white' },
  { id: 'blue', label: 'Biru', value: '#3B82F6', text: 'white' },
  { id: 'orange', label: 'Oranye', value: '#F97316', text: 'white' },
  { id: 'cyan', label: 'Cyan', value: '#06B6D4', text: 'white' },
  { id: 'deep', label: 'Deep Emerald', value: '#065F46', text: 'white' },
  { id: 'violet', label: 'Violet', value: '#7C3AED', text: 'white' },
];

const GAYA_OPTIONS = [
  { id: 'split', label: 'Split Klasik' },
  { id: 'banner', label: 'Banner Penuh' },
  { id: 'minimal', label: 'Minimal' },
];

const SUB_MENU = [
  { label: 'Kartu Bisnis', href: '/alat-bisnis/kartu-bisnis' },
  { label: 'Kartu Ucapan', href: '/alat-bisnis/kartu-ucapan' },
  { label: 'Pengingat', href: '/alat-bisnis/pengingat' },
  { label: 'Galeri Tagihan', href: '/alat-bisnis/galeri-tagihan' },
  { label: 'Catatan', href: '/alat-bisnis/catatan' },
  { label: 'Generator Barcode', href: '/alat-bisnis/barcode' },
];

interface CardData {
  nama: string;
  namaBisnis: string;
  alamat: string;
  telepon: string;
  email: string;
}

function BusinessCardPreview({ data, warna, gaya }: { data: CardData; warna: typeof WARNA_OPTIONS[0]; gaya: string }) {
  const initial = data.namaBisnis ? data.namaBisnis[0].toUpperCase() : 'L';

  if (gaya === 'split') {
    return (
      <div className="w-full aspect-[1.75/1] rounded-2xl overflow-hidden shadow-xl flex" style={{ background: '#f8fafc' }}>
        {/* Left colored section */}
        <div
          className="w-[45%] flex flex-col justify-between p-5 text-white"
          style={{ backgroundColor: warna.value }}
        >
          <div>
            <div className="w-8 h-8 bg-white/20 rounded-lg mb-4 flex items-center justify-center">
              <span className="text-white font-bold text-sm">{initial}</span>
            </div>
            <p className="font-bold text-base leading-tight">{data.nama || 'Nama Anda'}</p>
            <p className="text-xs text-white/80 mt-1">{data.namaBisnis || 'Nama Bisnis'}</p>
          </div>
          <div className="space-y-1">
            {data.telepon && (
              <div className="flex items-center gap-1.5 text-xs text-white/80">
                <Phone size={10} /> {data.telepon}
              </div>
            )}
            {data.email && (
              <div className="flex items-center gap-1.5 text-xs text-white/80">
                <Mail size={10} /> {data.email}
              </div>
            )}
          </div>
        </div>

        {/* Right white section */}
        <div className="flex-1 flex flex-col items-center justify-center bg-white p-5 gap-3">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg"
            style={{ backgroundColor: warna.value }}
          >
            {initial}
          </div>
          {data.alamat && (
            <div className="flex items-start gap-1.5 text-xs text-slate-500 text-center max-w-[120px]">
              <MapPin size={10} className="flex-shrink-0 mt-0.5" />
              <span className="line-clamp-2">{data.alamat}</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (gaya === 'banner') {
    return (
      <div className="w-full aspect-[1.75/1] rounded-2xl overflow-hidden shadow-xl flex flex-col" style={{ backgroundColor: warna.value }}>
        <div className="flex-1 flex items-center p-6 gap-4">
          <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-white font-bold text-2xl">
            {initial}
          </div>
          <div className="text-white">
            <p className="font-bold text-lg">{data.nama || 'Nama Anda'}</p>
            <p className="text-sm text-white/80">{data.namaBisnis || 'Nama Bisnis'}</p>
          </div>
        </div>
        <div className="bg-black/10 px-6 py-3 flex gap-4">
          {data.telepon && <span className="text-xs text-white/80">{data.telepon}</span>}
          {data.email && <span className="text-xs text-white/80">{data.email}</span>}
          {data.alamat && <span className="text-xs text-white/80 truncate">{data.alamat}</span>}
        </div>
      </div>
    );
  }

  // Minimal
  return (
    <div className="w-full aspect-[1.75/1] rounded-2xl overflow-hidden shadow-xl bg-white flex items-center p-6 gap-5">
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0"
        style={{ backgroundColor: warna.value }}
      >
        {initial}
      </div>
      <div>
        <p className="font-bold text-slate-800 text-base">{data.nama || 'Nama Anda'}</p>
        <p className="text-sm text-slate-500">{data.namaBisnis || 'Nama Bisnis'}</p>
        <div className="flex gap-3 mt-1.5">
          {data.telepon && <span className="text-xs text-slate-400">{data.telepon}</span>}
          {data.email && <span className="text-xs text-slate-400">{data.email}</span>}
        </div>
      </div>
    </div>
  );
}

export default function KartuBisnisPage() {
  const [warnaIdx, setWarnaIdx] = useState(0);
  const [gayaIdx, setGayaIdx] = useState(0);
  const [cardData, setCardData] = useState<CardData>({
    nama: 'vler coyy',
    namaBisnis: 'langgeng',
    alamat: '',
    telepon: '',
    email: '',
  });

  const warna = WARNA_OPTIONS[warnaIdx];
  const gaya = GAYA_OPTIONS[gayaIdx].id;

  const setField = (key: keyof CardData, val: string) =>
    setCardData((d) => ({ ...d, [key]: val }));

  const handleReset = () => {
    setCardData({ nama: 'vler coyy', namaBisnis: 'langgeng', alamat: '', telepon: '', email: '' });
    setWarnaIdx(0);
    setGayaIdx(0);
  };

  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="space-y-5 max-w-screen-xl">
      {/* Sub-navigation */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {SUB_MENU.map((item) => (
          <Link key={item.href} href={item.href}>
            <span
              className={cn(
                'flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer whitespace-nowrap',
                item.href === '/alat-bisnis/kartu-bisnis'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-emerald-300'
              )}
            >
              {item.label}
            </span>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left: Input Panel */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
          <h2 className="font-semibold text-slate-800 text-base">Detail Kartu Bisnis</h2>

          {/* Logo placeholder */}
          <div>
            <label className="text-xs font-medium text-slate-600 block mb-1.5">Logo Bisnis</label>
            <div className="w-20 h-20 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center cursor-pointer hover:border-emerald-400 hover:bg-emerald-50 transition-colors">
              <div className="text-center">
                <Building2 size={22} className="text-slate-400 mx-auto mb-1" />
                <span className="text-xs text-slate-400">Logo</span>
              </div>
            </div>
          </div>

          {[
            { key: 'nama', label: 'Nama Anda', placeholder: 'vler coyy' },
            { key: 'namaBisnis', label: 'Nama Bisnis', placeholder: 'langgeng' },
            { key: 'alamat', label: 'Alamat Bisnis', placeholder: 'Jl. Contoh No. 1, Jakarta' },
            { key: 'telepon', label: 'Nomor Kontak Anda', placeholder: '+62 812-3456-7890' },
            { key: 'email', label: 'Email Bisnis', placeholder: 'hello@langgeng.com' },
          ].map((f) => (
            <div key={f.key}>
              <label className="text-xs font-medium text-slate-600 block mb-1.5">{f.label}</label>
              <input
                type="text"
                value={cardData[f.key as keyof CardData]}
                onChange={(e) => setField(f.key as keyof CardData, e.target.value)}
                placeholder={f.placeholder}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors duration-150 placeholder:text-slate-300"
              />
            </div>
          ))}
        </div>

        {/* Right: Preview + Customization */}
        <div className="space-y-4">
          {/* Live Preview */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <h2 className="font-semibold text-slate-800 text-base mb-4">Preview Kartu</h2>
            <BusinessCardPreview data={cardData} warna={warna} gaya={gaya} />
          </div>

          {/* Color Picker */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-700 mb-3">Pilih Warna</h3>
            <div className="flex flex-wrap gap-2.5">
              {WARNA_OPTIONS.map((w, idx) => (
                <button
                  key={w.id}
                  onClick={() => setWarnaIdx(idx)}
                  title={w.label}
                  className={cn(
                    'w-8 h-8 rounded-lg transition-all duration-150',
                    warnaIdx === idx ? 'ring-2 ring-offset-2 ring-slate-400 scale-110' : 'hover:scale-105'
                  )}
                  style={{ backgroundColor: w.value }}
                />
              ))}
            </div>
          </div>

          {/* Style Switcher */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-700 mb-3">Pilih Gaya Kartu</h3>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setGayaIdx((i) => Math.max(0, i - 1))}
                disabled={gayaIdx === 0}
                className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-30 transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="flex-1 text-center text-sm font-medium text-slate-700">
                {GAYA_OPTIONS[gayaIdx].label}
              </span>
              <button
                onClick={() => setGayaIdx((i) => Math.min(GAYA_OPTIONS.length - 1, i + 1))}
                disabled={gayaIdx === GAYA_OPTIONS.length - 1}
                className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-30 transition-colors"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={handleReset}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
            >
              <RotateCcw size={14} /> Kembalikan ke Default
            </button>
            <button
              onClick={handleDownload}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-500 rounded-xl hover:bg-emerald-600 transition-colors shadow-sm shadow-emerald-200"
            >
              <Download size={14} /> Unduh Kartu Bisnis
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
