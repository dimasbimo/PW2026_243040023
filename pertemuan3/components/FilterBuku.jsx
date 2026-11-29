'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function FilterBuku({ daftarBuku }) {
  const [kategoriAktif, setKategoriAktif] = useState('Semua');
  const kategori = ['Semua', ...new Set(daftarBuku.map((buku) => buku.kategori))];
  const bukuTerlihat = kategoriAktif === 'Semua'
    ? daftarBuku
    : daftarBuku.filter((buku) => buku.kategori === kategoriAktif);

  return (
    <section className="mt-5" aria-label="Filter kategori buku">
      <div className="flex flex-wrap gap-2">
        {kategori.map((pilihan) => (
          <button
            key={pilihan}
            type="button"
            aria-pressed={pilihan === kategoriAktif}
            onClick={() => setKategoriAktif(pilihan)}
            className={`cursor-pointer rounded-full border px-3 py-1.5 text-sm font-medium transition ${
              pilihan === kategoriAktif
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-300 bg-white text-slate-800 hover:border-slate-600'
            }`}
          >
            {pilihan}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 text-sm text-slate-600">{bukuTerlihat.length} buku ditampilkan</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {bukuTerlihat.map((buku) => (
          <article key={buku.id} className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-400">
            <div>
              <div className="flex items-center justify-between">
                <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-2xl">
                  {buku.ikon}
                </span>
                <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                  buku.status === 'Tersedia' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {buku.status}
                </span>
              </div>
              <h2 className="mt-4 text-lg font-semibold text-slate-900">{buku.judul}</h2>
              <p className="mt-0.5 text-xs text-slate-500">{buku.penulis} ({buku.tahun})</p>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600">{buku.ringkasan}</p>
            </div>
            <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
              <span className="text-xs font-medium text-slate-500">{buku.kategori}</span>
              <Link href={`/buku/${buku.id}`} aria-label={`Lihat detail ${buku.judul}`} className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800">
                Lihat Detail
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
