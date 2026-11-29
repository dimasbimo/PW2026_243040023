import Link from 'next/link';
import { notFound } from 'next/navigation';
import TombolAgenda from '@/components/TombolAgenda';
import { kegiatan, tanggalKegiatan } from '@/data/kegiatan';

export function generateStaticParams() {
  return kegiatan.map(({ id }) => ({ id }));
}

export default async function DetailKegiatanPage({ params }) {
  const { id } = await params;
  const item = kegiatan.find((agenda) => agenda.id === id);
  if (!item) notFound();

  return (
    <>
      <Link href="/kegiatan" className="tautan-balik">← Semua kegiatan</Link>
      <article className="detail">
        <div className="judul-halaman">
          <p className="label">{item.jenis}</p>
          <h1>{item.judul}</h1>
          <p>{item.deskripsi}</p>
        </div>
        <dl className="jadwal">
          <div><dt>Tanggal</dt><dd><time dateTime={item.tanggal}>{tanggalKegiatan(item.tanggal)}</time></dd></div>
          <div><dt>Waktu</dt><dd>{item.jam}</dd></div>
          <div><dt>Lokasi</dt><dd>{item.tempat}</dd></div>
          <div><dt>Perkiraan peserta</dt><dd>{item.kapasitas} orang</dd></div>
        </dl>
        <section className="persiapan">
          <h2>Persiapan</h2>
          <p>{item.persiapan}</p>
        </section>
        <TombolAgenda />
      </article>
    </>
  );
}
