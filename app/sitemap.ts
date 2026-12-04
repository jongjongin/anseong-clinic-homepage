import { doctors } from "@/lib/doctors";
import { getPublishedArticles } from "@/lib/articles";
import type { MetadataRoute } from "next";
import { menuItems } from "@/lib/menu-items";
import { servicePages } from "@/lib/service-pages";

export const revalidate = 3600;

const siteUrl = "https://anseong365.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/services`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/menu`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/skin-check`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    },
  ];

  const serviceDetailPages: MetadataRoute.Sitemap = servicePages.map((service) => ({
    url: `${siteUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const menuDetailPages: MetadataRoute.Sitemap = menuItems.map((item) => ({
    url: `${siteUrl}/menu/${item.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const articles = await getPublishedArticles();
  return [...staticPages, ...serviceDetailPages, ...menuDetailPages,
    ...doctors.map((doctor) => ({ url: `${siteUrl}/doctors/${doctor.slug}` })),
    ...articles.map((article) => ({ url: `${siteUrl}/blog/${article.slug}`, lastModified: article.updatedAt })),
  ];
}
