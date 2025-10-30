import React from 'react';
import type { Metadata } from 'next';
import './globals.css';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';

export const metadata: Metadata = {
  title: 'CyberMoon Games - Indie Game Studio | Puzzle & Adventure Games',
  description:
    'CyberMoon Games crafts distinctive, player-first gaming experiences. Discover our collection of indie puzzle games, adventure titles, and unique interactive experiences. Built by gamers, for gamers.',
  keywords: [
    'indie games',
    'game development',
    'gaming studio',
    'CyberMoon',
    'puzzle games',
    'adventure games',
    'strategy games',
    'mobile games',
    'PC games',
    'game developers',
    'interactive entertainment',
    'gaming community',
  ],
  authors: [{ name: 'CyberMoon Games', url: 'https://cybermoon.site' }],
  creator: 'CyberMoon Games',
  publisher: 'CyberMoon Games',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://cybermoon.site',
  },
  openGraph: {
    title: 'CyberMoon Games - Indie Game Studio | Puzzle & Adventure Games',
    description:
      'CyberMoon Games crafts distinctive, player-first gaming experiences. Discover our collection of indie puzzle games, adventure titles, and unique interactive experiences.',
    url: 'https://cybermoon.site',
    siteName: 'CyberMoon Games',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/game3.png',
        width: 1200,
        height: 630,
        alt: 'CyberMoon Games - Indie Game Studio Collection',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CyberMoon Games - Indie Game Studio',
    description: 'Discover unique indie games crafted with heart and edge. Puzzle adventures, strategy games, and interactive experiences.',
    images: ['/game3.png'],
    creator: '@CyberMoonGames',
    site: '@CyberMoonGames',
  },
  metadataBase: new URL('https://cybermoon.site'),
  verification: {
    google: 'your-google-verification-code',
  },
  category: 'gaming',
  applicationName: 'CyberMoon Games',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'CyberMoon Games',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "CyberMoon Games",
    "description": "Indie game studio crafting distinctive, player-first gaming experiences",
    "url": "https://cybermoon.site",
    "logo": "https://cybermoon.site/game3.png",
    "sameAs": [
      "https://twitter.com/CyberMoonGames",
      "https://instagram.com/cybermoongames",
      "https://youtube.com/@CyberMoonGames"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "email": "cybermoon@cyber.moon",
      "contactType": "customer service"
    },
    "foundingDate": "2024",
    "founders": [
      {
        "@type": "Person",
        "name": "CyberMoon Team"
      }
    ],
    "knowsAbout": [
      "Game Development",
      "Indie Games",
      "Puzzle Games",
      "Adventure Games",
      "Strategy Games"
    ]
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes" />
        <meta name="theme-color" content="#0c0c10" />
        <meta name="color-scheme" content="dark" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="antialiased flex flex-col min-h-screen">
        <div className="accent-grid" aria-hidden="true" />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 bg-sky-600 text-white px-4 py-2 rounded-md font-semibold"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-grow" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
