import { fetchMovieById } from '@/lib/tmdb';
import Image from 'next/image';

export default async function MoviePage({ params }: { params: { id: string } }) {
  // Fetch single movie details using id from URL
  const movie = await fetchMovieById(params.id);

  // Image path combine
  const img = `${process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE}${movie.poster_path}`;

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
        {/* Movie poster */}
        <div className="relative h-[400px] md:h-[600px]">
          <Image
            src={img}
            alt={movie.title}
            fill
            className="object-cover rounded-lg"
          />
        </div>

        {/* Movie info */}
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>
          <p className="text-gray-300 mb-4">{movie.overview}</p>
          <p className="text-gray-400">Runtime: {movie.runtime} mins</p>
          <p className="text-gray-400 mt-2">
            Genres: {movie.genres?.map((g: any) => g.name).join(', ')}
          </p>
        </div>
      </div>
    </main>
  );
}
