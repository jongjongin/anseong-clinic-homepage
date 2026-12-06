import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/site/json-ld";
import {
  GUIDE_ALTERNATES_LANGUAGES,
  KOREAN_ADDRESS,
  KOREAN_CLINIC_NAME,
  guideLanguages,
  guides,
  isGuideLangCode,
} from "@/lib/guide-i18n";
import { servicePages } from "@/lib/service-pages";
import { siteContact } from "@/lib/site-nav";

const siteUrl = "https://anseong365.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return guideLanguages.map(({ code }) => ({ lang: code }));
}

type Props = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isGuideLangCode(lang)) notFound();
  const guide = guides[lang];

  return {
    title: {
      absolute: guide.metaTitle,
    },
    description: guide.metaDescription,
    alternates: {
      canonical: `/${guide.code}`,
      languages: GUIDE_ALTERNATES_LANGUAGES,
    },
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      url: `${siteUrl}/${guide.code}`,
      siteName: KOREAN_CLINIC_NAME,
      locale: guide.ogLocale,
      type: "website",
    },
  };
}

export default async function GuideLanguagePage({ params }: Props) {
  const { lang } = await params;
  if (!isGuideLangCode(lang)) notFound();
  const guide = guides[lang];

  const servicesBySlug = new Map(
    guide.services.map((service) => [service.slug, service]),
  );
  const orderedServices = servicePages
    .map((page) => servicesBySlug.get(page.slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteUrl}/${guide.code}#webpage`,
    url: `${siteUrl}/${guide.code}`,
    name: guide.metaTitle,
    description: guide.metaDescription,
    inLanguage: guide.htmlLang,
    about: {
      "@id": `${siteUrl}/#clinic`,
    },
  };

  return (
    <main
      lang={guide.htmlLang}
      translate="no"
      className="notranslate min-h-screen overflow-x-clip bg-white pb-24 pt-8 text-[#181818] lg:pt-12"
    >
      <JsonLd data={structuredData} />

      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* 1. 제목 · 소개 */}
        <section className="border-b border-[#eee] pb-10 sm:pb-12">
          <div className="flex flex-wrap items-center gap-3">
            <p className="mar-font text-xs tracking-[0.28em] text-[#5f5f5f]">
              {guide.eyebrow}
            </p>
            <span className="inline-flex items-center rounded-full border border-teal-700/20 bg-teal-50 px-3 py-0.5 text-xs font-semibold text-teal-800">
              {guide.badge365}
            </span>
          </div>

          <h1 className="gb-font mt-4 break-words text-2xl font-bold leading-snug text-[#181818] sm:text-4xl">
            {guide.clinicName}
          </h1>
          <p lang="ko" className="mt-2 text-sm font-medium text-[#5f5f5f] sm:text-base">
            {KOREAN_CLINIC_NAME}
          </p>
          <p className="mt-5 max-w-3xl break-words text-[15px] leading-8 text-[#3f3f46] sm:text-base">
            {guide.intro}
          </p>
          <div className="mt-5 max-w-3xl rounded-lg border border-amber-200 bg-amber-50 px-4 py-3.5 text-sm leading-7 text-amber-950">
            <p className="break-words font-medium">{guide.languageNote}</p>
          </div>
        </section>

        {/* 2. 진료시간 표 */}
        <section className="border-b border-[#eee] py-10 sm:py-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="gb-font text-xl font-bold text-[#181818] sm:text-2xl">
              {guide.sections.hours}
            </h2>
            <span className="text-xs font-semibold text-teal-700 sm:text-sm">
              {guide.badge365}
            </span>
          </div>

          <div className="mt-6 overflow-hidden border border-[#eee] bg-white">
            <table className="w-full border-collapse text-left text-sm sm:text-[15px]">
              <tbody className="divide-y divide-[#eee]">
                <tr>
                  <th
                    scope="row"
                    className="w-[42%] bg-[#fafafa] px-4 py-4 font-semibold text-[#181818] sm:w-[32%] sm:px-6"
                  >
                    {guide.hours.weekdayLabel}
                  </th>
                  <td className="px-4 py-4 text-[#181818] sm:px-6">
                    <div className="font-semibold tabular-nums">
                      {guide.hours.weekdayTime}
                    </div>
                    <div className="mt-1 text-xs text-[#5f5f5f] sm:text-sm">
                      {guide.hours.weekdayNote}
                    </div>
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="bg-[#fafafa] px-4 py-4 font-semibold text-[#181818] sm:px-6"
                  >
                    {guide.hours.weekendLabel}
                  </th>
                  <td className="px-4 py-4 text-[#181818] sm:px-6">
                    <div className="font-semibold tabular-nums">
                      {guide.hours.weekendTime}
                    </div>
                    <div className="mt-1 text-xs text-[#5f5f5f] sm:text-sm">
                      {guide.hours.weekendNote}
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#5f5f5f]">
            {guide.hours.holidayNote}
          </p>
        </section>

        {/* 3. 위치 · 지도 · 주차 */}
        <section className="border-b border-[#eee] py-10 sm:py-12">
          <h2 className="gb-font text-xl font-bold text-[#181818] sm:text-2xl">
            {guide.sections.location}
          </h2>

          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <div className="border border-[#eee] bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                {guide.location.addressLabel}
              </p>
              <p className="mt-3 break-words text-[15px] leading-relaxed text-[#181818]">
                {guide.location.addressLocalized}
              </p>

              <div className="mt-4 rounded-lg border border-stone-200 bg-stone-50 p-4">
                <p className="text-xs font-medium text-[#5f5f5f]">
                  {guide.location.koreanAddressLabel}
                </p>
                <p
                  lang="ko"
                  className="mt-1.5 break-words text-sm font-semibold text-[#181818] sm:text-[15px]"
                >
                  {KOREAN_ADDRESS}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={siteContact.naverMapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center border border-[#181818] bg-[#181818] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-800 hover:border-teal-800"
                >
                  {guide.location.naverMapLabel}
                </a>
                <a
                  href={siteContact.kakaoMapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center border border-[#d4d4d8] bg-white px-4 py-2.5 text-sm font-medium text-[#181818] transition-colors hover:border-[#181818]"
                >
                  {guide.location.kakaoMapLabel}
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 border border-[#eee] bg-white p-6 sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                  {guide.location.parkingLabel}
                </p>
                <p className="mt-3 break-words text-[15px] leading-relaxed text-[#3f3f46]">
                  {guide.location.parking}
                </p>
              </div>

              <div className="border-t border-[#f2f2f2] pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5f5f5f]">
                  {guide.location.phoneLabel}
                </p>
                <a
                  href={siteContact.phoneHref}
                  className="mt-1.5 inline-block text-lg font-bold tabular-nums text-[#181818] underline-offset-4 hover:text-teal-700 hover:underline"
                >
                  {siteContact.phone}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 4. 문의 · 예약 */}
        <section className="border-b border-[#eee] py-10 sm:py-12">
          <div className="border border-[#eee] bg-[#fafafa] p-6 sm:p-8">
            <h2 className="gb-font text-xl font-bold text-[#181818] sm:text-2xl">
              {guide.sections.inquiry}
            </h2>
            <p className="mt-3 max-w-3xl break-words text-[15px] leading-8 text-[#3f3f46]">
              {guide.inquiry.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={siteContact.phoneHref}
                className="inline-flex items-center justify-center border border-teal-700 bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
              >
                {guide.inquiry.callButton}
              </a>
              <a
                href={siteContact.kakaoChatUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center border border-[#181818] bg-white px-5 py-3 text-sm font-semibold text-[#181818] transition-colors hover:bg-[#181818] hover:text-white"
              >
                {guide.inquiry.kakaoButton}
              </a>
            </div>
          </div>
        </section>

        {/* 5. 진료 과목 */}
        <section className="border-b border-[#eee] py-10 sm:py-12">
          <h2 className="gb-font text-xl font-bold text-[#181818] sm:text-2xl">
            {guide.sections.services}
          </h2>
          <p className="mt-2 text-sm text-[#5f5f5f]">{guide.servicesNote}</p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {orderedServices.map((service, index) => (
              <article
                key={service.slug}
                className="group flex flex-col border border-[#eee] bg-white p-6 transition-colors duration-300 hover:border-[#181818] sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="mar-font text-sm text-[#5f5f5f]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="gb-font mt-4 break-words text-lg font-bold text-[#181818] sm:text-xl">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 break-words text-sm leading-7 text-[#5f5f5f]">
                  {service.description}
                </p>
                <Link
                  href={`/services/${service.slug}`}
                  className="gb-font mt-6 inline-flex items-center gap-2 border-t border-[#f2f2f2] pt-4 text-sm font-medium text-[#181818] transition-colors hover:text-teal-700"
                >
                  {guide.serviceLinkLabel}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* 6. 의료진 4명 */}
        <section className="border-b border-[#eee] py-10 sm:py-12">
          <h2 className="gb-font text-xl font-bold text-[#181818] sm:text-2xl">
            {guide.sections.doctors}
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {guide.doctors.map((doctor) => (
              <article
                key={doctor.slug}
                className="group flex flex-col border border-[#eee] bg-white p-6 transition-colors duration-300 hover:border-[#181818]"
              >
                <p className="text-xs font-medium text-teal-700">
                  {doctor.title}
                </p>
                <h3 className="gb-font mt-2 break-words text-lg font-bold text-[#181818]">
                  {doctor.name}
                </h3>
                <p className="mt-3 flex-1 break-words text-sm leading-relaxed text-[#5f5f5f]">
                  {doctor.summary}
                </p>
                <Link
                  href={`/doctors/${doctor.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 border-t border-[#f2f2f2] pt-4 text-sm font-medium text-[#181818] transition-colors hover:text-teal-700"
                >
                  {guide.doctorLinkLabel}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* 7. 안내 문구 & 8. 한국어 홈으로 돌아가기 */}
        <section className="pt-10 sm:pt-12">
          <div className="border border-stone-200 bg-stone-50 p-6 sm:p-8">
            <h2 className="text-sm font-bold text-[#181818]">
              {guide.sections.notice}
            </h2>
            <p className="mt-3 break-words text-sm leading-7 text-[#52525b]">
              {guide.notice}
            </p>
          </div>

          <div className="mt-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 border border-[#181818] bg-white px-5 py-3 text-sm font-semibold text-[#181818] transition-colors hover:bg-[#181818] hover:text-white"
            >
              <span aria-hidden="true">←</span>
              <span>{guide.backToKoreanHome}</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
