import type { Metadata } from "next";
import JsonLd from "@/components/site/json-ld";
import {
  VISIT_GUIDE_ITEMS,
  VisitAnswer,
  VisitContact,
  VisitSummary,
} from "@/components/renewal/visit-guide-section";

export const metadata: Metadata = {
  title: "첫 방문 안내 · 진료별 준비와 예약",
  description: "교통사고, 목·허리 통증, 추나요법, 한약, 다이어트, 피부·미용, 산재 진료에 필요한 준비 사항을 확인하고 네이버로 예약하세요.",
  alternates: { canonical: "https://anseong365.com/visit" },
};

const articles = VISIT_GUIDE_ITEMS.map((item) => ({
  ...item,
  heading: `${item.label} · ${item.question}`,
}));

const faq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: articles.map(({ heading, guide }) => ({
    "@type": "Question",
    name: heading,
    acceptedAnswer: { "@type": "Answer", text: guide },
  })),
};

export default function VisitPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 pt-28 pb-16 text-stone-900 sm:px-6 md:pt-36">
      <JsonLd data={faq} />
      <h1 className="gb-font break-keep text-2xl font-bold sm:text-3xl">
        안성경희365한의원 첫 방문 안내
      </h1>
      <VisitSummary />
      <VisitContact />
      <nav aria-label="진료별 안내 바로가기" className="mb-5 flex flex-wrap gap-x-4 text-sm">
        {articles.map(({ itemId, label }) => (
          <a key={itemId} href={`#visit-${itemId}`} className="py-3 underline underline-offset-4">
            {label}
          </a>
        ))}
      </nav>
      {articles.map((item) => (
        <article key={item.itemId} id={`visit-${item.itemId}`} className="scroll-mt-28 border-t border-stone-300 py-7">
          <h2 className="mb-3 break-keep text-lg font-bold sm:text-xl">{item.heading}</h2>
          <VisitAnswer item={item} />
        </article>
      ))}
    </main>
  );
}
