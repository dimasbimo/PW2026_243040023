'use client';

import { useState } from 'react';

export default function TombolAgenda() {
  const [tersimpan, setTersimpan] = useState(false);

  return (
    <div className="aksi-agenda">
      <button
        className="tombol"
        type="button"
        aria-pressed={tersimpan}
        onClick={() => setTersimpan((sebelumnya) => !sebelumnya)}
      >
        {tersimpan ? 'Batalkan simpan' : 'Simpan agenda'}
      </button>
      <p role="status">{tersimpan ? 'Agenda tersimpan untuk sesi ini.' : ''}</p>
    </div>
  );
}
