import { NextResponse } from 'next/server';
import { getSemuaBarang, setSemuaBarang } from '@/lib/barangStore';

function tidakDitemukan(id) {
  return NextResponse.json({ pesan: `Barang dengan ID ${id} tidak ditemukan.` }, { status: 404 });
}

export async function GET(_request, { params }) {
  const { id } = await params;
  const barang = getSemuaBarang().find((barang) => barang.id === Number(id));
  if (!barang) return tidakDitemukan(id);
  return NextResponse.json({ data: barang });
}

export async function PATCH(request, { params }) {
  const { id } = await params;
  const body = await request.json().catch(() => null);
  const barang = getSemuaBarang().find((barang) => barang.id === Number(id));

  if (!barang) return tidakDitemukan(id);
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }

  const ubahJumlah = Object.hasOwn(body, 'jumlah');
  const ubahStatus = Object.hasOwn(body, 'tersedia');
  if ((!ubahJumlah && !ubahStatus) ||
      (ubahJumlah && (!Number.isSafeInteger(body.jumlah) || body.jumlah < 1)) ||
      (ubahStatus && typeof body.tersedia !== 'boolean')) {
    return NextResponse.json({ pesan: 'Isi jumlah minimal 1 atau status ketersediaan yang valid.' }, { status: 400 });
  }

  if (ubahJumlah) barang.jumlah = body.jumlah;
  if (ubahStatus) barang.tersedia = body.tersedia;
  return NextResponse.json({ pesan: 'Barang berhasil diperbarui.', data: barang });
}

export async function DELETE(_request, { params }) {
  const { id } = await params;
  const daftarBarang = getSemuaBarang();
  const hasil = daftarBarang.filter((barang) => barang.id !== Number(id));

  if (hasil.length === daftarBarang.length) return tidakDitemukan(id);
  setSemuaBarang(hasil);
  return NextResponse.json({ pesan: `Barang dengan ID ${id} berhasil dihapus.` });
}
