"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Film, Search, Menu, X, Clapperboard, Flame, Tv, Mic } from "lucide-react";

interface NavbarProps {
  onSearchOpen?: () => void;
}

export function Navbar({ onSearchOpen }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass-nav">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="flex items-center justify-between h-20">

          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-red-600 flex items-center justify-center text-white">
              <Film className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tight text-white flex items-center gap-1 font-sans">
                CINE<span className="text-red-500">VERSE</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-semibold -mt-1">
                Honest Film Reviews
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <Link
              href="/"
              className="px-3 xl:px-3.5 py-2 text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors whitespace-nowrap"
            >
              Home
            </Link>
            <Link
              href="/category/bollywood"
              className="px-3 xl:px-3.5 py-2 text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap"
            >
              <Clapperboard className="w-4 h-4 text-red-500 shrink-0" />
              Bollywood
            </Link>
            <Link
              href="/category/hollywood"
              className="px-3 xl:px-3.5 py-2 text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors whitespace-nowrap"
            >
              Hollywood
            </Link>
            <Link
              href="/category/web-series"
              className="px-3 xl:px-3.5 py-2 text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap"
            >
              <Flame className="w-4 h-4 text-amber-500 shrink-0" />
              Web Series
            </Link>
            <Link
              href="/category/south-cinema"
              className="px-3 xl:px-3.5 py-2 text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors whitespace-nowrap"
            >
              South Cinema
            </Link>
            <Link
              href="/category/anime"
              className="px-3 xl:px-3.5 py-2 text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap"
            >
              <Tv className="w-4 h-4 text-zinc-400 shrink-0" />
              Anime
            </Link>
            <Link
              href="/interviews"
              className="px-3 xl:px-3.5 py-2 text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap"
            >
              <Mic className="w-4 h-4 text-red-400 shrink-0" />
              Interviews
            </Link>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {onSearchOpen && (
              <button
                type="button"
                onClick={onSearchOpen}
                suppressHydrationWarning
                className="flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                title="Search reviews"
              >
                <Search className="w-4 h-4 text-zinc-400" />
                <span className="hidden xl:inline">Search movies...</span>
              </button>
            )}

            <Link
              href="/about"
              className="hidden xl:inline-flex items-center px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Our Verdicts
            </Link>

            {/* Mobile/Tablet Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              suppressHydrationWarning
              className="lg:hidden p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile/Tablet Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-white/10 space-y-1 animate-fadeIn">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-base font-medium text-zinc-300 hover:text-white hover:bg-white/5"
            >
              Home
            </Link>
            <Link
              href="/category/bollywood"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-base font-medium text-zinc-300 hover:text-white hover:bg-white/5"
            >
              Bollywood
            </Link>
            <Link
              href="/category/hollywood"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-base font-medium text-zinc-300 hover:text-white hover:bg-white/5"
            >
              Hollywood
            </Link>
            <Link
              href="/category/web-series"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-base font-medium text-zinc-300 hover:text-white hover:bg-white/5"
            >
              Web Series
            </Link>
            <Link
              href="/category/south-cinema"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-base font-medium text-zinc-300 hover:text-white hover:bg-white/5"
            >
              South Cinema
            </Link>
            <Link
              href="/category/anime"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-base font-medium text-zinc-300 hover:text-white hover:bg-white/5"
            >
              Anime
            </Link>
            <Link
              href="/interviews"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-base font-medium text-zinc-300 hover:text-white hover:bg-white/5"
            >
              Exclusive Interviews
            </Link>
            <div className="pt-2 border-t border-white/10 flex flex-col gap-2 px-4">
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm text-zinc-400 hover:text-white"
              >
                About The Cineverse
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm text-zinc-400 hover:text-white"
              >
                Contact & Feedback
              </Link>
            </div>
          </div>
        )}

      </div>
    </header>
  );
}
