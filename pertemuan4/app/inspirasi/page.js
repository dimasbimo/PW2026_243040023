import Link from 'next/link';

export default async function HalamanInspirasi() {
  const res = await fetch('https://dummyjson.com/recipes?limit=6', { cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal mengambil data dari API publik DummyJSON.');

  const { recipes: daftarResep } = await res.json();

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Inspirasi Resep Kafe (API Publik Gratis)</h1>
          <p className="text-sm text-stone-600">Data diambil langsung di Server Component dari dummyjson.com/recipes.</p>
        </div>
        <Link href="/" className="text-sm font-semibold text-stone-800 underline">Kembali ke Katalog Menu</Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {daftarResep.map((resep) => (
          <article key={resep.id} className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
            <div className="flex justify-between text-xs font-semibold text-stone-500">
              <span>{resep.cuisine}</span>
              <span>Rating: {resep.rating}</span>
            </div>
            <h2 className="mt-1 font-bold">
              <Link href={`/inspirasi/${resep.id}`} className="hover:underline">{resep.name}</Link>
            </h2>
            <p className="mt-2 text-xs text-stone-600">Persiapan: {resep.prepTimeMinutes} menit | Level: {resep.difficulty}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
