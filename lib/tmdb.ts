const BASE_URL = "https://api.themoviedb.org/3";
const KEY = process.env.TMDB_API_KEY;

export async function fetchPopular(page = 1) {
  const res = await fetch(`${BASE_URL}/movie/popular?api_key=${KEY}&page=${page}`, {
    next: { revalidate: 60 * 60 },
  });
  if (!res.ok) throw new Error("Failed to fetch popular movies");
  const data = await res.json();
  return data.results;
}

export async function fetchMovieById(id: string | number) {
  const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${KEY}`, {
    next: { revalidate: 60 * 60 },
  });
  if (!res.ok) throw new Error("Failed to fetch movie details");
  return res.json();
}
