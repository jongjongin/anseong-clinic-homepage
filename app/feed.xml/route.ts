import { getPublishedArticles } from "@/lib/articles";
import { articlePlainText } from "@/components/articles/article-text";
export const revalidate = 3600;
const escapeXml = (text: string) => text.replace(/[<>&"']/g, (char) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[char]!);
export async function GET() {
  const articles = (await getPublishedArticles()).slice(0, 30);
  const items = articles.map((article) => {
    const url = `https://anseong365.com/blog/${article.slug}`;
    return `<item><title>${escapeXml(articlePlainText(article.title))}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><description>${escapeXml(articlePlainText(article.summary))}</description><pubDate>${new Date(article.publishedAt).toUTCString()}</pubDate></item>`;
  }).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>안성경희365한의원 건강정보</title><link>https://anseong365.com/blog</link><description>한의사가 작성하고 검토한 건강정보</description><language>ko</language>${items}</channel></rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
