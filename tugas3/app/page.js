import Link from 'next/link';
import KartuKegiatan from '@/components/KartuKegiatan';
import { kegiatan } from '@/data/kegiatan';

export default function BerandaPage() {
  const [terdekat] = kegiatan;

  return (
    <>
      <section className="hero">
        <div>
          <h1>Temukan kegiatan<br className="jeda-judul" /> di sela kuliah.</h1>
          <p>Jelajahi kegiatan, kelas, dan diskusi. Lihat jadwal serta persiapan sebelum kamu datang.</p>
          <Link href="/kegiatan" className="tombol">Lihat semua kegiatan <span aria-hidden="true">→</span></Link>
        </div>
        <aside className="unggulan" aria-label="Agenda terdekat">
          <p className="label">Agenda terdekat</p>
          <KartuKegiatan item={terdekat} />
        </aside>
      </section>
      <section className="jalur">
        <div>
          <h2>Siap ikut kegiatan?</h2>
          <p>Baca panduan untuk memilih agenda dan menyiapkan perlengkapan.</p>
        </div>
        <Link href="/panduan" className="tautan-panah">Baca panduan <span aria-hidden="true">→</span></Link>
      </section>
    </>
  );
}
