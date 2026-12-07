import { NextResponse } from 'next/server';
import { getSemuaMenu, setSemuaMenu } from '@/lib/menuStore';

function menuTidakDitemukan(id) {
  return NextResponse.json({ pesan: `Menu dengan ID ${id} tidak ditemukan.` }, { status: 404 });
}

// GET /api/menu/:id
export async function GET(_request, { params }) {
  const { id } = await params;
  const menu = getSemuaMenu().find((menu) => menu.id === Number(id));

  if (!menu) return menuTidakDitemukan(id);
  return NextResponse.json({ data: menu }, { status: 200 });
}

// PATCH /api/menu/:id
export async function PATCH(request, { params }) {
  const { id } = await params;
  const body = await request.json().catch(() => null);
  const menu = getSemuaMenu().find((menu) => menu.id === Number(id));

  if (!menu) return menuTidakDitemukan(id);
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }

  const ubahHarga = Object.hasOwn(body, 'harga');
  const ubahStatus = Object.hasOwn(body, 'tersedia');
  const hargaValid = Number.isFinite(body.harga) && body.harga > 0;
  const statusValid = typeof body.tersedia === 'boolean';

  if ((!ubahHarga && !ubahStatus) || (ubahHarga && !hargaValid) || (ubahStatus && !statusValid)) {
    return NextResponse.json({ pesan: 'Isi harga lebih dari 0 atau status tersedia yang valid.' }, { status: 400 });
  }

  if (ubahHarga) menu.harga = body.harga;
  if (ubahStatus) menu.tersedia = body.tersedia;
  return NextResponse.json({ pesan: 'Data menu berhasil diperbarui.', data: menu }, { status: 200 });
}

// DELETE /api/menu/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const daftarMenu = getSemuaMenu();
  const hasil = daftarMenu.filter((menu) => menu.id !== Number(id));

  if (hasil.length === daftarMenu.length) return menuTidakDitemukan(id);
  setSemuaMenu(hasil);
  return NextResponse.json({ pesan: `Menu dengan ID ${id} berhasil dihapus.` }, { status: 200 });
}
