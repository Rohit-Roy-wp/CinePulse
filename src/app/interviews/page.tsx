import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { getAllInterviews } from "@/lib/interviews";
import { formatDate } from "@/lib/utils";
import { AdSlot } from "@/components/ads/AdSlot";
import { Mic, Calendar, Clock, ChevronRight, ArrowRight } from "lucide-react";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Exclusive Interviews | Filmmakers, Writers & Actors",
  description:
    "In-depth conversations and exclusive written Q&As with independent filmmakers, screenwriters, and actors from around the world on The Cineverse.",
  openGraph: {
    title: "Exclusive Interviews | The Cineverse",
    description:
      "In-depth conversations with filmmakers, screenwriters, and actors.",
  },
};

export default function InterviewsPage() {
  const interviews = getAllInterviews();

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumbs" className="flex items-center gap-2 text-xs text-zinc-400">
        <Link href="/" className="hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
        <span className="text-zinc-300 font-medium">Interviews</span>
      </nav>

      {/* Header Banner */}
      <header className="rounded-2xl p-8 sm:p-12 border border-zinc-800 bg-zinc-900">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/40 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-wider">
            <Mic className="w-3.5 h-3.5" />
            <span>Editorial Conversations</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Exclusive Interviews
          </h1>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Candid conversations with screenwriters, directors, and actors exploring the craft, personal stories, and vision behind independent and mainstream cinema.
          </p>

          <div className="pt-2 text-xs font-semibold text-zinc-500">
            Showing <span className="text-white font-bold">{interviews.length}</span> published{" "}
            {interviews.length === 1 ? "interview" : "interviews"}
          </div>
        </div>
      </header>

      <AdSlot type="banner" />

      {/* Interviews Grid */}
      <section>
        {interviews.length === 0 ? (
          <div className="py-20 text-center rounded-2xl p-8 border border-zinc-800 bg-zinc-900">
            <Mic className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
            <h2 className="text-xl font-bold text-white mb-2">
              Interviews Coming Soon
            </h2>
            <p className="text-sm text-zinc-400 max-w-md mx-auto">
              Our editorial desk is curating conversations with filmmakers and actors. Check back soon.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {interviews.map((item) => (
              <article
                key={item.slug}
                className="group rounded-2xl border border-zinc-800 bg-zinc-900 overflow-hidden flex flex-col hover:border-zinc-700 transition-colors"
              >
                <Link href={`/interviews/${item.slug}`} className="relative aspect-[16/10] w-full bg-zinc-950 overflow-hidden block">
                  <Image
                    src={item.backdrop || item.image}
                    alt={item.title}
                    fill
                    className="object-cover brightness-90 group-hover:brightness-100 transition-all duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider">
                    Exclusive Q&amp;A
                  </span>
                </Link>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="text-xs font-semibold text-amber-400">
                      {item.interviewee} • <span className="text-zinc-400 font-normal">{item.filmTitle}</span>
                    </div>

                    <h2 className="text-lg sm:text-xl font-bold text-white leading-snug group-hover:text-red-400 transition-colors">
                      <Link href={`/interviews/${item.slug}`}>
                        {item.title}
                      </Link>
                    </h2>

                    <p className="text-xs sm:text-sm text-zinc-400 line-clamp-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-500">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(item.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {item.readingTime}
                      </span>
                    </div>

                    <Link
                      href={`/interviews/${item.slug}`}
                      className="text-red-400 hover:text-red-300 font-semibold inline-flex items-center gap-1"
                    >
                      Read <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

