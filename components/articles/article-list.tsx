import Link from "next/link";
import type { Article } from "@/lib/articles";
import ArticleText, { articlePlainText } from "./article-text";

export type ArticleListItem = Pick<
  Article,
  "slug" | "title" | "summary" | "category" | "publishedAt"
>;

export default function ArticleList({
  articles,
}: {
  articles: ArticleListItem[];
}) {
  return (
    <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-5">
      {articles.map((article) => (
        <article
          key={article.slug}
          className="rounded-2xl border border-stone-200 bg-white p-4 transition-colors hover:border-stone-400 sm:p-6"
        >
          <p className="text-xs font-medium text-[#5f5f5f] sm:text-sm">
            {article.category} ·{" "}
            <time dateTime={article.publishedAt}>
              {article.publishedAt.slice(0, 10)}
            </time>
          </p>
          <h3 className="mt-2 break-keep text-lg font-bold leading-snug text-[#454545] sm:mt-2.5 sm:text-xl">
            <Link
              href={`/blog/${article.slug}`}
              className="hover:underline hover:underline-offset-4"
            >
              {articlePlainText(article.title)}
            </Link>
          </h3>
          <p className="mt-2 break-keep text-sm leading-6 text-[#454545] sm:mt-3 sm:text-base sm:leading-7">
            <ArticleText text={article.summary} />
          </p>
        </article>
      ))}
    </div>
  );
}
