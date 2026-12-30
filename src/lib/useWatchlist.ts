"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "cineverse_watchlist";
const SYNC_EVENT = "cineverse-watchlist-change";

function readWatchlist(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((s) => typeof s === "string") : [];
  } catch {
    return [];
  }
}

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setWatchlist(readWatchlist());

    const handleSync = () => {
      setWatchlist(readWatchlist());
    };

    window.addEventListener(SYNC_EVENT, handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      window.removeEventListener(SYNC_EVENT, handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, []);

  const toggleWatchlist = useCallback((slug: string) => {
    const current = readWatchlist();
    const exists = current.includes(slug);
    const updated = exists ? current.filter((item) => item !== slug) : [slug, ...current];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
    setWatchlist(updated);
    window.dispatchEvent(new Event(SYNC_EVENT));
  }, []);

  const isInWatchlist = useCallback(
    (slug: string) => mounted && watchlist.includes(slug),
    [mounted, watchlist]
  );

  return {
    watchlist,
    count: mounted ? watchlist.length : 0,
    mounted,
    toggleWatchlist,
    isInWatchlist,
  };
}

