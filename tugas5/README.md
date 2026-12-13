# Katalog Buku Dimas

Tugas Mandiri Modul 5 menggunakan Next.js App Router, Prisma 6, dan PostgreSQL di Supabase. Judul, penulis, dan status buku dapat dikelola dari halaman utama. Kolom pencarian mencocokkan sebagian judul atau nama penulis.

1. Salin `.env.example` menjadi `.env` di folder ini. Isi kedua URI dari menu **Connect** proyek Supabase.
2. Gunakan transaction pooler port `6543` dengan `pgbouncer=true` untuk `DATABASE_URL`. Gunakan session pooler port `5432` untuk `DIRECT_URL`. Jika proyek Supabase dipakai bersama aplikasi lain, tambahkan `schema=tugas5_243040023` pada kedua URI agar tabel katalog berada di skema tersendiri. Git mengabaikan `.env`.
3. Dari folder `tugas5`, jalankan perintah berikut dan buka [http://localhost:3000](http://localhost:3000).

   ```sh
   npm ci
   npx prisma db push
   npm run dev
   ```
