import Image from 'next/image';
import Link from 'next/link';
import { Movie } from '@/types/movie';

export default function HeroBanner({ movie }: { movie: Movie }) {
  const img = `${process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE}${movie.backdrop_path || movie.poster_path}`;
  return (
    <div className="relative h-[60vh] w-full">
      <Image src={img} alt={movie.title} fill priority className="object-cover" />
      <div className="absolute bottom-10 left-10 max-w-xl">
        <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
        <p className="line-clamp-3 text-gray-200">{movie.overview}</p>
        <Link href={`/movie/${movie.id}`} className="inline-block mt-4 bg-white/20 px-4 py-2 rounded-md">
          View Details
        </Link>
      </div>
    </div>
  );
}
