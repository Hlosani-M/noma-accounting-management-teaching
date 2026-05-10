'use client';

import { useState } from 'react';
import Image from 'next/image';

const navLinks = [
  { label: 'Introduction', href: '#introduction' },
  { label: 'Concepts', href: '#concepts' },
  { label: 'Cash Book', href: '#cashbook' },
  { label: 'Profit & Loss', href: '#profit-loss' },
  { label: 'Stock Control', href: '#stock' },
  { label: 'Quiz', href: '#quiz' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center flex-shrink-0">
            <Image
              src="/logo.svg"
              alt="Tsholotsho Bookkeeping"
              width={160}
              height={36}
              priority
            />
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-green-700 hover:bg-green-50 px-3 py-2 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#quiz"
              className="ml-3 bg-green-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-green-700 transition-colors shadow-sm"
            >
              Take Quiz
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-lg">
          <div className="px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-slate-700 hover:text-green-700 hover:bg-green-50 px-3 py-2.5 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#quiz"
              onClick={() => setMenuOpen(false)}
              className="mt-2 bg-green-600 text-white text-sm font-semibold px-4 py-2.5 rounded-lg text-center hover:bg-green-700 transition-colors"
            >
              Take Quiz
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
