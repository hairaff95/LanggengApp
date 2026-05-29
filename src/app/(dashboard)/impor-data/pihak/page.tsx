'use client';
import { useState, useRef } from 'react';
import { CloudUpload, FileSpreadsheet, Edit3, Upload } from 'lucide-react';
import { usePihakStore } from '@/store/pihakStore';
import { Button } from '@/components/ui/Button';
import { toast } from '@/components/ui/Toast';
import { cn, generateId, toISODate } from '@/lib/utils';
import { parseExcelPihak } from '@/lib/importParser';
import type { Pihak } from '@/types';

export default function ImporDataPihakPage() {
  const { addPihak } = usePihakStore();
  const [dragOver, setDragOver] = useState(false);
  const [parsedData, setParsedData] = useState<Partial<Pihak>[]>([]);
  const [fileName, setFileName] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    setFileName(file.name);
    try {
      if (file.name.endsWith('.csv')) {
        const { default: Papa } = await import('papaparse');
        Papa.parse<string[]>(file, {
          complete: (result) => {
            const data = parseExcelPihak(result.data as (string | number | null)[][]);
            setParsedData(data);
          },
          skipEmptyLines: true,
        });
      } else {
        const { default: XLSX } = await import('xlsx');
        const buffer = await file.arrayBuffer();
        const wb = XLSX.read(buffer);
        const ws = wb.Sheets[wb.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json<(string | number | null)[]>(ws, { header: 1 });
        const data = parseExcelPihak(rows);
        setParsedData(data);
      }
    } catch {
      toast.error('Gagal membaca file. Pastikan format sesuai.');
    }
  };

  const handleImport = () => {
    parsedData.forEach((p) => {
      if (p.namaLengkap) {
        addPihak({
          namaLengkap: p.namaLengkap,
          nomorTelepon: p.nomorTelepon,
          jenis: p.jenis || 'pelanggan',
          saldoAwal: p.saldoAwal || 0,
          statusSaldo: p.statusSaldo || 'terima',
          perTanggal: toISODate(new Date()),
          alamat: p.alamat,
        });
      }
    });
    toast.success(`${parsedData.length} pihak berhasil diimpor`);
    setParsedData([]);
    setFileName('');
  };

  return (
    <div className="space-y-4 max-w-screen-xl">
      <h1 className="text-xl font-semibold text-slate-800">Impor Data Pihak</h1>

      {/* Tabs */}
      <div className="flex gap-2">
        <button className="px-4 py-1.5 rounded-full text-sm font-medium bg-emerald-500 text-white">Impor Pihak</button>
        <button className="px-4 py-1.5 rounded-full text-sm font-medium bg-white border border-slate-200 text-slate-600 hover:border-emerald-300">Impor Barang</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Instructions */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-800">Impor Pihak dalam 3 Langkah</h2>

          {/* Step 1 */}
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">1</div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-800 text-sm mb-2">Unduh File Contoh</h3>
                <div className="overflow-x-auto">
                  <table className="text-xs border-collapse border border-slate-200 w-full mb-3 rounded">
                    <thead>
                      <tr className="bg-slate-50">
                        {['Nama Pihak', 'No Telp', 'Jenis', 'Saldo', 'Status', 'Alamat'].map((h) => (
                          <th key={h} className="border border-slate-200 px-2 py-1 text-left font-semibold text-slate-600">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-slate-200 px-2 py-1 text-slate-500">Budi</td>
                        <td className="border border-slate-200 px-2 py-1 text-slate-500">0812...</td>
                        <td className="border border-slate-200 px-2 py-1 text-slate-500">pelanggan</td>
                        <td className="border border-slate-200 px-2 py-1 text-slate-500">1000000</td>
                        <td className="border border-slate-200 px-2 py-1 text-slate-500">terima</td>
                        <td className="border border-slate-200 px-2 py-1 text-slate-500">Jl. ...</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <button className="flex items-center gap-2 text-sm border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors text-slate-600">
                  <FileSpreadsheet size={14} className="text-emerald-500" />
                  Unduh File Contoh .xlsx
                </button>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">2</div>
              <div>
                <h3 className="font-semibold text-slate-800 text-sm">Isi Data</h3>
                <div className="flex items-center gap-2 mt-1">
                  <Edit3 size={14} className="text-slate-400" />
                  <p className="text-xs text-slate-500">Isi data sesuai format kolom yang tersedia</p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">3</div>
              <div>
                <h3 className="font-semibold text-slate-800 text-sm">Unggah & Konfirmasi</h3>
                <div className="flex items-center gap-2 mt-1">
                  <Upload size={14} className="text-slate-400" />
                  <p className="text-xs text-slate-500">Unggah file dan konfirmasi pemetaan kolom</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Dropzone */}
        <div>
          {parsedData.length === 0 ? (
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                const file = e.dataTransfer.files[0];
                if (file) handleFile(file);
              }}
              onClick={() => fileRef.current?.click()}
              className={cn(
                'border-2 border-dashed rounded-2xl p-8 lg:p-12 flex flex-col items-center justify-center gap-3',
                'min-h-[300px] cursor-pointer transition-all',
                dragOver
                  ? 'border-emerald-400 bg-emerald-50'
                  : 'border-slate-300 bg-slate-50 hover:border-emerald-300 hover:bg-emerald-50/50'
              )}
            >
              <CloudUpload size={48} className={cn('transition-colors', dragOver ? 'text-emerald-400' : 'text-slate-400')} />
              <div className="text-center">
                <p className="font-medium text-slate-700">Klik untuk Mengunggah</p>
                <p className="text-sm text-slate-400 mt-0.5">atau seret & lepas file di sini</p>
                <p className="text-xs text-slate-400 mt-2">Hanya file .xlsx/.csv, maks 500 baris & 1MB</p>
              </div>
              <input
                ref={fileRef}
                type="file"
                accept=".xlsx,.xls,.csv"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFile(file);
                }}
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-slate-200 p-4">
                <p className="text-sm font-medium text-slate-800 mb-1">
                  ✅ Berhasil membaca {parsedData.length} baris data
                </p>
                <p className="text-xs text-slate-400">dari file: {fileName}</p>
              </div>

              {/* Preview */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <p className="text-xs font-semibold text-slate-500 px-4 py-2 border-b border-slate-100">Preview (5 baris pertama)</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="text-left px-3 py-2 font-semibold text-slate-500">Nama</th>
                        <th className="text-left px-3 py-2 font-semibold text-slate-500">Telepon</th>
                        <th className="text-left px-3 py-2 font-semibold text-slate-500">Jenis</th>
                        <th className="text-right px-3 py-2 font-semibold text-slate-500">Saldo</th>
                      </tr>
                    </thead>
                    <tbody>
                      {parsedData.slice(0, 5).map((p, i) => (
                        <tr key={i} className="border-b border-slate-50">
                          <td className="px-3 py-2">{p.namaLengkap}</td>
                          <td className="px-3 py-2 text-slate-400">{p.nomorTelepon || '-'}</td>
                          <td className="px-3 py-2">{p.jenis}</td>
                          <td className="px-3 py-2 text-right">{p.saldoAwal?.toLocaleString('id-ID')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => { setParsedData([]); setFileName(''); }}
                  className="flex-1"
                >
                  Batalkan
                </Button>
                <Button onClick={handleImport} className="flex-1">
                  Konfirmasi & Impor {parsedData.length} Pihak
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
