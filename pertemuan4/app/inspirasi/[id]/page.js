import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function DetailResep({ params }) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id)) notFound();

  const res = await fetch(`https://dummyjson.com/recipes/${id}`, { cache: 'no-store' });
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error('Gagal mengambil detail resep.');

  const resep = await res.json();

  return (
    <article className="space-y-5 rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
      <Link href="/inspirasi" className="text-sm font-semibold text-stone-800 underline">Kembali ke Inspirasi Resep</Link>
      <header>
        <h1 className="text-2xl font-bold">{resep.name}</h1>
        <p className="mt-1 text-sm text-stone-600">{resep.cuisine} | {resep.difficulty} | {resep.prepTimeMinutes} menit</p>
      </header>
      <section>
        <h2 className="font-bold">Daftar Bahan</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-stone-700">
          {resep.ingredients.map((bahan) => <li key={bahan}>{bahan}</li>)}
        </ul>
      </section>
    </article>
  );
}
