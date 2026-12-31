import { doctors } from "@/lib/doctors";
import { isEventActive } from "@/lib/event-time";
import { seolHerbEvent } from "@/lib/events";
import { getPublishedArticles } from "@/lib/articles";
import { guideLanguages } from "@/lib/guide-i18n";
import type { MetadataRoute } from "next";
import { menuItems } from "@/lib/menu-items";
import { servicePages } from "@/lib/service-pages";

export const revalidate = 3600;

const siteUrl = "https://anseong365.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getPublishedArticles();
  const latestArticleUpdatedAt = articles.reduce<string | undefined>(
    (latest, article) => {
      if (!latest) return article.updatedAt;
      return Date.parse(article.updatedAt) > Date.parse(latest)
        ? article.updatedAt
        : latest;
    },
    undefined
  );

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/visit`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/services`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/event`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...(isEventActive(seolHerbEvent)
      ? [
          {
            url: `${siteUrl}/event/seol`,
            changeFrequency: "weekly" as const,
            priority: 0.7,
          },
        ]
      : []),
    {
      url: `${siteUrl}/menu`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/skin-check`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/hair-removal`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/lifting`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/cosmetics`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/blog`,
      ...(latestArticleUpdatedAt ? { lastModified: latestArticleUpdatedAt } : {}),
      changeFrequency: "daily",
      priority: 0.8,
    },
  ];

  const serviceDetailPages: MetadataRoute.Sitemap = servicePages.map((service) => ({
    url: `${siteUrl}/services/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const menuDetailPages: MetadataRoute.Sitemap = menuItems.map((item) => ({
    url: `${siteUrl}/menu/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const guidePages: MetadataRoute.Sitemap = guideLanguages.map(({ code }) => ({
    url: `${siteUrl}/${code}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    ...staticPages,
    ...guidePages,
    ...serviceDetailPages,
    ...menuDetailPages,
    ...doctors.map((doctor) => ({ url: `${siteUrl}/doctors/${doctor.slug}` })),
    ...articles.map((article) => ({
      url: `${siteUrl}/blog/${article.slug}`,
      lastModified: article.updatedAt,
    })),
  ];
}
