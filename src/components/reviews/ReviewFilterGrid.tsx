"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ReviewPost } from "@/lib/types";
import { ReviewCard } from "./ReviewCard";
import { Pagination } from "./Pagination";
import { Search, SlidersHorizontal, Film, Bookmark, Shuffle, Tag } from "lucide-react";
import { parseReleaseDate } from "@/lib/utils";
import { useWatchlist } from "@/lib/useWatchlist";

export type SortOption = "latest" | "release-newest" | "release-oldest" | "rating";

const ITEMS_PER_PAGE = 12; // 3 rows x 4 columns on desktop (12 divides cleanly by 4, 3, 2, 1)

interface ReviewFilterGridProps {
  reviews: ReviewPost[];
  hideCategoryPills?: boolean;
}

export function ReviewFilterGrid({ reviews, hideCategoryPills = false }: ReviewFilterGridProps) {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedGenre, setSelectedGenre] = useState<string>("All");
  const [sortBy, setSortBy] = useState<SortOption>("latest");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const gridTopRef = useRef<HTMLDivElement>(null);
  const { watchlist, count: watchlistCount } = useWatchlist();

  const categories = ["All", "Bollywood", "Hollywood", "Web Series", "South Cinema", "Anime"];

  const availableGenres = useMemo(() => {
    const genreSet = new Set<string>();
    reviews.forEach((r) => {
      r.genre?.forEach((g) => {
        if (g && g.trim()) genreSet.add(g.trim());
      });
    });
    return Array.from(genreSet).sort((a, b) => a.localeCompare(b));
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    return reviews
      .filter((review) => {
        const matchesCategory =
          selectedCategory === "Watchlist"
            ? watchlist.includes(review.slug)
            : selectedCategory === "All" ||
              review.category.toLowerCase() === selectedCategory.toLowerCase();

        const matchesGenre =
          selectedGenre === "All" ||
          review.genre?.some((g) => g.toLowerCase() === selectedGenre.toLowerCase());

        const q = searchQuery.toLowerCase().trim();
        const matchesSearch =
          !q ||
          review.title.toLowerCase().includes(q) ||
          review.director.toLowerCase().includes(q) ||
          review.cast.some((c) => c.toLowerCase().includes(q));

        return matchesCategory && matchesGenre && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "rating") {
          return b.rating - a.rating;
        }
        if (sortBy === "release-newest") {
          return parseReleaseDate(b.releaseDate) - parseReleaseDate(a.releaseDate);
        }
        if (sortBy === "release-oldest") {
          return parseReleaseDate(a.releaseDate) - parseReleaseDate(b.releaseDate);
        }
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      });
  }, [reviews, selectedCategory, selectedGenre, sortBy, searchQuery, watchlist]);

  // Reset to page 1 whenever filters, search, or sort changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedGenre, sortBy, searchQuery]);

  const handleSurpriseMe = () => {
    const pool = reviews.filter((r) => r.rating >= 7.5);
    const candidates = pool.length > 0 ? pool : reviews;
    if (candidates.length === 0) return;
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    router.push(`/reviews/${pick.slug}`);
  };

  const totalPages = Math.ceil(filteredReviews.length / ITEMS_PER_PAGE);
  const paginatedReviews = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredReviews.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredReviews, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    gridTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={gridTopRef} className="space-y-6 my-4 scroll-mt-24">
      {/* Filter and Control Bar */}
      <div className={`flex flex-col xl:flex-row xl:items-center ${hideCategoryPills ? "justify-between" : "justify-between"} gap-4 p-4 rounded-xl border border-zinc-800 bg-zinc-900`}>

        {/* Category & Watchlist Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 xl:pb-0 scrollbar-none">
          {!hideCategoryPills && categories.map((category) => (
            <button
              key={category}
              type="button"
              suppressHydrationWarning
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${selectedCategory === category
                ? "bg-red-600 text-white"
                : "bg-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-700"
                }`}
            >
              {category === "All" ? "All Reviews" : category}
            </button>
          ))}

          {hideCategoryPills && (
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => setSelectedCategory("All")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${selectedCategory === "All"
                ? "bg-red-600 text-white"
                : "bg-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-700"
                }`}
            >
              All in Category
            </button>
          )}

          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setSelectedCategory(selectedCategory === "Watchlist" ? "All" : "Watchlist")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border ${selectedCategory === "Watchlist"
              ? "bg-amber-950/90 border-amber-500/50 text-amber-300"
              : "bg-zinc-800 border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-700"
              }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${selectedCategory === "Watchlist" ? "fill-amber-400 text-amber-400" : "text-amber-400"}`} />
            <span>Watchlist ({watchlistCount})</span>
          </button>
        </div>

        {/* Search, Genre, Sort & Surprise Me Controls */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5">
          {/* Quick Search */}
          <div className="relative col-span-2 sm:flex-1 sm:min-w-[160px] sm:w-48">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter titles..."
              suppressHydrationWarning
              className="w-full pl-9 pr-3 py-2 sm:py-1.5 rounded-lg bg-zinc-950 border border-zinc-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Genre Dropdown */}
          <div className="col-span-1 flex items-center gap-1.5 bg-zinc-950 border border-zinc-700 rounded-lg px-2.5 py-2 sm:py-1.5 text-xs text-zinc-300 min-w-0">
            <Tag className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              aria-label="Filter by genre"
              suppressHydrationWarning
              className="w-full min-w-0 bg-transparent text-white focus:outline-none cursor-pointer text-xs truncate"
            >
              <option value="All" className="bg-zinc-900 text-white">All Genres</option>
              {availableGenres.map((genre) => (
                <option key={genre} value={genre} className="bg-zinc-900 text-white">
                  {genre}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Dropdown */}
          <div className="col-span-1 flex items-center gap-1.5 bg-zinc-950 border border-zinc-700 rounded-lg px-2.5 py-2 sm:py-1.5 text-xs text-zinc-300 min-w-0">
            <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort reviews"
              suppressHydrationWarning
              className="w-full min-w-0 bg-transparent text-white focus:outline-none cursor-pointer text-xs truncate"
            >
              <option value="latest" className="bg-zinc-900 text-white">Latest Reviews</option>
              <option value="release-newest" className="bg-zinc-900 text-white">Release Date (Newest)</option>
              <option value="release-oldest" className="bg-zinc-900 text-white">Release Date (Oldest / Classic)</option>
              <option value="rating" className="bg-zinc-900 text-white">Highest Rated</option>
            </select>
          </div>

          {/* Surprise Me Picker */}
          <button
            type="button"
            suppressHydrationWarning
            onClick={handleSurpriseMe}
            title="Open a random top-rated review"
            className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <Shuffle className="w-3.5 h-3.5 text-amber-400" />
            <span>Surprise Me</span>
          </button>
        </div>
      </div>

      {/* Reviews Grid */}
      {filteredReviews.length === 0 ? (
        <div className="py-20 text-center rounded-2xl p-8 border border-zinc-800 bg-zinc-900">
          <Film className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
          <h4 className="text-lg font-bold text-white mb-1">
            {selectedCategory === "Watchlist" ? "Your Watchlist is Empty" : "No Reviews Found"}
          </h4>
          <p className="text-sm text-zinc-400 max-w-sm mx-auto">
            {selectedCategory === "Watchlist"
              ? "Tap the bookmark icon on any review card to save movies and series for later."
              : "We couldn't find any reviews matching your current filter. Try resetting your search, genre, or category filter."}
          </p>
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => {
              setSelectedCategory("All");
              setSelectedGenre("All");
              setSearchQuery("");
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-semibold cursor-pointer"
          >
            {selectedCategory === "Watchlist" ? "Browse All Reviews" : "Reset Filters"}
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {paginatedReviews.map((review) => (
              <ReviewCard key={review.slug} review={review} />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredReviews.length}
            itemsPerPage={ITEMS_PER_PAGE}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </div>
  );
}
