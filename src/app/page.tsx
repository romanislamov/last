import Image from 'next/image';
import Link from 'next/link';
import AboutUs from './components/AboutUs';
import ScrollReveal from './components/ScrollReveal';
import game1 from '../../public/game1.png';
import game2 from '../../public/game2.png';
import game3 from '../../public/game3.png';
import game4 from '../../public/game4.png';

const games = [
  { slug: 'the-dark-lands', title: 'The Dark Lands', image: game1 },
  { slug: 'mini-monsters', title: 'Mini Monsters', image: game2 },
  { slug: 'block-bot', title: 'Block Bot', image: game3 },
  { slug: 'three-to-the-point', title: 'Three to the Point', image: game4 },
];

export default function Home() {
  return (
    <main className="scroll-smooth">
      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 lg:px-8 lg:pb-16 lg:pt-24">
        <div className="relative z-10">
          <h1 className="text-balance text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl animate-fade-in-up">
            Games with <span className="text-sky-400">heart</span> and{' '}
            <span className="text-purple-400">edge</span>
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base text-gray-300 md:text-lg lg:text-xl leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            CyberMoon crafts distinctive, player-first experiences. Discover our worlds and follow
            development as we build in the open.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Link
              href="#games"
              className="glass ring-offset-0 inline-flex items-center justify-center rounded-md border border-white/10 px-8 py-3.5 text-sm font-semibold hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95 hover-lift focus-ring shadow-lg hover:shadow-xl"
            >
              Explore Games
              <span className="ml-2 opacity-70">↓</span>
            </Link>
            <Link
              href="#about"
              className="inline-flex items-center justify-center rounded-md bg-white/10 px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-all duration-300 hover:scale-105 active:scale-95 hover-lift focus-ring border border-white/10 shadow-lg hover:shadow-xl"
            >
              About Studio
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Games Grid */}
      <section id="games" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 scroll-mt-20" aria-labelledby="games-heading">
        <ScrollReveal direction="up" delay={100}>
          <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div>
              <h2 id="games-heading" className="text-3xl font-bold md:text-4xl lg:text-5xl mb-2">Featured Games</h2>
              <p className="text-sm text-gray-400">Discover our collection of unique gaming experiences</p>
            </div>
            <span className="text-xs uppercase tracking-wider text-gray-400 px-3 py-1.5 rounded-full bg-white/5 border border-white/10" aria-label="4 games available">
              4 titles
            </span>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
          {games.map((g, index) => (
            <ScrollReveal key={g.slug} direction="up" delay={150 + index * 50}>
              <Link
                href={`/${g.slug}`}
                className="group card-hover relative overflow-hidden rounded-xl border border-white/10 bg-white/5 focus-ring hover-lift flex flex-col"
                aria-label={`View details for ${g.title}`}
              >
                <div className="relative aspect-video w-full overflow-hidden bg-black/10">
                  <Image
                    src={g.image}
                    alt={`${g.title} cover`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    placeholder="blur"
                    loading={index < 2 ? 'eager' : 'lazy'}
                    quality={90}
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-sky-300 transition-colors">{g.title}</h3>
                  <p className="mt-1 text-xs sm:text-sm text-gray-400">Learn more →</p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="mt-20 scroll-mt-20">
        <AboutUs />
      </section>
    </main>
  );
}
