'use client';

import { useState } from 'react';

export default function TombolSimpan({ judulBuku }) {
  const [tersimpan, setTersimpan] = useState(false);
  const jumlahPeminat = tersimpan ? 9 : 8;

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        aria-pressed={tersimpan}
        onClick={() => setTersimpan((sebelumnya) => !sebelumnya)}
        className={`cursor-pointer rounded-lg border px-5 py-2.5 text-sm font-semibold transition ${
          tersimpan
            ? 'border-emerald-700 bg-emerald-700 text-white hover:bg-emerald-800'
            : 'border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white'
        }`}
      >
        {tersimpan ? '✓ Tersimpan di Daftar Baca' : '+ Simpan ke Daftar Baca'}
      </button>
      <span aria-live="polite" className="text-sm text-slate-600">
        {jumlahPeminat} mahasiswa menyimpan <strong>{judulBuku}</strong>
      </span>
    </div>
  );
}
