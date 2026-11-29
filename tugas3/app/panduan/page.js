import Link from 'next/link';

export const metadata = { title: 'Panduan' };

export default function PanduanPage() {
  return (
    <section>
      <div className="judul-halaman">
        <h1>Panduan ikut kegiatan</h1>
        <p>Persiapkan kunjunganmu sebelum datang ke tempat kegiatan.</p>
      </div>
      <ol className="langkah">
        <li><h2>Pilih agenda</h2><p>Cek topik, waktu, dan lokasi di katalog kegiatan.</p></li>
        <li><h2>Baca persiapan</h2><p>Buka halaman detail untuk mengetahui perlengkapan yang perlu dibawa.</p></li>
        <li><h2>Datang lebih awal</h2><p>Tiba 15 menit sebelum mulai agar sempat menyiapkan perlengkapan.</p></li>
      </ol>
      <Link href="/kegiatan" className="tombol">Lihat kegiatan <span aria-hidden="true">→</span></Link>
    </section>
  );
}
