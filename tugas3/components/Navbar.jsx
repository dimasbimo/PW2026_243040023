'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menu = [
  { href: '/', label: 'Beranda' },
  { href: '/kegiatan', label: 'Kegiatan' },
  { href: '/panduan', label: 'Panduan' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="nav wadah" aria-label="Navigasi utama">
      <Link href="/" className="merek"><span aria-hidden="true">RT</span> Ruang Temu</Link>
      <ul>
        {menu.map(({ href, label }) => {
          const halaman = pathname === href;
          const bagian = href !== '/' && pathname.startsWith(href + '/');

          return (
            <li key={href}>
              <Link href={href} aria-current={halaman ? 'page' : bagian ? 'location' : undefined}>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
