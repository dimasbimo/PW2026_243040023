export const kegiatan = [
  {
    id: 'lomba-vibe-coding',
    judul: 'Lomba Vibe Coding',
    jenis: 'Lomba',
    tanggal: '2026-12-03',
    jam: '13.00–17.00 WIB',
    tempat: 'Aula Otto',
    kapasitas: 80,
    deskripsi: 'Buat prototipe aplikasi dengan bantuan AI berdasarkan tema yang diumumkan saat lomba, lalu demokan hasilnya kepada juri.',
    persiapan: 'Bentuk tim berisi 2–3 orang. Bawa laptop, pengisi daya, dan siapkan alat coding berbantuan AI yang akan digunakan.',
  },
  {
    id: 'seminar-keamanan-siber',
    judul: 'Seminar Keamanan Siber',
    jenis: 'Seminar',
    tanggal: '2026-12-05',
    jam: '09.00–11.00 WIB',
    tempat: 'Aula Hasan',
    kapasitas: 60,
    deskripsi: 'Kenali ciri phishing dan pelajari cara melindungi akun serta data pribadi dalam kegiatan kuliah sehari-hari.',
    persiapan: 'Siapkan satu pertanyaan tentang keamanan akun atau privasi digital untuk sesi tanya jawab.',
  },
  {
    id: 'portofolio-digital',
    judul: 'Workshop Portofolio Digital',
    jenis: 'Workshop',
    tanggal: '2026-12-08',
    jam: '15.30–17.00 WIB',
    tempat: 'SB601',
    kapasitas: 45,
    deskripsi: 'Susun satu proyek IT menjadi studi kasus portofolio yang menjelaskan masalah, peranmu, dan hasilnya.',
    persiapan: 'Bawa laptop, pilih satu proyek kuliah atau pribadi, dan siapkan tautan repositori atau tangkapan layar proyek.',
  },
  {
    id: 'kelas-git-github',
    judul: 'Kelas Git dan GitHub',
    jenis: 'Kelas',
    tanggal: '2026-12-10',
    jam: '13.00–15.00 WIB',
    tempat: 'SB602',
    kapasitas: 20,
    deskripsi: 'Latih alur kerja tim dengan membuat branch, mencatat perubahan lewat commit, dan meninjau pull request.',
    persiapan: 'Bawa laptop yang sudah terpasang Git dan siapkan akun GitHub untuk praktik kolaborasi.',
  },
  {
    id: 'prototipe-game-2d',
    judul: 'Workshop Prototipe Game 2D',
    jenis: 'Workshop',
    tanggal: '2026-12-12',
    jam: '09.00–12.00 WIB',
    tempat: 'SB603',
    kapasitas: 20,
    deskripsi: 'Buat prototipe game 2D sederhana di Godot dengan gerak karakter, objek yang bisa dikumpulkan, dan skor.',
    persiapan: 'Bawa laptop yang sudah terpasang Godot dan siapkan satu ide mekanik game sederhana.',
  },
  {
    id: 'diskusi-karier-software-developer',
    judul: 'Diskusi Karier Software Developer',
    jenis: 'Diskusi',
    tanggal: '2026-12-15',
    jam: '13.30–15.30 WIB',
    tempat: 'Aula Hasan',
    kapasitas: 50,
    deskripsi: 'Bahas peran frontend, backend, dan QA, serta keterampilan yang bisa dilatih lewat proyek kuliah untuk persiapan magang.',
    persiapan: 'Siapkan satu pertanyaan tentang jalur karier, persiapan magang, atau proyek yang ingin kamu kembangkan.',
  },
];

const formatTanggal = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function tanggalKegiatan(tanggal) {
  return formatTanggal.format(new Date(tanggal));
}
