import KartuKegiatan from '@/components/KartuKegiatan';
import { kegiatan } from '@/data/kegiatan';

export const metadata = { title: 'Kegiatan' };

export default function KegiatanPage() {
  return (
    <section>
      <div className="judul-halaman">
        <h1>Kegiatan kampus</h1>
        <p>Pilih kegiatan untuk melihat jadwal, lokasi, dan persiapan.</p>
      </div>
      <div className="daftar-kegiatan">
        {kegiatan.map((item) => <KartuKegiatan key={item.id} item={item} />)}
      </div>
    </section>
  );
}
