import Link from "next/link";
import { createBuku, getBuku } from "./actions";
import { BukuCard, BukuFields } from "./buku";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ cari?: string | string[] }>;
}) {
  const { cari: query } = await searchParams;
  const cari = (typeof query === "string" ? query : query?.[0] ?? "").trim().slice(0, 120);
  const daftar = await getBuku(cari);

  return (
    <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
      <header className="rounded-3xl bg-emerald-950 px-6 py-8 text-white sm:px-9">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Katalog Buku Dimas</h1>
        <p className="mt-2 text-sm leading-relaxed text-emerald-100">
          Kelola koleksi buku dan periksa ketersediaannya.
        </p>
      </header>

      <div className="mt-7 grid gap-7 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
        <section aria-labelledby="judul-tambah">
          <form action={createBuku} className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5">
            <h2 id="judul-tambah" className="text-lg font-semibold">Tambah Buku</h2>
            <BukuFields prefix="tambah" />
            <button type="submit" className="rounded-lg bg-emerald-800 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">
              Simpan Buku
            </button>
          </form>
        </section>

        <section aria-labelledby="judul-daftar" className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="judul-daftar" className="text-xl font-semibold">Daftar Buku</h2>
            <p className="text-sm text-stone-600">{daftar.length} buku</p>
          </div>

          <form method="get" className="flex flex-wrap items-center gap-2">
            <input
              aria-label="Cari judul atau penulis"
              name="cari"
              placeholder="Cari judul atau penulis"
              maxLength={120}
              defaultValue={cari}
              className="min-w-40 flex-1 rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
            />
            <button type="submit" className="rounded-lg bg-emerald-950 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800">
              Cari
            </button>
            {cari && <Link href="/" className="px-2 text-sm font-medium text-emerald-900 underline">Hapus filter</Link>}
          </form>

          {daftar.length === 0 ? (
            <p className="rounded-xl border border-dashed border-stone-300 p-5 text-sm text-stone-600">
              {cari ? `Tidak ada buku yang cocok dengan “${cari}”.` : "Belum ada buku dalam katalog."}
            </p>
          ) : (
            daftar.map(buku => <BukuCard key={buku.id} buku={buku} />)
          )}
        </section>
      </div>
    </main>
  );
}
