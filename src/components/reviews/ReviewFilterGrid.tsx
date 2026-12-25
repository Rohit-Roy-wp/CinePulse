"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { ReviewPost } from "@/lib/types";
import { ReviewCard } from "./ReviewCard";
import { Pagination } from "./Pagination";
import { Search, SlidersHorizontal, Film } from "lucide-react";
import { parseReleaseDate } from "@/lib/utils";

export type SortOption = "latest" | "release-newest" | "release-oldest" | "rating";

const ITEMS_PER_PAGE = 12; // 3 rows x 4 columns on desktop (12 divides cleanly by 4, 3, 2, 1)

interface ReviewFilterGridProps {
  reviews: ReviewPost[];
  hideCategoryPills?: boolean;
}

export function ReviewFilterGrid({ reviews, hideCategoryPills = false }: ReviewFilterGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<SortOption>("latest");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const gridTopRef = useRef<HTMLDivElement>(null);

  const categories = ["All", "Bollywood", "Hollywood", "Web Series", "South Cinema", "Anime"];

  const filteredReviews = useMemo(() => {
    return reviews
      .filter((review) => {
        const matchesCategory =
          selectedCategory === "All" ||
          review.category.toLowerCase() === selectedCategory.toLowerCase();

        const q = searchQuery.toLowerCase().trim();
        const matchesSearch =
          !q ||
          review.title.toLowerCase().includes(q) ||
          review.director.toLowerCase().includes(q) ||
          review.cast.some((c) => c.toLowerCase().includes(q));

        return matchesCategory && matchesSearch;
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
  }, [reviews, selectedCategory, sortBy, searchQuery]);

  // Reset to page 1 whenever filters, search, or sort changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, sortBy, searchQuery]);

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
      <div className={`flex flex-col md:flex-row md:items-center ${hideCategoryPills ? "justify-end" : "justify-between"} gap-4 p-4 rounded-xl border border-zinc-800 bg-zinc-900`}>

        {/* Category Filter Pills */}
        {!hideCategoryPills && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((category) => (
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
          </div>
        )}

        {/* Search & Sort Controls */}
        <div className="flex items-center gap-3">
          {/* Quick Search */}
          <div className="relative flex-1 md:w-56">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter titles..."
              suppressHydrationWarning
              className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-1.5 bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-1.5 text-xs text-zinc-300">
            <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              suppressHydrationWarning
              className="bg-transparent text-white focus:outline-none cursor-pointer text-xs"
            >
              <option value="latest" className="bg-zinc-900 text-white">Latest Reviews</option>
              <option value="release-newest" className="bg-zinc-900 text-white">Release Date (Newest)</option>
              <option value="release-oldest" className="bg-zinc-900 text-white">Release Date (Oldest / Classic)</option>
              <option value="rating" className="bg-zinc-900 text-white">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Reviews Grid */}
      {filteredReviews.length === 0 ? (
        <div className="py-20 text-center rounded-2xl p-8 border border-zinc-800 bg-zinc-900">
          <Film className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
          <h4 className="text-lg font-bold text-white mb-1">No Reviews Found</h4>
          <p className="text-sm text-zinc-400 max-w-sm mx-auto">
            We couldn&apos;t find any reviews matching your current filter. Try resetting your search or category filter.
          </p>
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-semibold cursor-pointer"
          >
            Reset Filters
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
