import { connection } from "next/server";
import { DEFAULT_NOTE_CATEGORY, NOTE_CATEGORIES } from "@/lib/note-category";
import { createNote, deleteNote, getNotes, updateNote } from "./actions";

export default async function HomePage() {
  await connection();
  const notes = await getNotes();

  return (
    <main className="mx-auto max-w-xl space-y-6 p-6">
      <h1 className="text-xl font-bold">Catatan Praktikum (Next.js + Prisma + Supabase)</h1>

      <form action={createNote} className="space-y-3 rounded border border-slate-300 bg-white p-4">
        <h2 className="text-sm font-semibold">Tambah Catatan Baru</h2>
        <input
          name="title"
          aria-label="Judul catatan baru"
          placeholder="Judul catatan..."
          required
          className="w-full rounded border border-slate-300 p-2 text-sm"
        />
        <textarea
          name="content"
          aria-label="Isi catatan baru"
          placeholder="Tulis isi catatan di sini..."
          required
          className="w-full rounded border border-slate-300 p-2 text-sm"
        />
        <div className="space-y-1">
          <label htmlFor="note-category" className="block text-sm font-medium">Kategori</label>
          <select
            id="note-category"
            name="category"
            defaultValue={DEFAULT_NOTE_CATEGORY}
            className="w-full rounded border border-slate-300 p-2 text-sm"
          >
            {NOTE_CATEGORIES.map((category) => <option key={category}>{category}</option>)}
          </select>
        </div>
        <button type="submit" className="rounded bg-black px-4 py-2 text-sm text-white">
          Simpan Catatan
        </button>
      </form>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold">Daftar Catatan Tersimpan ({notes.length})</h2>
        {notes.length === 0 ? (
          <p className="text-sm text-slate-500">Belum ada catatan di database.</p>
        ) : (
          notes.map((note) => (
            <article key={note.id} className="space-y-2 rounded border border-slate-300 bg-white p-4">
              <p className="inline-block rounded bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
                {note.category}
              </p>
              <form action={updateNote} className="space-y-2">
                <input type="hidden" name="id" value={note.id} />
                <input
                  name="title"
                  aria-label="Judul catatan"
                  defaultValue={note.title}
                  required
                  className="w-full border-b border-slate-300 pb-1 text-sm font-semibold"
                />
                <textarea
                  name="content"
                  aria-label="Isi catatan"
                  defaultValue={note.content}
                  required
                  className="w-full rounded border border-slate-300 p-2 text-sm"
                />
                <button type="submit" className="rounded bg-blue-600 px-3 py-1 text-xs text-white">
                  Simpan Perubahan
                </button>
              </form>
              <form action={deleteNote}>
                <input type="hidden" name="id" value={note.id} />
                <button type="submit" className="text-xs text-red-600 underline">
                  Hapus Catatan
                </button>
              </form>
            </article>
          ))
        )}
      </section>
    </main>
  );
}
