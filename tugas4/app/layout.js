import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'Inventaris UKM, Modul 4 Praktikum Web',
  description: 'Data Fetching & Route Handlers API di Next.js 16',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <nav className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-3.5">
            <span className="font-bold">Inventaris UKM</span>
            <div className="flex flex-wrap gap-4 text-sm font-semibold text-slate-700">
              <Link href="/" className="hover:text-slate-950">Daftar Barang</Link>
              <Link href="/inspirasi" className="hover:text-slate-950">Referensi Peralatan</Link>
              <Link href="/api/barang" target="_blank" className="hover:text-slate-950">JSON API</Link>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-5xl px-6 py-7">{children}</main>
      </body>
    </html>
  );
}
