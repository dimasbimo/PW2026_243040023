import { NextResponse } from 'next/server';
import { getSemuaBarang } from '@/lib/barangStore';

const KATEGORI = ['Elektronik', 'Perlengkapan', 'Aksesori'];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const cari = (searchParams.get('cari') || '').trim().toLowerCase();
  const kategori = (searchParams.get('kategori') || '').trim().toLowerCase();
  const data = getSemuaBarang().filter((barang) =>
    barang.nama.toLowerCase().includes(cari) &&
    (!kategori || kategori === 'semua' || barang.kategori.toLowerCase() === kategori)
  );

  return NextResponse.json({ total: data.length, data });
}

export async function POST(request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }

  const nama = typeof body.nama === 'string' ? body.nama.trim() : '';
  const { kategori, jumlah } = body;
  if (!nama || !KATEGORI.includes(kategori) || !Number.isSafeInteger(jumlah) || jumlah < 1) {
    return NextResponse.json({ pesan: 'Isi nama, kategori yang valid, dan jumlah minimal 1.' }, { status: 400 });
  }

  const daftarBarang = getSemuaBarang();
  const id = daftarBarang.reduce((nilai, barang) => Math.max(nilai, barang.id), 0) + 1;
  const data = { id, nama, kategori, jumlah, tersedia: true };
  daftarBarang.push(data);

  return NextResponse.json({ pesan: 'Barang berhasil ditambahkan.', data }, { status: 201 });
}
