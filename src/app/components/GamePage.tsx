'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import LoadingSpinner from './LoadingSpinner';

// Types
interface Game {
  slug: string;
  title: string;
  imageSrc: string;
}

interface Screenshot {
  src: string;
  alt: string;
}

const ALL_GAMES: Game[] = [
  { slug: 'the-dark-lands', title: 'The Dark Lands', imageSrc: '/game1.png' },
  { slug: 'mini-monsters', title: 'Mini Monsters: Gravity Consensus', imageSrc: '/game2.png' },
  { slug: 'block-bot', title: 'Block Bot: Puzzle Journey', imageSrc: '/game3.png' },
  { slug: 'three-to-the-point', title: 'Three to the Point', imageSrc: '/game4.png' },
];

const TEXT_OUTLINE_SHADOW =
  'text-shadow-[1px_1px_0_#222,-1px_1px_0_#222,1px_-1px_0_#222,-1px_-1px_0_#222]';

// Components
const OtherGameCard = ({ game }: { game: Game }) => (
  <Link
    href={`/${game.slug}`}
    className="group card-hover block overflow-hidden rounded-lg border border-white/10 bg-white/5 focus-ring hover-lift"
    aria-label={`View details for ${game.title}`}
  >
    <div className="mb-2 w-full relative">
      <Image
        src={game.imageSrc}
        alt={`${game.title} preview`}
        width={300}
        height={169}
        sizes="(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 25vw"
        className="aspect-video h-auto w-full object-cover transition duration-300 group-hover:scale-[1.02]"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-white">
          View Details
        </span>
      </div>
    </div>
    <h3 className="pb-3 text-center text-md font-semibold text-white group-hover:text-sky-300 transition-colors duration-300">{game.title}</h3>
  </Link>
);

const GameFeatures = ({ features }: { features: string[] }) => (
  <div className="mx-auto my-12 max-w-3xl">
    <h2 className={`mb-6 text-center text-2xl font-bold md:text-3xl ${TEXT_OUTLINE_SHADOW}`}>
      Key Features
    </h2>
    <ul className="list-outside list-disc space-y-2 pl-5 text-gray-300">
      {features.map((feature, index) => (
        <li key={index}>{feature}</li>
      ))}
    </ul>
  </div>
);

const GameDescription = ({ description }: { description: string[] }) => (
  <div className="mx-auto my-8 max-w-3xl space-y-4 text-sm leading-relaxed text-gray-200 md:text-base">
    {description.map((paragraph, index) => (
      <p key={index}>{paragraph}</p>
    ))}
  </div>
);

const MainGameImage = ({ imageSrc, alt }: { imageSrc: string; alt: string }) => (
  <div className="mx-auto mb-8 max-w-4xl group">
    <div className="relative overflow-hidden rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.4),0_16px_60px_rgb(56,189,248,0.15)]">
      <Image
        src={imageSrc}
        alt={alt}
        width={1280}
        height={720}
        sizes="(max-width: 768px) 90vw, (max-width: 1200px) 70vw, 800px"
        className="mx-auto h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
        priority
        quality={90}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  </div>
);

const GameScreenshots = ({
  screenshots,
  onImageClick,
}: {
  screenshots: Screenshot[];
  onImageClick?: (src: string) => void;
}) => (
  <div className="mx-auto my-8 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
    {screenshots.map((screenshot, index) => (
      <button
        key={screenshot.src}
        onClick={() => onImageClick && onImageClick(screenshot.src)}
        className="group relative aspect-video w-full overflow-hidden rounded-lg border border-white/10 transition-all duration-300 hover:scale-[1.02] hover:border-white/20 focus-ring"
        aria-label={`View ${screenshot.alt} in fullscreen`}
        type="button"
      >
        <Image
          src={screenshot.src}
          alt={screenshot.alt}
          width={800}
          height={450}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
          className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading={index < 2 ? 'eager' : 'lazy'}
          quality={85}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-sm font-medium">Click to view fullscreen</span>
        </div>
      </button>
    ))}
  </div>
);

const FullscreenModal = ({
  imageSrc,
  onClose,
}: {
  imageSrc: string | null;
  onClose: () => void;
}) => {
  // Hooks must be called unconditionally
  useEffect(() => {
    if (!imageSrc) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden'; // Prevent background scroll

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!imageSrc) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Fullscreen image view"
    >
      <button
        className="absolute right-6 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-all duration-200 hover:scale-110 focus-ring"
        onClick={onClose}
        aria-label="Close fullscreen view"
        type="button"
      >
        <svg
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
      <div className="relative max-h-[90vh] max-w-[90vw] animate-fade-in-up">
        <Image
          src={imageSrc}
          alt="Fullscreen screenshot"
          width={1920}
          height={1080}
          className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg shadow-2xl"
          onClick={(e) => e.stopPropagation()}
          quality={95}
          priority
        />
      </div>
    </div>
  );
};

const OtherGamesSection = ({ otherGames }: { otherGames: Game[] }) => (
  <section className="my-16 pt-12">
    <h2
      className={`mb-8 text-center text-2xl font-bold text-white md:text-3xl ${TEXT_OUTLINE_SHADOW}`}
    >
      Explore Other Games
    </h2>
    <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3">
      {otherGames.map((game) => (
        <OtherGameCard key={game.slug} game={game} />
      ))}
    </div>
  </section>
);

// Main Component
export default function GamePage({
  currentGameSlug,
  gameTitle,
  gameDescription,
  features,
  screenshots,
  mainImageSrc,
  mainImageAlt,
}: {
  currentGameSlug: string;
  gameTitle: string;
  gameDescription: string[];
  features: string[];
  screenshots: Screenshot[];
  mainImageSrc: string;
  mainImageAlt: string;
}) {
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const otherGames = ALL_GAMES.filter((game) => game.slug !== currentGameSlug);

  useEffect(() => {
    // Simulate loading time for better UX
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const openFullscreen = (src: string) => setFullscreenImage(src);
  const closeFullscreen = () => setFullscreenImage(null);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 text-white sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-8">
          <LoadingSpinner size="lg" />
          <p className="text-gray-300">Loading game details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 text-white sm:px-6 lg:px-8">
      <header className="mb-8 text-center">
        <h1 className={`mb-2 text-4xl font-bold md:text-5xl ${TEXT_OUTLINE_SHADOW}`}>
          {gameTitle}
        </h1>
        <p className="text-lg text-gray-300 md:text-xl">Casual turn-based strategy puzzle game</p>
      </header>

      <MainGameImage imageSrc={mainImageSrc} alt={mainImageAlt} />

      <GameDescription description={gameDescription} />

      <GameScreenshots screenshots={screenshots} onImageClick={openFullscreen} />

      <FullscreenModal imageSrc={fullscreenImage} onClose={closeFullscreen} />

      <GameFeatures features={features} />

      <OtherGamesSection otherGames={otherGames} />
    </div>
  );
}
