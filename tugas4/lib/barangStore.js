const dataAwal = [
  { id: 1, nama: 'Kamera Dokumentasi', kategori: 'Elektronik', jumlah: 2, tersedia: true },
  { id: 2, nama: 'Tripod', kategori: 'Perlengkapan', jumlah: 4, tersedia: true },
  { id: 3, nama: 'Kabel HDMI', kategori: 'Aksesori', jumlah: 3, tersedia: false },
];

if (!globalThis.inventarisUkmStore) {
  globalThis.inventarisUkmStore = dataAwal.map((barang) => ({ ...barang }));
}

export function getSemuaBarang() {
  return globalThis.inventarisUkmStore;
}

export function setSemuaBarang(daftarBaru) {
  globalThis.inventarisUkmStore = daftarBaru;
}
