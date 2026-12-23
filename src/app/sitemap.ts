import { MetadataRoute } from "next";
import { getAllReviews, getAllCategories } from "@/lib/reviews";
import { getAllInterviews } from "@/lib/interviews";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://thecineverse.in";
  const reviews = getAllReviews();
  const categories = getAllCategories();
  const interviews = getAllInterviews();

  // Static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  // Dynamic review routes
  const reviewRoutes: MetadataRoute.Sitemap = reviews.map((review) => ({
    url: `${baseUrl}/reviews/${review.slug}`,
    lastModified: new Date(review.date),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  // Dynamic category routes
  const categoryRoutes: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${baseUrl}/category/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // Exclusive interview routes
  const interviewRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/interviews`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...interviews.map((item) => ({
      url: `${baseUrl}/interviews/${item.slug}`,
      lastModified: new Date(item.date),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];

  return [...staticRoutes, ...reviewRoutes, ...categoryRoutes, ...interviewRoutes];
}
