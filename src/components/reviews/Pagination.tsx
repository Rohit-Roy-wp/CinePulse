"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const getPageNumbers = (): (number | "ellipsis-left" | "ellipsis-right")[] => {
    // Show at most 4 page buttons + ellipsis so it always fits on a single row
    if (totalPages <= 4) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (currentPage <= 2) {
      return [1, 2, "ellipsis-right", totalPages];
    }

    if (currentPage >= totalPages - 1) {
      return [1, "ellipsis-left", totalPages - 1, totalPages];
    }

    return [1, "ellipsis-left", currentPage, "ellipsis-right", totalPages];
  };

  const pageNumbers = getPageNumbers();

  return (
    <nav
      aria-label="Reviews Pagination"
      className="pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4"
    >
      <p className="text-xs text-zinc-400">
        Showing <span className="text-white font-semibold">{startItem}–{endItem}</span> of{" "}
        <span className="text-white font-semibold">{totalItems}</span> reviews
      </p>

      <div className="flex items-center gap-1.5 flex-nowrap justify-center">
        {/* Previous Button */}
        <button
          type="button"
          suppressHydrationWarning
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Previous page"
          className="inline-flex items-center gap-1 px-2.5 sm:px-3 h-8 sm:h-9 rounded-lg text-xs font-semibold border border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Prev</span>
        </button>

        {/* Compact Page Number Pills */}
        {pageNumbers.map((item) => {
          if (item === "ellipsis-left" || item === "ellipsis-right") {
            return (
              <span
                key={item}
                className="px-1.5 text-xs text-zinc-500 select-none"
                aria-hidden="true"
              >
                ...
              </span>
            );
          }

          const isActive = item === currentPage;
          return (
            <button
              key={item}
              type="button"
              suppressHydrationWarning
              onClick={() => onPageChange(item)}
              aria-current={isActive ? "page" : undefined}
              className={`min-w-[32px] sm:min-w-[36px] h-8 sm:h-9 px-2 rounded-lg text-xs font-bold transition-colors cursor-pointer border ${
                isActive
                  ? "bg-red-600 border-red-600 text-white"
                  : "bg-zinc-900 border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white"
              }`}
            >
              {item}
            </button>
          );
        })}

        {/* Next Button */}
        <button
          type="button"
          suppressHydrationWarning
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          aria-label="Next page"
          className="inline-flex items-center gap-1 px-2.5 sm:px-3 h-8 sm:h-9 rounded-lg text-xs font-semibold border border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </nav>
  );
}
