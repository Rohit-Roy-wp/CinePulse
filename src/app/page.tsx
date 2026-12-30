import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getAllReviews, getFeaturedReviews } from "@/lib/reviews";
import { HeroSpotlight } from "@/components/reviews/HeroSpotlight";
import { ReviewFilterGrid } from "@/components/reviews/ReviewFilterGrid";
import { NewsletterBox } from "@/components/reviews/NewsletterBox";
import { RatingStars } from "@/components/reviews/RatingStars";
import { AdSlot } from "@/components/ads/AdSlot";
import { Star, Film, TrendingUp, ArrowRight } from "lucide-react";

export const revalidate = 3600; // SSG with ISR (1 hour)

export default function HomePage() {
  const allReviews = getAllReviews();
  const { hero, trending } = getFeaturedReviews();

  const featuredSlides = allReviews.filter((r) => r.featured).slice(0, 5);
  const heroSlides = featuredSlides.length > 0 ? featuredSlides : hero ? [hero] : allReviews.slice(0, 1);

  return (
    <div className="space-y-8 sm:space-y-10">
      
      {/* Hero Section: Multi-Slide Featured Blockbuster Spotlight */}
      <HeroSpotlight slides={heroSlides} />

      {/* Trending Picks Strip */}
      {trending.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-red-500" />
              High Voltage Trending Reviews
            </h2>
            <span className="text-xs text-zinc-400 hidden sm:inline">
              Critic Approved & Highly Rated
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {trending.slice(0, 4).map((item) => (
              <Link
                key={item.slug}
                href={`/reviews/${item.slug}`}
                className="p-4 rounded-xl border border-zinc-800 bg-zinc-900 hover:border-zinc-700 transition-colors flex items-center gap-4 group"
              >
                <div className="relative w-20 h-24 rounded-lg overflow-hidden shrink-0 bg-zinc-950 border border-zinc-800">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-1 text-xs font-bold text-amber-400">
                      <Star className="w-3 h-3 fill-amber-400" />
                      <span>{item.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-sm font-bold text-white group-hover:text-red-400 transition-colors truncate">
                    {item.title.split(":")[0]}
                  </h3>
                  <p className="text-xs text-zinc-400 line-clamp-1">
                    {item.verdict} • {item.runtime}
                  </p>
                  <span className="text-[11px] text-red-500 font-semibold inline-flex items-center gap-1">
                    Read critique <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* In-Feed Banner Ad */}
      <AdSlot type="banner" />

      {/* Main Filterable Reviews Grid */}
      <section className="space-y-6">
        <div className="border-b border-zinc-800 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-500 uppercase tracking-wider mb-1">
              <Film className="w-3.5 h-3.5" />
              Latest Critiques
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Explore All Reviews
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400">
            Unfiltered verdicts across Bollywood, Hollywood & OTT
          </p>
        </div>

        {/* Interactive Filterable Review Grid */}
        <ReviewFilterGrid reviews={allReviews} />
      </section>

      {/* High-Converting Newsletter Subscription Section */}
      <NewsletterBox />

    </div>
  );
}
