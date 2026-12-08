const initialFilms = [
  { id: 1, judul: 'Spirited Away', genre: 'Animasi', tahun: 2001, sudahDitonton: true },
  { id: 2, judul: 'Interstellar', genre: 'Sci-Fi', tahun: 2014, sudahDitonton: true },
  { id: 3, judul: 'Parasite', genre: 'Drama', tahun: 2019, sudahDitonton: false },
];

if (!globalThis.filmStore) {
  globalThis.filmStore = [...initialFilms];
}

export function getSemuaFilm() {
  return globalThis.filmStore;
}

export function setSemuaFilm(daftarBaru) {
  globalThis.filmStore = daftarBaru;
}