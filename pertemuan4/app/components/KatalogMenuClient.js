'use client';

import { useEffect, useState } from 'react';

const KATEGORI_LIST = ['Semua', 'Kopi', 'Non-Kopi', 'Camilan'];
const kolom = 'rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm';
const tombol = 'rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800 disabled:opacity-50';

export default function KatalogMenuClient() {
  const [daftarMenu, setDaftarMenu] = useState([]);
  const [cari, setCari] = useState('');
  const [filter, setFilter] = useState({ cari: '', kategori: 'Semua' });
  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState('Kopi');
  const [harga, setHarga] = useState('');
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

    async function muatMenu() {
      try {
        const res = await fetch(`/api/menu?${params}`, { signal: controller.signal });
        if (!res.ok) throw new Error('Gagal memuat daftar menu.');
        const json = await res.json();
        if (!controller.signal.aborted) setDaftarMenu(json.data);
      } catch (error) {
        if (!controller.signal.aborted) setPesanError(error.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    muatMenu();
    return () => controller.abort();
  }, [filter, versi]);

  function terapkanFilter(kategoriBaru) {
    setPesanError('');
    setLoading(true);
    setFilter({ cari: cari.trim(), kategori: kategoriBaru });
  }

  async function ubahMenu(url, method, data) {
    setMemproses(true);
    setPesanError('');
    try {
      const res = await fetch(url, {
        method,
        headers: data ? { 'Content-Type': 'application/json' } : undefined,
        body: data ? JSON.stringify(data) : undefined,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.pesan || 'Gagal menyimpan perubahan menu.');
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
    if (await ubahMenu('/api/menu', 'POST', { nama, kategori, harga: Number(harga) })) {
      setNama('');
      setHarga('');
    }
  }

  async function handleEditHarga(event, id) {
    event.preventDefault();
    if (await ubahMenu(`/api/menu/${id}`, 'PATCH', { harga: Number(edisi.harga) })) {
      setEdisi(null);
    }
  }

  const totalTersedia = daftarMenu.filter((menu) => menu.tersedia).length;
  const ringkasan = [
    ['TOTAL MENU', daftarMenu.length],
    ['TERSEDIA', totalTersedia],
    ['HABIS', daftarMenu.length - totalTersedia],
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Manajemen Menu KopiKampus</h1>
          <p className="text-sm text-stone-600">Kelola daftar minuman dan camilan melalui Route Handler /api/menu.</p>
        </div>
        <div className="flex gap-3">
          {ringkasan.map(([label, nilai]) => (
            <div key={label} className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-center">
              <p className="text-lg font-bold">{nilai}</p>
              <p className="text-xs font-semibold text-stone-500">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleTambah} className="space-y-3 rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold">Tambah Menu Baru (POST /api/menu)</h2>
        <div className="grid gap-3 md:grid-cols-4">
          <input aria-label="Nama menu" className={kolom} placeholder="Nama menu (mis. Matcha Latte)" value={nama} onChange={(event) => setNama(event.target.value)} required />
          <select aria-label="Kategori" className={kolom} value={kategori} onChange={(event) => setKategori(event.target.value)}>
            {KATEGORI_LIST.slice(1).map((namaKategori) => <option key={namaKategori}>{namaKategori}</option>)}
          </select>
          <input aria-label="Harga" className={kolom} type="number" min="1" placeholder="Harga (Rp)" value={harga} onChange={(event) => setHarga(event.target.value)} required />
          <button className={tombol} disabled={memproses}>+ Simpan Menu</button>
        </div>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <form onSubmit={(event) => { event.preventDefault(); terapkanFilter(filter.kategori); }} className="flex flex-1 gap-2">
          <input aria-label="Cari menu" className={`${kolom} min-w-0 flex-1`} placeholder="Cari nama menu, misalnya latte atau matcha..." value={cari} onChange={(event) => setCari(event.target.value)} />
          <button className={tombol}>Cari</button>
        </form>
        <div className="flex flex-wrap gap-1.5">
          {KATEGORI_LIST.map((namaKategori) => (
            <button key={namaKategori} onClick={() => terapkanFilter(namaKategori)} aria-pressed={namaKategori === filter.kategori} className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${namaKategori === filter.kategori ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-300 bg-white text-stone-700'}`}>
              {namaKategori}
            </button>
          ))}
        </div>
      </div>

      {pesanError && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{pesanError}</p>}
      {loading && <p role="status" className="text-sm text-stone-500">Memuat data dari /api/menu...</p>}
      {!loading && daftarMenu.length === 0 && <p className="text-sm text-stone-500">Tidak ada menu yang cocok.</p>}

      {!loading && <div className="grid gap-4 md:grid-cols-2">
        {daftarMenu.map((menu) => (
          <article key={menu.id} className="space-y-3 rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-stone-500">{menu.kategori}</span>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${menu.tersedia ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
                {menu.tersedia ? 'Tersedia' : 'Habis'}
              </span>
            </div>
            <div>
              <h3 className="font-bold">{menu.nama}</h3>
              <p className="text-sm font-semibold text-stone-700">Rp {menu.harga.toLocaleString('id-ID')}</p>
            </div>
            <div className="flex flex-wrap gap-2 border-t border-stone-100 pt-3 text-xs font-semibold">
              <button className="rounded-lg border border-stone-300 px-3 py-1.5" disabled={memproses} onClick={() => ubahMenu(`/api/menu/${menu.id}`, 'PATCH', { tersedia: !menu.tersedia })}>
                {menu.tersedia ? 'Tandai Habis (PATCH)' : 'Tandai Tersedia (PATCH)'}
              </button>
              <button className="rounded-lg border border-stone-300 px-3 py-1.5" onClick={() => setEdisi({ id: menu.id, harga: String(menu.harga) })}>Edit Harga (PATCH)</button>
              <button className="rounded-lg bg-red-50 px-3 py-1.5 text-red-700 hover:bg-red-100" disabled={memproses} onClick={() => ubahMenu(`/api/menu/${menu.id}`, 'DELETE')}>Hapus (DELETE)</button>
            </div>
            {edisi?.id === menu.id && (
              <form className="flex flex-wrap gap-2" onSubmit={(event) => handleEditHarga(event, menu.id)}>
                <input aria-label={`Harga baru ${menu.nama}`} className={kolom} type="number" min="1" value={edisi.harga} onChange={(event) => setEdisi({ ...edisi, harga: event.target.value })} required />
                <button className={tombol} disabled={memproses}>Simpan Harga</button>
                <button className={kolom} type="button" onClick={() => setEdisi(null)}>Batal</button>
              </form>
            )}
          </article>
        ))}
      </div>}
    </div>
  );
}
