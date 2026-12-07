import Link from 'next/link';

export default async function HalamanInspirasi() {
  const res = await fetch('https://dummyjson.com/products/category/laptops?limit=6', { cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal mengambil referensi peralatan dari DummyJSON.');

  const { products } = await res.json();

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Referensi Laptop untuk UKM</h1>
          <p className="text-sm text-slate-600">Daftar produk referensi dari API publik DummyJSON.</p>
        </div>
        <Link href="/" className="text-sm font-semibold text-slate-800 underline">Kembali ke Daftar Barang</Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {products.map((produk) => (
          <article key={produk.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex justify-between text-xs font-semibold text-slate-500">
              <span>{produk.brand}</span>
              <span>Rating: {produk.rating}</span>
            </div>
            <h2 className="mt-1 font-bold">
              <Link href={`/inspirasi/${produk.id}`} className="hover:underline">{produk.title}</Link>
            </h2>
            <p className="mt-2 text-sm text-slate-600">{produk.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
