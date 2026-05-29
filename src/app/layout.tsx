import type { Metadata } from 'next';
import './globals.css';
import { ToastContainer } from '@/components/ui/Toast';

export const metadata: Metadata = {
  title: 'LanggengApp — Pembukuan Digital',
  description: 'Aplikasi pembukuan digital minimalist untuk bisnis Anda. Kelola penjualan, pembelian, inventaris, dan laporan keuangan dengan mudah.',
  keywords: 'pembukuan, akuntansi, bisnis, invoice, faktur, keuangan',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
        <ToastContainer />
      </body>
    </html>
  );
}
