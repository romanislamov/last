'use client';

import Link from 'next/link';
import { Gamepad2, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/the-dark-lands', label: 'The Dark Lands' },
  { href: '/mini-monsters', label: 'Mini Monsters' },
  { href: '/block-bot', label: 'Block Bot' },
  { href: '/three-to-the-point', label: 'Three to the Point' },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial state

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  // Close mobile menu when route changes
  useEffect(() => {
    closeMobileMenu();
  }, [pathname]);

  return (
    <nav
      className={`sticky top-0 z-30 border-b transition-all duration-300 ${
        isScrolled
          ? 'border-white/20 backdrop-blur-md supports-[backdrop-filter]:bg-black/50 shadow-lg'
          : 'border-white/10 backdrop-blur supports-[backdrop-filter]:bg-black/30'
      }`}
      role="navigation"
      aria-label="Primary"
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link 
          href="/" 
          className="group inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-black rounded-md transition-transform hover:scale-105 active:scale-95"
          onClick={closeMobileMenu}
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-md bg-white/10 group-hover:bg-white/20 transition-colors">
            <Gamepad2 className="h-4 w-4 text-sky-300" />
          </span>
          <span className="text-lg font-semibold tracking-wide text-white">
            CyberMoon
          </span>
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 text-sm text-gray-300 md:flex">
          {navLinks.map((l) => {
            const isActive = pathname === l.href;
            return (
              <Link 
                key={l.href}
                href={l.href} 
                className={`relative px-2 py-1 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-black rounded-md ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'hover:text-white'
                }`}
              >
                {l.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-400 rounded-full" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-gray-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-black rounded-md transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-menu"
        className={`md:hidden border-t border-white/10 bg-black/50 backdrop-blur transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 py-4 space-y-2">
          {navLinks.map((l) => {
            const isActive = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`block px-3 py-2 text-sm rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-sky-400 ${
                  isActive
                    ? 'text-white bg-white/10 font-semibold border-l-2 border-sky-400'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
                onClick={closeMobileMenu}
              >
                {l.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
