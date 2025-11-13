'use client';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur p-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-white">StoryBit</Link>
        <nav className="space-x-4 text-gray-300">
          <Link href="/">Home</Link>
          <Link href="/browse">Browse</Link>
        </nav>
      </div>
    </header>
  );
}
