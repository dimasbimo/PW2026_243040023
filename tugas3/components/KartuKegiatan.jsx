import Link from 'next/link';
import { tanggalKegiatan } from '@/data/kegiatan';

export default function KartuKegiatan({ item }) {
  return (
    <article className="kartu">
      <div className="meta">
        <span>{item.jenis}</span>
        <time dateTime={item.tanggal}>{tanggalKegiatan(item.tanggal)}</time>
      </div>
      <h2><Link href={`/kegiatan/${item.id}`}>{item.judul}</Link></h2>
      <p>{item.deskripsi}</p>
      <p className="tempat">{item.tempat} · {item.jam}</p>
    </article>
  );
}
