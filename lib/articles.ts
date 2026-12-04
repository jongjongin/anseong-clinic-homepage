import rawArticles from "@/content/articles.json";

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  image?: { src: string; alt: string; caption?: string };
};
export type ArticleFaq = { q: string; a: string };
export type ArticleRef = { title: string; url: string };
export type Article = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  keywords: string[];
  highlights?: string[];
  sections: ArticleSection[];
  faq: ArticleFaq[];
  references: ArticleRef[];
  heroImage?: { src: string; alt: string };
  authorSlug: string;
  reviewerSlug?: string;
  reviewedAt?: string;
  publishedAt: string;
  updatedAt: string;
  sourceBlogUrl?: string;
  version: number;
};

const allArticles = rawArticles as Article[];

function isPublished(article: Article, nowMs: number): boolean {
  const publishedMs = Date.parse(article.publishedAt);
  return Number.isFinite(publishedMs) && publishedMs <= nowMs;
}

export async function getPublishedArticles(): Promise<Article[]> {
  const nowMs = Date.now();
  return allArticles
    .filter((article) => isPublished(article, nowMs))
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

export async function getArticle(slug: string): Promise<Article | null> {
  const nowMs = Date.now();
  const article = allArticles.find((item) => item.slug === slug);
  if (!article || !isPublished(article, nowMs)) {
    return null;
  }
  return article;
}
