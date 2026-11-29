import { jamLayanan } from '@/data/layanan';

export const metadata = { title: 'Kontak | BacaKampus' };

export default function KontakPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Kontak BacaKampus</h1>
        <p className="mt-2 text-slate-600">Hubungi pustakawan untuk menanyakan koleksi, peminjaman, dan pengembalian buku.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Jam Layanan</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            {jamLayanan.map((jam) => <li key={jam}>{jam}</li>)}
          </ul>
        </section>
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Kontak Pustakawan</h2>
          <p className="mt-2 text-sm text-slate-600">Email simulasi untuk latihan</p>
          <a href="mailto:pustakawan@bacakampus.example" className="mt-1 inline-block break-all text-sm font-medium text-slate-900 underline">pustakawan@bacakampus.example</a>
        </section>
      </div>
    </div>
  );
}
