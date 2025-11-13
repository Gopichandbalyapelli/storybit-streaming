import Header from "@/components/Header";
import { fetchPopular } from "@/lib/tmdb";
import MovieRow from "@/components/MovieRow";

export default async function Browse() {
  const popular = await fetchPopular(1);
  const more = await fetchPopular(2);

  

  return (
    <main className="min-h-screen bg-black text-white">
      <Header />
      <div className="pt-20 px-6 space-y-8">
        <h1 className="text-3xl font-bold mb-4">Browse Movies 🎬</h1>
        <MovieRow movies={popular} categoryTitle="Popular Movies" />
        <MovieRow movies={more} categoryTitle="More to Explore" />
      </div>
    </main>
  );
}
