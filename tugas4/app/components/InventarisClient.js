'use client';

import { useEffect, useState } from 'react';

const KATEGORI_LIST = ['Semua', 'Elektronik', 'Perlengkapan', 'Aksesori'];
const kolom = 'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm';
const tombol = 'rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50';

export default function InventarisClient() {
  const [daftarBarang, setDaftarBarang] = useState([]);
  const [cari, setCari] = useState('');
  const [filter, setFilter] = useState({ cari: '', kategori: 'Semua' });
  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState('Elektronik');
  const [jumlah, setJumlah] = useState('');
  const [edisi, setEdisi] = useState(null);
  const [loading, setLoading] = useState(true);
  const [memproses, setMemproses] = useState(false);
  const [pesanError, setPesanError] = useState('');
  const [versi, setVersi] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams();
    if (filter.cari) params.set('cari', filter.cari);
    if (filter.kategori !== 'Semua') params.set('kategori', filter.kategori);

    async function muatBarang() {
      try {
        const res = await fetch(`/api/barang?${params}`, { signal: controller.signal });
        if (!res.ok) throw new Error('Gagal memuat daftar barang.');
        const json = await res.json();
        if (!controller.signal.aborted) setDaftarBarang(json.data);
      } catch (error) {
        if (!controller.signal.aborted) setPesanError(error.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    muatBarang();
    return () => controller.abort();
  }, [filter, versi]);

  function terapkanFilter(kategoriBaru) {
    setPesanError('');
    setLoading(true);
    setFilter({ cari: cari.trim(), kategori: kategoriBaru });
  }

  async function ubahBarang(url, method, data) {
    setMemproses(true);
    setPesanError('');
    try {
      const res = await fetch(url, {
        method,
        headers: data ? { 'Content-Type': 'application/json' } : undefined,
        body: data ? JSON.stringify(data) : undefined,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.pesan || 'Gagal menyimpan perubahan barang.');
      setLoading(true);
      setVersi((nilai) => nilai + 1);
      return true;
    } catch (error) {
      setPesanError(error.message);
      return false;
    } finally {
      setMemproses(false);
    }
  }

  async function handleTambah(event) {
    event.preventDefault();
    if (await ubahBarang('/api/barang', 'POST', { nama, kategori, jumlah: Number(jumlah) })) {
      setNama('');
      setJumlah('');
    }
  }

  async function handleEditJumlah(event, id) {
    event.preventDefault();
    if (await ubahBarang(`/api/barang/${id}`, 'PATCH', { jumlah: Number(edisi.jumlah) })) {
      setEdisi(null);
    }
  }

  const totalTersedia = daftarBarang.filter((barang) => barang.tersedia).length;
  const ringkasan = [
    ['TOTAL MENU', daftarBarang.length],
    ['TERSEDIA', totalTersedia],
    ['DIPINJAM', daftarBarang.length - totalTersedia],
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Inventaris Peralatan UKM</h1>
          <p className="text-sm text-slate-600">Kelola peralatan dan ketersediaan peminjaman melalui Route Handler /api/barang.</p>
        </div>
        <div className="flex gap-3">
          {ringkasan.map(([label, nilai]) => (
            <div key={label} className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center">
              <p className="text-lg font-bold">{nilai}</p>
              <p className="text-xs font-semibold text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleTambah} className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold">Tambah Barang Baru (POST /api/barang)</h2>
        <div className="grid gap-3 md:grid-cols-4">
          <input aria-label="Nama barang" className={kolom} placeholder="Nama barang (mis. Mikrofon)" value={nama} onChange={(event) => setNama(event.target.value)} required />
          <select aria-label="Kategori" className={kolom} value={kategori} onChange={(event) => setKategori(event.target.value)}>
            {KATEGORI_LIST.slice(1).map((namaKategori) => <option key={namaKategori}>{namaKategori}</option>)}
          </select>
          <input aria-label="Jumlah" className={kolom} type="number" min="1" placeholder="Jumlah unit" value={jumlah} onChange={(event) => setJumlah(event.target.value)} required />
          <button className={tombol} disabled={memproses}>+ Simpan Barang</button>
        </div>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <form onSubmit={(event) => { event.preventDefault(); terapkanFilter(filter.kategori); }} className="flex flex-1 gap-2">
          <input aria-label="Cari barang" className={`${kolom} min-w-0 flex-1`} placeholder="Cari nama barang, misalnya kamera atau tripod..." value={cari} onChange={(event) => setCari(event.target.value)} />
          <button className={tombol}>Cari</button>
        </form>
        <div className="flex flex-wrap gap-1.5">
          {KATEGORI_LIST.map((namaKategori) => (
            <button key={namaKategori} onClick={() => terapkanFilter(namaKategori)} aria-pressed={namaKategori === filter.kategori} className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${namaKategori === filter.kategori ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-300 bg-white text-slate-700'}`}>
              {namaKategori}
            </button>
          ))}
        </div>
      </div>

      {pesanError && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{pesanError}</p>}
      {loading && <p role="status" className="text-sm text-slate-500">Memuat data dari /api/barang...</p>}
      {!loading && daftarBarang.length === 0 && <p className="text-sm text-slate-500">Tidak ada barang yang cocok.</p>}

      {!loading && <div className="grid gap-4 md:grid-cols-2">
        {daftarBarang.map((barang) => (
          <article key={barang.id} className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-500">{barang.kategori}</span>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${barang.tersedia ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
                {barang.tersedia ? 'Tersedia' : 'Dipinjam'}
              </span>
            </div>
            <div>
              <h3 className="font-bold">{barang.nama}</h3>
              <p className="text-sm font-semibold text-slate-700">{barang.jumlah.toLocaleString('id-ID')} unit</p>
            </div>
            <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3 text-xs font-semibold">
              <button className="rounded-lg border border-slate-300 px-3 py-1.5" disabled={memproses} onClick={() => ubahBarang(`/api/barang/${barang.id}`, 'PATCH', { tersedia: !barang.tersedia })}>
                {barang.tersedia ? 'Tandai Dipinjam (PATCH)' : 'Tandai Tersedia (PATCH)'}
              </button>
              <button className="rounded-lg border border-slate-300 px-3 py-1.5" onClick={() => setEdisi({ id: barang.id, jumlah: String(barang.jumlah) })}>Edit Jumlah (PATCH)</button>
              <button className="rounded-lg bg-red-50 px-3 py-1.5 text-red-700 hover:bg-red-100" disabled={memproses} onClick={() => ubahBarang(`/api/barang/${barang.id}`, 'DELETE')}>Hapus (DELETE)</button>
            </div>
            {edisi?.id === barang.id && (
              <form className="flex flex-wrap gap-2" onSubmit={(event) => handleEditJumlah(event, barang.id)}>
                <input aria-label={`Jumlah baru ${barang.nama}`} className={kolom} type="number" min="1" value={edisi.jumlah} onChange={(event) => setEdisi({ ...edisi, jumlah: event.target.value })} required />
                <button className={tombol} disabled={memproses}>Simpan Jumlah</button>
                <button className={kolom} type="button" onClick={() => setEdisi(null)}>Batal</button>
              </form>
            )}
          </article>
        ))}
      </div>}
    </div>
  );
}
