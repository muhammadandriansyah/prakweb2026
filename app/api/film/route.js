import { NextResponse } from 'next/server';
import { getSemuaFilm, setSemuaFilm } from '@/lib/filmStore';

// GET /api/film (mendukung ?cari=... dan ?genre=...)
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const cari = searchParams.get('cari')?.toLowerCase() || '';
  const genre = searchParams.get('genre') || '';

  let hasil = getSemuaFilm();

  if (cari) {
    hasil = hasil.filter((f) => f.judul.toLowerCase().includes(cari));
  }

  if (genre && genre !== 'Semua') {
    hasil = hasil.filter((f) => f.genre.toLowerCase() === genre.toLowerCase());
  }

  return NextResponse.json({
    sukses: true,
    total: hasil.length,
    data: hasil,
  });
}

// POST /api/film
export async function POST(request) {
  try {
    const body = await request.json();
    const { judul, genre, tahun } = body;

    if (!judul || !judul.trim() || !genre || !tahun || Number(tahun) <= 1880) {
      return NextResponse.json(
        {
          sukses: false,
          pesan: 'Judul, genre, dan tahun rilis yang valid wajib diisi.',
        },
        { status: 400 }
      );
    }

    const daftar = getSemuaFilm();
    const idBaru = daftar.length > 0 ? Math.max(...daftar.map((f) => f.id)) + 1 : 1;

    const filmBaru = {
      id: idBaru,
      judul: judul.trim(),
      genre: genre.trim(),
      tahun: Number(tahun),
      sudahDitonton: false,
    };

    setSemuaFilm([...daftar, filmBaru]);

    return NextResponse.json(
      {
        sukses: true,
        pesan: 'Film berhasil ditambahkan.',
        data: filmBaru,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { sukses: false, pesan: 'Format JSON tidak valid.' },
      { status: 400 }
    );
  }
}