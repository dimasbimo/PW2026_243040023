import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="galat">
      <p className="label">404</p>
      <h1>Halaman tidak ditemukan</h1>
      <p>Alamat yang kamu buka tidak cocok dengan halaman atau kegiatan yang tersedia.</p>
      <Link href="/kegiatan" className="tombol">Kembali ke katalog kegiatan</Link>
    </section>
  );
}
