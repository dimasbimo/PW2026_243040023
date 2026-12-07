import { NextResponse } from 'next/server';
import { getSemuaMenu } from '@/lib/menuStore';

// GET /api/menu, /api/menu?cari=latte, atau /api/menu?kategori=Kopi
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
  const kategori = (searchParams.get('kategori') || '').trim().toLowerCase();
  let hasil = getSemuaMenu();

  if (kataKunci) {
    hasil = hasil.filter((menu) => menu.nama.toLowerCase().includes(kataKunci));
  }
  if (kategori && kategori !== 'semua') {
    hasil = hasil.filter((menu) => menu.kategori.toLowerCase() === kategori);
  }

  return NextResponse.json({ total: hasil.length, data: hasil }, { status: 200 });
}

// POST /api/menu
export async function POST(request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }

  const nama = typeof body.nama === 'string' ? body.nama.trim() : '';
  const kategori = typeof body.kategori === 'string' ? body.kategori.trim() || 'Kopi' : 'Kopi';
  const harga = typeof body.harga === 'number' || typeof body.harga === 'string' ? Number(body.harga) : NaN;
  if (!nama || !Number.isFinite(harga) || harga <= 0) {
    return NextResponse.json({ pesan: 'Nama menu dan harga lebih dari 0 wajib diisi.' }, { status: 400 });
  }

  const daftarMenu = getSemuaMenu();
  const idBaru = daftarMenu.reduce((id, menu) => Math.max(id, menu.id), 0) + 1;
  const menuBaru = { id: idBaru, nama, kategori, harga, tersedia: true };
  daftarMenu.push(menuBaru);

  return NextResponse.json({ pesan: 'Menu berhasil ditambahkan.', data: menuBaru }, { status: 201 });
}
