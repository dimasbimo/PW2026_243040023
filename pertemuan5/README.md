# Catatan Praktikum

Eksperimen Modul 5 menggunakan Next.js, Prisma 6, dan PostgreSQL di Supabase.

1. Di dasbor proyek Supabase, buka **Connect** dan salin URI **Transaction pooler** port `6543` dan **Session pooler** port `5432`.
2. Di folder `pertemuan5`, salin `.env.example` menjadi `.env`. Isi `DATABASE_URL` dengan URI transaction pooler dan tambahkan parameter `pgbouncer=true`. Isi `DIRECT_URL` dengan URI session pooler atau URI direct port `5432`. Gunakan `sslmode=require` pada kedua URI dan lakukan URL encoding pada karakter khusus di kata sandi. Git mengabaikan `.env`.
3. Jalankan perintah berikut dari `pertemuan5`.

   ```sh
   npm ci
   npx prisma db push
   npm run dev
   ```

4. Buka [http://localhost:3000](http://localhost:3000) dan **Table Editor → Note** di Supabase. Tambah catatan, muat ulang halaman, ubah judul atau isi, lalu hapus. Cocokkan setiap perubahan dengan baris di tabel.
