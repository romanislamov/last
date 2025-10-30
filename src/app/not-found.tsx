'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Home, ArrowLeft, Gamepad2, Sparkles } from 'lucide-react';

const games = [
  { slug: 'block-bot', title: 'Block Bot', image: '/game3.png' },
  { slug: 'mini-monsters', title: 'Mini Monsters', image: '/game2.png' },
  { slug: 'the-dark-lands', title: 'The Dark Lands', image: '/game1.png' },
  { slug: 'three-to-the-point', title: 'Three to the Point', image: '/game4.png' },
];

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-6xl flex-col items-center justify-center px-4 py-12 text-center">
      <div className="glass w-full rounded-xl p-8 md:p-12 border border-white/10 animate-fade-in-up">
        <div className="mb-8">
          <div className="relative mx-auto w-24 h-24 mb-6">
            <div className="relative flex items-center justify-center w-24 h-24 rounded-full bg-white/5 border border-white/10">
              <Gamepad2 className="h-12 w-12 text-sky-400 animate-bounce-subtle" />
            </div>
          </div>
        </div>
        <h1 className="mb-3 text-6xl md:text-8xl font-bold tracking-tight text-sky-400">404</h1>
        <h2 className="mb-4 text-2xl md:text-3xl font-semibold">Game Not Found</h2>
        <p className="mb-8 text-gray-300 max-w-lg mx-auto text-base md:text-lg leading-relaxed">
          Looks like this level doesn&apos;t exist yet. Maybe it&apos;s still in development? 
          <br />
          <span className="text-gray-400 text-sm">Don&apos;t worry, we&apos;ve got plenty of other adventures waiting for you!</span>
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            href="/"
            className="group inline-flex items-center justify-center rounded-md bg-white/10 px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-all duration-300 hover:scale-105 active:scale-95 focus-ring border border-white/10 shadow-lg hover:shadow-xl"
          >
            <Home className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
            Go Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center rounded-md border border-white/20 px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95 focus-ring"
            type="button"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back
          </button>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="h-5 w-5 text-purple-400" />
            <p className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Explore Our Games</p>
            <Sparkles className="h-5 w-5 text-purple-400" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {games.map((game) => (
              <Link
                key={game.slug}
                href={`/${game.slug}`}
                className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/5 hover:border-white/20 transition-all duration-300 hover:scale-105 focus-ring"
              >
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={game.image}
                    alt={`${game.title} preview`}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                    quality={75}
                  />
                  <div className="absolute inset-0 bg-black/60" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-3">
                  <h3 className="text-sm font-semibold text-white group-hover:text-sky-300 transition-colors">
                    {game.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
