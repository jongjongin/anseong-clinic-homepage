import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle, getPublishedArticles } from "@/lib/articles";
import { getDoctor } from "@/lib/doctors";
import { safeUrl } from "@/lib/article-rules";
import JsonLd from "@/components/site/json-ld";
import ArticleText, {
  ArticleSectionBody,
  articlePlainText,
} from "@/components/articles/article-text";
import RenewalCtaSection from "@/components/renewal/cta-section";

const siteUrl = "https://anseong365.com";
const CLINIC_SECTION_HEADING = "안성경희365한의원 안내";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getPublishedArticles()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  if (!article) notFound();
  const reviewer = article.reviewerSlug
    ? getDoctor(article.reviewerSlug)
    : undefined;
  const hasReview = Boolean(reviewer || article.reviewedAt);
  const plainTitle = articlePlainText(article.title);
  const plainSummary = articlePlainText(article.summary);
  const ogImage = article.heroImage
    ? { url: article.heroImage.src, alt: article.heroImage.alt }
    : {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: plainTitle,
      };
  const twitterImage = article.heroImage
    ? article.heroImage.src
    : "/og-image.png";
  return {
    title: plainTitle,
    description: plainSummary,
    keywords: article.keywords,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      type: "article",
      title: plainTitle,
      description: plainSummary,
      url: `${siteUrl}/blog/${article.slug}`,
      siteName: "안성경희365한의원",
      locale: "ko_KR",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      ...(hasReview ? { authors: [`${siteUrl}/doctors/${article.authorSlug}`] } : {}),
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: plainTitle,
      description: plainSummary,
      images: [twitterImage],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle((await params).slug);
  if (!article) notFound();
  const author = getDoctor(article.authorSlug);
  const reviewer = article.reviewerSlug
    ? getDoctor(article.reviewerSlug)
    : undefined;
  if (!author || (article.reviewerSlug && !reviewer)) notFound();

  const relatedArticles = (await getPublishedArticles())
    .filter(
      (item) => item.category === article.category && item.slug !== article.slug
    )
    .slice(0, 4);

  const url = `${siteUrl}/blog/${article.slug}`;
  const plainTitle = articlePlainText(article.title);
  const plainSummary = articlePlainText(article.summary);
  const hasReview = Boolean(reviewer || article.reviewedAt);
  const person = (doctor: typeof author) => ({
    "@type": "Person",
    name: doctor.name,
    url: `${siteUrl}/doctors/${doctor.slug}`,
    jobTitle: "한의사",
  });

  const lastSection = article.sections[article.sections.length - 1];
  const hasClinicTail = lastSection?.heading === CLINIC_SECTION_HEADING;
  const mainSections = hasClinicTail
    ? article.sections.slice(0, -1)
    : article.sections;
  const clinicSection = hasClinicTail ? lastSection : null;

  return (
    <main className="bg-white text-[#454545]">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": hasReview ? ["Article", "MedicalWebPage"] : "Article",
          headline: plainTitle,
          description: plainSummary,
          inLanguage: "ko",
          articleSection: article.category,
          datePublished: article.publishedAt,
          dateModified: article.updatedAt,
          author: hasReview
            ? person(author)
            : { "@type": "Organization", "@id": `${siteUrl}/#clinic` },
          ...(reviewer ? { reviewedBy: person(reviewer) } : {}),
          ...(article.reviewedAt ? { lastReviewed: article.reviewedAt } : {}),
          publisher: { "@id": `${siteUrl}/#clinic` },
          mainEntityOfPage: url,
          image: article.heroImage
            ? article.heroImage.src
            : `${siteUrl}/og-image.png`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "홈", item: siteUrl },
            {
              "@type": "ListItem",
              position: 2,
              name: "건강정보",
              item: `${siteUrl}/blog`,
            },
            { "@type": "ListItem", position: 3, name: plainTitle, item: url },
          ],
        }}
      />
      {article.faq.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: article.faq.map((faq) => ({
              "@type": "Question",
              name: articlePlainText(faq.q),
              acceptedAnswer: {
                "@type": "Answer",
                text: articlePlainText(faq.a),
              },
            })),
          }}
        />
      )}

      <article className="mx-auto max-w-3xl px-5 py-12 sm:py-20">
        <nav aria-label="빵부스러기" className="text-sm text-[#5f5f5f]">
          <Link href="/" className="hover:underline">
            홈
          </Link>{" "}
          /{" "}
          <Link href="/blog" className="hover:underline">
            건강정보
          </Link>
        </nav>

        <p className="mt-8 text-sm font-medium text-[#5f5f5f]">
          {article.category}
        </p>
        <h1 className="mt-3 break-keep text-2xl font-bold leading-snug text-[#454545] sm:text-4xl">
          <ArticleText text={article.title} />
        </h1>
        <p className="mt-5 text-sm leading-7 text-[#5f5f5f]">
          {hasReview ? (
            <>
              글{" "}
              <Link className="underline" href={`/doctors/${author.slug}`}>
                {author.name} 한의사
              </Link>
            </>
          ) : (
            "글 안성경희365한의원"
          )}
          {reviewer && (
            <>
              {" "}
              · 의학적 검토{" "}
              <Link className="underline" href={`/doctors/${reviewer.slug}`}>
                {reviewer.name} 한의사
              </Link>
            </>
          )}
          {article.reviewedAt && (
            <>
              {" "}
              · 검토일{" "}
              <time dateTime={article.reviewedAt}>{article.reviewedAt}</time>
            </>
          )}
        </p>
        <p className="mt-1 text-sm text-[#5f5f5f]">
          게시일{" "}
          <time dateTime={article.publishedAt}>
            {article.publishedAt.slice(0, 10)}
          </time>{" "}
          · 수정일{" "}
          <time dateTime={article.updatedAt}>
            {article.updatedAt.slice(0, 10)}
          </time>
        </p>

        <p className="mt-6 break-keep text-base leading-8 text-[#454545] sm:text-lg">
          <ArticleText text={article.summary} />
        </p>

        {article.highlights && article.highlights.length > 0 && (
          <aside
            aria-label="핵심 요약"
            className="my-8 rounded-2xl border border-stone-200 bg-stone-50 p-5 sm:p-6"
          >
            <p className="text-base font-bold text-[#454545]">핵심 요약</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#454545] sm:text-base sm:leading-8">
              {article.highlights.map((item, idx) => (
                <li key={idx}>
                  <ArticleText text={item} />
                </li>
              ))}
            </ul>
          </aside>
        )}

        {article.heroImage && (
          <Image
            unoptimized
            src={article.heroImage.src}
            alt={article.heroImage.alt}
            width={1200}
            height={800}
            className="my-8 h-auto w-full rounded-2xl"
          />
        )}

        {mainSections.map((section, i) => (
          <section key={i} className="mt-10">
            <h2 className="break-keep text-xl font-bold leading-snug text-[#454545] sm:text-2xl">
              <ArticleText text={section.heading} />
            </h2>
            <ArticleSectionBody paragraphs={section.paragraphs} />
            {section.image && (
              <figure className="mt-6">
                <Image
                  unoptimized
                  src={section.image.src}
                  alt={section.image.alt}
                  width={1200}
                  height={800}
                  className="h-auto w-full rounded-2xl"
                />
                {section.image.caption && (
                  <figcaption className="mt-2 text-sm text-[#5f5f5f]">
                    <ArticleText text={section.image.caption} />
                  </figcaption>
                )}
              </figure>
            )}
          </section>
        ))}

        {article.faq.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-[#454545] sm:text-2xl">
              자주 묻는 질문
            </h2>
            {article.faq.map((faq, i) => (
              <details
                key={i}
                className="mt-4 rounded-xl border border-stone-200 bg-white p-5"
              >
                <summary className="cursor-pointer break-keep font-semibold text-[#454545]">
                  <ArticleText text={faq.q} />
                </summary>
                <p className="mt-4 leading-8 text-[#454545]">
                  <ArticleText text={faq.a} />
                </p>
              </details>
            ))}
          </section>
        )}

        {article.references.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-[#454545] sm:text-2xl">
              참고 자료
            </h2>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-7 text-[#454545] sm:text-base">
              {article.references.map((ref, i) => (
                <li key={i} className="break-words">
                  {safeUrl(ref.url) ? (
                    <a
                      className="underline underline-offset-4"
                      href={ref.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ArticleText text={ref.title} />
                    </a>
                  ) : (
                    <ArticleText text={ref.title} />
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {clinicSection && (
          <section className="mt-12 border-t border-stone-200 pt-8">
            <h2 className="text-xl font-bold text-[#454545] sm:text-2xl">
              <ArticleText text={clinicSection.heading} />
            </h2>
            <ArticleSectionBody paragraphs={clinicSection.paragraphs} />
          </section>
        )}

        {safeUrl(article.sourceBlogUrl) && (
          <p className="mt-10 text-sm text-[#5f5f5f]">
            <a
              className="underline underline-offset-4"
              href={article.sourceBlogUrl}
              target="_blank"
              rel="noreferrer"
            >
              관련 글(네이버 블로그)
            </a>
          </p>
        )}

        {relatedArticles.length > 0 && (
          <section
            aria-labelledby="related-articles-heading"
            className="mt-14 border-t border-stone-200 pt-10"
          >
            <h2
              id="related-articles-heading"
              className="text-xl font-bold text-[#454545] sm:text-2xl"
            >
              함께 읽기
            </h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {relatedArticles.map((related) => (
                <li key={related.slug}>
                  <Link
                    href={`/blog/${related.slug}`}
                    className="block h-full rounded-xl border border-stone-200 p-4 transition hover:border-teal-700 hover:bg-stone-50"
                  >
                    <p className="text-xs font-medium text-[#5f5f5f]">
                      {related.category}
                    </p>
                    <p className="mt-1.5 break-keep font-semibold leading-snug text-[#454545]">
                      <ArticleText text={related.title} />
                    </p>
                    <p className="mt-2 line-clamp-2 break-keep text-sm leading-6 text-[#5f5f5f]">
                      <ArticleText text={related.summary} />
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
      <RenewalCtaSection />
    </main>
  );
}
