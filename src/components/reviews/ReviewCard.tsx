"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ReviewPost } from "@/lib/types";
import { RatingStars } from "./RatingStars";
import { Calendar, Clock, Bookmark } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { useWatchlist } from "@/lib/useWatchlist";

interface ReviewCardProps {
  review: ReviewPost;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const imageSrc = (review.backdrop && review.backdrop.trim()) || (review.image && review.image.trim()) || null;
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const saved = isInWatchlist(review.slug);

  return (
    <article className="group rounded-xl overflow-hidden flex flex-col border border-zinc-800 bg-zinc-900 hover:border-zinc-700 transition-colors">
      {/* Poster Image Container */}
      <Link href={`/reviews/${review.slug}`} className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden block bg-zinc-950">
        {imageSrc && (
          <Image
            src={imageSrc}
            alt={`${review.title} poster`}
            fill
            loading="eager"
            className="object-cover transition-opacity duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-transparent to-black/30" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="px-2.5 py-1 rounded-md bg-zinc-950/90 text-[11px] font-bold uppercase tracking-wider text-white border border-zinc-700">
            {review.category}
          </span>
          <div className="px-2.5 py-1 rounded-md bg-zinc-950/90 border border-zinc-700">
            <RatingStars rating={review.rating} maxRating={10} size="sm" />
          </div>
        </div>

        {/* Bottom Platform Tag & Watchlist Bookmark */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium text-zinc-300 bg-zinc-950/90 px-2 py-0.5 rounded border border-zinc-800 truncate">
            {review.platform}
          </span>
          <button
            type="button"
            suppressHydrationWarning
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWatchlist(review.slug);
            }}
            aria-label={saved ? `Remove ${review.title} from watchlist` : `Save ${review.title} to watchlist`}
            aria-pressed={saved}
            title={saved ? "Saved in Watchlist" : "Save to Watchlist"}
            className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-colors cursor-pointer shrink-0 ${
              saved
                ? "bg-amber-950/90 border-amber-500/50 text-amber-400"
                : "bg-zinc-950/90 border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-500"
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${saved ? "fill-amber-400" : ""}`} />
          </button>
        </div>
      </Link>

      {/* Content Area */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Metadata Row */}
          <div className="flex items-center gap-3 text-xs text-zinc-400">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-zinc-500" />
              {formatDate(review.date)}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-zinc-500" />
              {review.readingTime}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-white group-hover:text-red-400 transition-colors line-clamp-2 leading-snug">
            <Link href={`/reviews/${review.slug}`}>{review.title}</Link>
          </h3>

          {/* Description Excerpt */}
          <p className="text-xs sm:text-sm text-zinc-400 line-clamp-2 leading-relaxed">
            {review.description}
          </p>
        </div>

        {/* Card Footer: Director & Read More */}
        <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs">
          <span className="text-zinc-400 font-medium">
            Dir: <strong className="text-zinc-200">{review.director}</strong>
          </span>
          <Link
            href={`/reviews/${review.slug}`}
            className="font-semibold text-red-500 group-hover:text-red-400 transition-colors"
          >
            Read Review
          </Link>
        </div>
      </div>
    </article>
  );
}
