"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ReviewPost } from "@/lib/types";
import { RatingStars } from "./RatingStars";
import { Flame, Play } from "lucide-react";

interface HeroSpotlightProps {
  slides: ReviewPost[];
}

const AUTO_SLIDE_MS = 6000;

export function HeroSpotlight({ slides }: HeroSpotlightProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!slides || slides.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [slides, isPaused, activeIndex]);

  if (!slides || slides.length === 0) {
    return null;
  }

  const heroReview = slides[activeIndex] || slides[0];

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900"
    >
      {/* Fixed-height container so switching slides never shifts layout */}
      <div className="relative w-full h-[500px] sm:h-[540px] lg:h-[600px] xl:h-[620px] flex items-end overflow-hidden">
        {/* Stacked backdrop layers for true silky crossfade between slides */}
        {slides.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.slug}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100 z-[1]" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.backdrop || slide.image}
                alt={slide.title}
                fill
                priority={idx === 0}
                className={`object-cover object-center brightness-75 ${
                  isActive ? "animate-hero-zoom" : ""
                }`}
                sizes="(max-width: 1680px) 100vw, 1680px"
              />
            </div>
          );
        })}
        {/* Cinematic Gradient Overlays */}
        <div className="absolute inset-0 z-[2] bg-gradient-to-t from-[#090a0f] via-[#090a0f]/60 to-transparent" />
        <div className="absolute inset-0 z-[2] bg-gradient-to-r from-[#090a0f] via-[#090a0f]/45 to-transparent" />

        {/* Hero Content + Thumbnail Strip */}
        <div className="relative z-10 w-full p-6 sm:p-10 lg:p-14 xl:p-16 flex flex-col xl:flex-row xl:items-end justify-between gap-6 sm:gap-8">
          {/* Left: Active Film Details */}
          <div className="max-w-3xl space-y-3 sm:space-y-4">


            {/* Title (Clamped to 2 lines so container height stays fixed) */}
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight line-clamp-2">
              <Link
                href={`/reviews/${heroReview.slug}`}
                className="hover:text-red-400 transition-colors"
              >
                {heroReview.title}
              </Link>
            </h1>

            {/* Star Rating & Quick Specs */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-zinc-300">
              <div className="p-2 rounded-xl bg-zinc-950/90 border border-zinc-700">
                <RatingStars rating={heroReview.rating} maxRating={10} size="md" />
              </div>
              <span>
                Dir: <strong className="text-white">{heroReview.director}</strong>
              </span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline">
                Runtime: <strong className="text-white">{heroReview.runtime}</strong>
              </span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline">
                Platform: <strong className="text-zinc-200">{heroReview.platform}</strong>
              </span>
            </div>

            {/* Excerpt */}
            <p className="text-xs sm:text-base text-zinc-300 line-clamp-2 leading-relaxed max-w-2xl">
              {heroReview.description}
            </p>

            {/* Action Buttons */}
            <div className="pt-1 sm:pt-2 flex flex-nowrap items-center gap-2 sm:gap-3">
              <Link
                href={`/reviews/${heroReview.slug}`}
                className="px-3.5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-[11px] sm:text-sm flex items-center gap-1.5 sm:gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white shrink-0" />
                <span>Read Full Review</span>
              </Link>
              <Link
                href={`/category/${heroReview.category.toLowerCase().replace(/\s+/g, "-")}`}
                className="px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 font-semibold text-[11px] sm:text-sm border border-zinc-700 transition-colors whitespace-nowrap"
              >
                More in {heroReview.category}
              </Link>
            </div>
          </div>

          {/* Right: Interactive Spotlight Thumbnail Strip */}
          {slides.length > 1 && (
            <div className="flex flex-col gap-2 shrink-0">
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                Featured Spotlight ({activeIndex + 1}/{slides.length})
              </span>
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none">
                {slides.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  const shortTitle = slide.title.split(":")[0].replace(/ Review$/i, "");
                  return (
                    <button
                      key={slide.slug}
                      type="button"
                      suppressHydrationWarning
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View ${shortTitle} spotlight`}
                      aria-pressed={isActive}
                      className={`relative w-20 sm:w-28 aspect-[16/10] rounded-lg overflow-hidden border-2 transition-colors cursor-pointer shrink-0 bg-zinc-950 ${isActive
                        ? "border-amber-400"
                        : "border-zinc-700 hover:border-zinc-500 opacity-75 hover:opacity-100"
                        }`}
                    >
                      <Image
                        src={slide.backdrop || slide.image}
                        alt={shortTitle}
                        fill
                        className="object-cover"
                        sizes="112px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <span className="absolute bottom-1 left-1.5 right-1.5 text-[10px] font-bold text-white truncate text-left">
                        {shortTitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
