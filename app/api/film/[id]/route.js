import { NextResponse } from 'next/server';
import { getSemuaFilm, setSemuaFilm } from '@/lib/filmStore';

// GET /api/film/:id
export async function GET(_request, { params }) {
  const { id } = await params;
  const film = getSemuaFilm().find((f) => f.id === Number(id));

  if (!film) {
    return NextResponse.json(
      { sukses: false, pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  return NextResponse.json({ sukses: true, data: film });
}

// PATCH /api/film/:id
export async function PATCH(request, { params }) {
  const { id } = await params;
  const daftar = getSemuaFilm();
  const index = daftar.findIndex((f) => f.id === Number(id));

  if (index === -1) {
    return NextResponse.json(
      { sukses: false, pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();
    const filmLama = daftar[index];

    const filmUpdate = {
      ...filmLama,
      judul: body.judul !== undefined ? String(body.judul).trim() : filmLama.judul,
      genre: body.genre !== undefined ? String(body.genre).trim() : filmLama.genre,
      tahun: body.tahun !== undefined ? Number(body.tahun) : filmLama.tahun,
      sudahDitonton:
        body.sudahDitonton !== undefined ? Boolean(body.sudahDitonton) : filmLama.sudahDitonton,
    };

    const daftarBaru = [...daftar];
    daftarBaru[index] = filmUpdate;
    setSemuaFilm(daftarBaru);

    return NextResponse.json({
      sukses: true,
      pesan: 'Data film berhasil diperbarui.',
      data: filmUpdate,
    });
  } catch {
    return NextResponse.json(
      { sukses: false, pesan: 'Format JSON tidak valid.' },
      { status: 400 }
    );
  }
}

// DELETE /api/film/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const daftar = getSemuaFilm();
  const ada = daftar.some((f) => f.id === Number(id));

  if (!ada) {
    return NextResponse.json(
      { sukses: false, pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  setSemuaFilm(daftar.filter((f) => f.id !== Number(id)));

  return NextResponse.json({
    sukses: true,
    pesan: `Film dengan ID ${id} berhasil dihapus.`,
  });
}