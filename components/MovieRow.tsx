'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Movie } from '@/types/movie';

export default function MovieRow({ movies, categoryTitle }: { movies: Movie[]; categoryTitle: string }) {
  return (
    <div className="my-8">
      <h2 className="text-xl font-semibold mb-2">{categoryTitle}</h2>
      <div className="flex gap-3 overflow-x-auto scrollbar-hide">
        {movies.map((m) => {
          const img = `${process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE}${m.poster_path}`;
          return (
            <Link key={m.id} href={`/movie/${m.id}`} className="min-w-[150px]">
              <div className="relative h-[225px] w-[150px] rounded-lg overflow-hidden">
                <Image src={img} alt={m.title} fill className="object-cover" />
              </div>
              <p className="mt-2 text-sm text-gray-300">{m.title}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
