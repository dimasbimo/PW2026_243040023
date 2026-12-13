import type { Buku } from "@prisma/client";
import { deleteBuku, updateBuku } from "./actions";

const fieldClass = "mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm";
const formatTanggal = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeZone: "Asia/Jakarta",
});

export function BukuFields({ prefix, buku }: { prefix: string; buku?: Buku }) {
  return (
    <>
      <label htmlFor={`${prefix}-judul`} className="block text-sm font-medium">
        Judul
        <input
          id={`${prefix}-judul`}
          name="judul"
          defaultValue={buku?.judul}
          required
          maxLength={120}
          className={fieldClass}
        />
      </label>
      <label htmlFor={`${prefix}-penulis`} className="block text-sm font-medium">
        Penulis
        <input
          id={`${prefix}-penulis`}
          name="penulis"
          defaultValue={buku?.penulis}
          required
          maxLength={120}
          className={fieldClass}
        />
      </label>
      <div>
        <label htmlFor={`${prefix}-status`} className="block text-sm font-medium">Status</label>
        <select id={`${prefix}-status`} name="tersedia" defaultValue={String(buku?.tersedia ?? true)} className={fieldClass}>
          <option value="true">Tersedia</option>
          <option value="false">Dipinjam</option>
        </select>
      </div>
    </>
  );
}

export function BukuCard({ buku }: { buku: Buku }) {
  const kelasStatus = buku.tersedia ? "bg-emerald-100 text-emerald-950" : "bg-amber-100 text-amber-950";

  return (
    <article className="rounded-2xl border border-stone-200 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 break-words">
          <h3 className="text-lg font-semibold">{buku.judul}</h3>
          <p className="mt-1 text-sm text-stone-600">
            {buku.penulis} · <time dateTime={buku.createdAt.toISOString()}>{formatTanggal.format(buku.createdAt)}</time>
          </p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${kelasStatus}`}>
          {buku.tersedia ? "Tersedia" : "Dipinjam"}
        </span>
      </div>

      <details className="mt-4 border-t border-stone-200 pt-3">
        <summary className="cursor-pointer text-sm font-semibold text-emerald-900">Ubah detail buku</summary>
        <form action={updateBuku} className="mt-4 space-y-3">
          <input type="hidden" name="id" value={buku.id} />
          <BukuFields prefix={`buku-${buku.id}`} buku={buku} />
          <button type="submit" className="rounded-lg bg-emerald-800 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">
            Simpan Perubahan
          </button>
        </form>
      </details>

      <form action={deleteBuku} className="mt-3">
        <input type="hidden" name="id" value={buku.id} />
        <button type="submit" className="text-sm font-medium text-red-800 underline hover:text-red-600">
          Hapus Buku
        </button>
      </form>
    </article>
  );
}
