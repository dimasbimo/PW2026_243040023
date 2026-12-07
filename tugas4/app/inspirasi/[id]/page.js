import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function DetailReferensi({ params }) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id)) notFound();

  const res = await fetch(`https://dummyjson.com/products/${id}`, { cache: 'no-store' });
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error('Gagal mengambil detail produk.');

  const produk = await res.json();
  if (produk.category !== 'laptops') notFound();

  return (
    <article className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <Link href="/inspirasi" className="text-sm font-semibold text-slate-800 underline">Kembali ke Referensi Peralatan</Link>
      <h1 className="text-2xl font-bold">{produk.title}</h1>
      <p className="text-sm font-semibold text-slate-600">{produk.brand} | Rating: {produk.rating}</p>
      <p className="text-sm text-slate-700">{produk.description}</p>
    </article>
  );
}
