import type { Metadata } from "next";
import { getPublishedArticles } from "@/lib/articles";
import BlogCatalog from "@/components/articles/blog-catalog";
import { articlePlainText } from "@/components/articles/article-text";
import BlogSection from "@/components/home/blog-section";
import JsonLd from "@/components/site/json-ld";

export const revalidate = 3600;

const siteUrl = "https://anseong365.com";
const blogDescription =
  "안성경희365한의원의 근골격 통증·재활·내과·여성질환·소아 등 증상별 건강정보와 네이버 블로그 소식을 모았습니다. 의학적 검토 표시가 있는 글은 개별 페이지에서 따로 안내합니다.";

export const metadata: Metadata = {
  title: "한의원 블로그 | 안성경희365한의원 건강정보",
  description: blogDescription,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "한의원 블로그 | 안성경희365한의원",
    description: blogDescription,
    url: `${siteUrl}/blog`,
  },
};

const blogBreadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "홈",
      item: siteUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "블로그",
      item: `${siteUrl}/blog`,
    },
  ],
};

export default async function BlogPage() {
  const articles = await getPublishedArticles();
  const catalogArticles = articles.map(
    ({ slug, title, summary, category, publishedAt }) => ({
      slug,
      title,
      summary,
      category,
      publishedAt,
    })
  );

  return (
    <div className="min-h-screen bg-white text-[#454545]">
      <JsonLd data={blogBreadcrumbStructuredData} />
      <main>
        {articles.length > 0 && (
          <section className="mx-auto max-w-5xl px-4 py-10 text-[#454545] sm:px-6 sm:py-16">
            <JsonLd
              data={{
                "@context": "https://schema.org",
                "@type": "ItemList",
                itemListElement: articles.map((article, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  url: `${siteUrl}/blog/${article.slug}`,
                  name: articlePlainText(article.title),
                })),
              }}
            />
            <h1 className="text-2xl font-bold text-[#454545] sm:text-3xl">
              건강정보
            </h1>
            <p className="mt-2 break-keep text-sm leading-6 text-[#5f5f5f] sm:text-base">
              증상별 건강정보를 분류별로 살펴보실 수 있습니다.
            </p>
            <BlogCatalog articles={catalogArticles} />
          </section>
        )}
        <BlogSection
          title={articles.length ? "네이버 블로그 최신 글" : undefined}
          showArchiveLink={false}
        />
      </main>
    </div>
  );
}
