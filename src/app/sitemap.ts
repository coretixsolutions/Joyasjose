import type { MetadataRoute } from "next";
import { BLOG_POSTS, SERVICE_PAGES } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const today = new Date();

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: today,
      changeFrequency: "monthly" as const,
      priority: 1,
    },
    ...SERVICE_PAGES.map((page) => ({
      url: `${SITE_URL}${page.path}`,
      lastModified: today,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    {
      url: `${SITE_URL}/blog`,
      lastModified: today,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    ...BLOG_POSTS.map((post) => ({
      url: `${SITE_URL}${post.path}`,
      lastModified: new Date(post.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
