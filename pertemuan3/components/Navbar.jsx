'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const daftarLink = [
  { href: '/', label: 'Beranda' },
  { href: '/buku', label: 'Katalog Buku' },
  { href: '/tentang', label: 'Tentang' },
  { href: '/kontak', label: 'Kontak' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav aria-label="Navigasi utama" className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-6 py-4">
        <Link href="/" className="text-lg font-bold text-slate-900">
          <span aria-hidden="true">📚</span> BacaKampus
        </Link>
        <ul className="flex flex-wrap items-center gap-2">
          {daftarLink.map(({ href, label }) => {
            const aktif = pathname === href || pathname.startsWith(href + '/');
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={aktif ? (pathname === href ? 'page' : 'location') : undefined}
                  className={`block rounded-lg px-3 py-2 text-sm font-medium transition ${
                    aktif ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
