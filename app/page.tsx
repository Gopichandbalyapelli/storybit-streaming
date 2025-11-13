import Header from '@/components/Header';
import HeroBanner from '@/components/HeroBanner';
import MovieRow from '@/components/MovieRow';
import { fetchPopular } from '@/lib/tmdb';

export default async function Home() {
  const popular = await fetchPopular(1);
  const hero = popular[0];

  return (
    <main className="min-h-screen bg-black text-white">
      <Header />
      {hero && <HeroBanner movie={hero} />}
      <div className="px-6 pt-10 space-y-8">
        <MovieRow movies={popular} categoryTitle="Popular Movies" />
        <MovieRow movies={popular.slice(5)} categoryTitle="Trending Now" />
        <MovieRow movies={popular.slice(10)} categoryTitle="Recommended" />
      </div>
    </main>
  );
}
