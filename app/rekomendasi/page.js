import Link from 'next/link';

export default async function HalamanRekomendasi() {
  const res = await fetch('https://ghibliapi.vercel.app/films', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Gagal mengambil data rekomendasi film dari API publik.');
  }

  const daftarFilm = await res.json();
  const enamFilm = daftarFilm.slice(0, 6);

  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">
            Rekomendasi Film (API Publik Gratis)
          </h1>
          <p className="text-sm text-stone-600">
            Data diambil di Server Component dari ghibliapi.vercel.app/films.
          </p>
        </div>
        <Link href="/" className="text-sm font-semibold underline text-stone-800">
          Kembali ke Watchlist
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {enamFilm.map((film) => (
          <article
            key={film.id}
            className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-stone-500">
              <span>Rilis: {film.release_date}</span>
              <span>Skor: {film.rt_score}</span>
            </div>
            <h2 className="mt-1 text-base font-bold text-stone-900">{film.title}</h2>
            <p className="mt-1 text-xs text-stone-600">
              Sutradara: {film.director} | Durasi: {film.running_time} menit
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}