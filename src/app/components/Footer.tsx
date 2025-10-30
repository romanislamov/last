'use client';

import Link from 'next/link';
import { Twitter, Instagram, Youtube, Mail, Gamepad2 } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-md bg-white/10">
                <Gamepad2 className="h-5 w-5 text-sky-300" />
              </span>
              <span className="text-lg font-semibold tracking-wide text-white">
                CyberMoon
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Indie studio crafting distinctive, player-first gaming experiences with heart and edge.
            </p>
          </div>

          {/* Games */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Games</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link 
                  className="text-gray-400 hover:text-white transition-colors duration-200 inline-flex items-center group" 
                  href="/the-dark-lands"
                >
                  <span className="group-hover:translate-x-1 transition-transform">The Dark Lands</span>
                </Link>
              </li>
              <li>
                <Link 
                  className="text-gray-400 hover:text-white transition-colors duration-200 inline-flex items-center group" 
                  href="/mini-monsters"
                >
                  <span className="group-hover:translate-x-1 transition-transform">Mini Monsters</span>
                </Link>
              </li>
              <li>
                <Link 
                  className="text-gray-400 hover:text-white transition-colors duration-200 inline-flex items-center group" 
                  href="/block-bot"
                >
                  <span className="group-hover:translate-x-1 transition-transform">Block Bot</span>
                </Link>
              </li>
              <li>
                <Link 
                  className="text-gray-400 hover:text-white transition-colors duration-200 inline-flex items-center group" 
                  href="/three-to-the-point"
                >
                  <span className="group-hover:translate-x-1 transition-transform">Three to the Point</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link 
                  className="text-gray-400 hover:text-white transition-colors duration-200 inline-flex items-center group" 
                  href="/#games"
                >
                  <span className="group-hover:translate-x-1 transition-transform">Featured Games</span>
                </Link>
              </li>
              <li>
                <Link 
                  className="text-gray-400 hover:text-white transition-colors duration-200 inline-flex items-center group" 
                  href="/#about"
                >
                  <span className="group-hover:translate-x-1 transition-transform">About Us</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Connect</h3>
            <p className="text-sm text-gray-400 mb-4">
              Follow us for updates and behind-the-scenes content.
            </p>
            <div className="flex gap-3">
              <a
                aria-label="Visit our Twitter profile"
                className="glass inline-flex h-10 w-10 items-center justify-center rounded-md text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300 hover:scale-110 focus-ring"
                href="https://twitter.com/CyberMoonGames"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                aria-label="Visit our Instagram profile"
                className="glass inline-flex h-10 w-10 items-center justify-center rounded-md text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300 hover:scale-110 focus-ring"
                href="https://instagram.com/cybermoongames"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                aria-label="Visit our YouTube channel"
                className="glass inline-flex h-10 w-10 items-center justify-center rounded-md text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300 hover:scale-110 focus-ring"
                href="https://youtube.com/@CyberMoonGames"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                aria-label="Send us an email"
                className="glass inline-flex h-10 w-10 items-center justify-center rounded-md text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300 hover:scale-110 focus-ring"
                href="mailto:cybermoon@cyber.moon"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © {currentYear} CyberMoon Games. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">
            Built with passion for gamers, by gamers.
          </p>
        </div>
      </div>
    </footer>
  );
}
