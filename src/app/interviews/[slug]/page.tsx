import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getAllInterviews, getInterviewBySlug } from "@/lib/interviews";
import { getReviewBySlug } from "@/lib/reviews";
import { formatDate } from "@/lib/utils";
import { ReviewContent } from "@/components/reviews/ReviewContent";
import { SocialShare } from "@/components/reviews/SocialShare";
import { AdSlot } from "@/components/ads/AdSlot";
import { ChevronRight, Calendar, Clock, User, Mic, Film, Star, ArrowRight } from "lucide-react";

export const revalidate = 3600;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const interviews = getAllInterviews();
  return interviews.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const interview = getInterviewBySlug(slug);

  if (!interview) {
    return {
      title: "Interview Not Found | The Cineverse",
    };
  }

  return {
    title: `${interview.title} | The Cineverse`,
    description: interview.description,
    keywords: [
      `${interview.interviewee} interview`,
      `${interview.filmTitle} interview`,
      `${interview.filmTitle} cast`,
      "exclusive filmmaker Q&A",
      "The Cineverse interviews",
    ],
    openGraph: {
      title: interview.title,
      description: interview.description,
      type: "article",
      publishedTime: interview.date,
      authors: [interview.author.name],
      images: [
        {
          url: interview.backdrop || interview.image,
          width: 1200,
          height: 630,
          alt: interview.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: interview.title,
      description: interview.description,
      images: [interview.backdrop || interview.image],
    },
  };
}

export default async function InterviewPage({ params }: PageProps) {
  const { slug } = await params;
  const interview = getInterviewBySlug(slug);

  if (!interview) {
    notFound();
  }

  const relatedReview = interview.filmSlug ? getReviewBySlug(interview.filmSlug) : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: interview.title,
    description: interview.description,
    datePublished: interview.date,
    author: {
      "@type": "Person",
      name: interview.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: "The Cineverse",
      url: "https://thecineverse.in",
      sameAs: [
        "https://www.instagram.com/thecineverse7/",
        "https://x.com/thecineversein",
      ],
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://thecineverse.in/interviews/${interview.slug}`,
    },
    image: `https://thecineverse.in${interview.backdrop || interview.image}`,
  };

  return (
    <article className="animate-fadeIn">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumbs" className="flex items-center gap-2 text-xs text-zinc-400 mb-6 flex-wrap">
        <Link href="/" className="hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
        <Link href="/interviews" className="hover:text-white transition-colors">
          Interviews
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
        <span className="text-zinc-300 font-medium truncate max-w-[200px] sm:max-w-md">
          {interview.interviewee} — {interview.filmTitle}
        </span>
      </nav>

      {/* Main Content Layout: 8 Cols Article + 4 Cols Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

        {/* Left Column: Interview Content (8 cols) */}
        <div className="lg:col-span-8 space-y-6">

          <header className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/40 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-wider">
              <Mic className="w-3.5 h-3.5" />
              <span>Exclusive Q&amp;A</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              {interview.title}
            </h1>

            {/* Author & Publishing Metadata */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400 pb-4 border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-400">
                  <User className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="text-zinc-200 font-semibold block leading-none">
                    {interview.author.name}
                  </span>
                  <span className="text-[10px] text-zinc-500">{interview.author.role}</span>
                </div>
              </div>

              <span className="text-zinc-600">•</span>

              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                <span>Published: {formatDate(interview.date)}</span>
              </div>

              <span className="text-zinc-600">•</span>

              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-zinc-500" />
                <span>{interview.readingTime}</span>
              </div>
            </div>
          </header>

          {/* Featured Still / Backdrop */}
          <figure className="space-y-2">
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950">
              <Image
                src={interview.backdrop || interview.image}
                alt={`${interview.interviewee} in ${interview.filmTitle}`}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
            </div>
            {interview.photoCredit && (
              <figcaption className="text-[11px] text-zinc-500 italic text-right">
                {interview.photoCredit}
              </figcaption>
            )}
          </figure>

          {/* Social Share Bar */}
          <SocialShare title={interview.title} slug={interview.slug} basePath="interviews" />

          {/* Full Interview Q&A Text */}
          <div className="bg-zinc-900 rounded-2xl p-6 sm:p-10 border border-zinc-800">
            <ReviewContent content={interview.content} />
          </div>

          {/* Social Share Bar (Bottom) */}
          <SocialShare title={interview.title} slug={interview.slug} basePath="interviews" />
        </div>

        {/* Right Column: Sticky Sidebar (4 cols) */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">

          {/* Guest Profile Card */}
          <div className="rounded-2xl p-6 border border-zinc-800 bg-zinc-900 space-y-4">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-20 rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 shrink-0">
                <Image
                  src={interview.image}
                  alt={interview.filmTitle}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] uppercase tracking-wider font-bold text-red-400">
                  Featured Guest
                </span>
                <h2 className="text-lg font-bold text-white truncate">
                  {interview.interviewee}
                </h2>
                <p className="text-xs text-zinc-400">{interview.role}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-zinc-400">Film</span>
                <span className="text-white font-bold">{interview.filmTitle}</span>
              </div>
              {interview.director && (
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Director</span>
                  <span className="text-zinc-200 font-semibold">{interview.director}</span>
                </div>
              )}
              {interview.platform && (
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Where to Watch</span>
                  <span className="text-amber-400 font-semibold">{interview.platform}</span>
                </div>
              )}
            </div>
          </div>

          {/* Linked Film Review Card */}
          {relatedReview && (
            <div className="rounded-2xl p-6 border border-zinc-800 bg-zinc-900 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                  <Film className="w-3.5 h-3.5 text-red-500" />
                  Related Film Review
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  {relatedReview.rating}/10
                </span>
              </div>

              <h3 className="text-base font-bold text-white leading-snug">
                {relatedReview.title}
              </h3>

              <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed">
                {relatedReview.description}
              </p>

              <Link
                href={`/reviews/${relatedReview.slug}`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-colors"
              >
                <span>Read Full Review</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          {/* Sidebar AdSlot */}
          <div className="rounded-2xl p-4 border border-zinc-800 bg-zinc-900 text-center">
            <AdSlot type="sidebar" />
          </div>

        </aside>

      </div>
    </article>
  );
}
