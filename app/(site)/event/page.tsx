import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import LiftingPriceTable from "@/components/site/lifting-price-table";
import { formatEventOfferPrice, formatEventWon, isEventActive } from "@/lib/event-time";
import {
  laserHairRemovalEvent,
  liftingEvent,
  ratiologyToningKitEvent,
  seolHerbEvent,
  seolHerbProducts,
} from "@/lib/events";
import { hairRemovalPrices } from "@/lib/hair-removal";
import { siteContact } from "@/lib/site-nav";

export const revalidate = 600;

const siteUrl = "https://anseong365.com";
const description =
  "안성경희365한의원 진행 중 이벤트 안내. 레이저 제모·리프팅·설 공진단·경옥고 이벤트를 한눈에 확인하세요(부가세 포함).";
const NAVER_BOOKING_SKIN_URL = "https://m.booking.naver.com/booking/13/bizes/1086311/items/7758469";

export const metadata: Metadata = {
  title: "이벤트 | 가격 안내",
  description,
  alternates: { canonical: "/event" },
  openGraph: {
    title: "이벤트 | 안성경희365한의원",
    description,
    url: `${siteUrl}/event`,
    type: "website",
  },
};

type HairPriceRow = (typeof hairRemovalPrices)[string][number];

const HAIR_SUMMARY_AREAS = [
  "남 얼굴 전체",
  "남 인중·턱끝",
  "남 겨드랑이",
  "남 브라질리언(항문 포함)",
  "여 겨드랑이",
  "여 인중",
  "여 얼굴(이마 제외)",
  "여 다리 전체",
] as const;

function getHairSummaryRows(): HairPriceRow[] {
  const allRows = Object.values(hairRemovalPrices).flat();
  const byName = new Map(allRows.map((row) => [row[0], row]));
  const rows: HairPriceRow[] = [];

  for (const name of HAIR_SUMMARY_AREAS) {
    const row = byName.get(name);
    if (row) rows.push(row);
  }

  return rows;
}

export default function EventPage() {
  const showHair = isEventActive(laserHairRemovalEvent);
  const showLifting = isEventActive(liftingEvent);
  const showSeol = isEventActive(seolHerbEvent);
  const showCosmetics = isEventActive(ratiologyToningKitEvent);

  const quickLinks = [
    ...(showHair ? [{ href: "#hair", label: "제모" }] : []),
    ...(showLifting ? [{ href: "#lifting", label: "리프팅" }] : []),
    ...(showSeol ? [{ href: "#seol", label: "공진단 경옥고" }] : []),
    ...(showCosmetics ? [{ href: "#cosmetics", label: "화장품" }] : []),
  ];

  const hairRows = showHair ? getHairSummaryRows() : [];
  const hasAnyEvent = quickLinks.length > 0;

  return (
    <main className="bg-white pb-16 pt-3 text-[#111] lg:pt-6">
      <div className="mx-auto w-full max-w-[640px] px-4 sm:px-6">
        <header className="mb-4">
          <h1 className="text-lg font-bold tracking-tight text-[#111] sm:text-2xl">진행 중 이벤트</h1>
          {quickLinks.length > 0 ? (
            <nav aria-label="이벤트 바로가기" className="mt-3 flex flex-wrap gap-1.5 sm:gap-2">
              {quickLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-9 items-center justify-center whitespace-nowrap rounded-full border border-[#d4d4d4] bg-white px-3 py-1.5 text-xs font-semibold text-[#111] transition hover:border-[#111] hover:bg-[#f5f5f5] sm:px-3.5 sm:text-[13px]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          ) : null}
        </header>

        {!hasAnyEvent ? (
          <section className="border-y border-[#e5e5e5] py-10 text-center">
            <p className="text-sm text-[#444]">현재 진행 중인 이벤트가 없습니다.</p>
            <Link
              href="/menu"
              className="mt-4 inline-flex min-h-10 items-center justify-center rounded-lg border border-[#111] px-4 py-2 text-xs font-semibold text-[#111] hover:bg-[#f5f5f5] sm:text-sm"
            >
              전체 시술 메뉴 보기
            </Link>
          </section>
        ) : (
          <div className="space-y-9">
            {showHair ? (
              <section id="hair" aria-labelledby="hair-heading" className="scroll-mt-20 lg:scroll-mt-40">
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <h2 id="hair-heading" className="text-base font-bold text-[#111] sm:text-lg">
                    {laserHairRemovalEvent.title}
                  </h2>
                  <p className="text-xs font-medium text-[#444] sm:text-[13px]">
                    {laserHairRemovalEvent.periodText}
                  </p>
                </div>

                <table
                  aria-label="레이저 제모 대표 부위 가격표"
                  className="w-full table-fixed border-y border-[#111] text-right text-[13px] tabular-nums sm:text-sm"
                >
                  <thead className="border-b border-[#d4d4d4] text-xs text-[#555]">
                    <tr>
                      <th className="w-[44%] py-2 pr-1 text-left font-medium">부위</th>
                      <th className="w-[25%] whitespace-nowrap px-1 py-2 font-medium">1회</th>
                      <th className="w-[31%] whitespace-nowrap pl-1 py-2 font-medium">1년권</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e5e5]">
                    {hairRows.map(([name, single, annual, event]) => (
                      <tr key={name}>
                        <th
                          scope="row"
                          className="break-keep py-2.5 pr-1 text-left font-medium leading-snug text-[#111]"
                        >
                          {name.split(/(?=\()/).map((part) => (
                            <span key={part} className="inline-block">
                              {part}
                            </span>
                          ))}
                        </th>
                        <td className="whitespace-nowrap px-1 py-2.5 text-[#333]">{formatEventWon(single)}</td>
                        <td className="whitespace-nowrap pl-1 py-2.5">
                          {event !== undefined ? (
                            <>
                              <del className="block text-[11px] font-normal leading-tight text-[#767676]">
                                {formatEventWon(annual)}
                              </del>
                              <strong className="block font-bold leading-tight text-[#111]">
                                {formatEventWon(event)}
                              </strong>
                            </>
                          ) : (
                            <span className="font-semibold text-[#111]">{formatEventWon(annual)}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-[#555]">{laserHairRemovalEvent.footnote}</p>
                  <Link
                    href="/hair-removal"
                    className="inline-flex min-h-9 items-center gap-1 whitespace-nowrap rounded-lg border border-[#111] px-3 py-1.5 text-xs font-semibold text-[#111] transition hover:bg-[#f5f5f5] sm:text-[13px]"
                  >
                    전체 가격 보기
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </section>
            ) : null}

            {showLifting ? (
              <section id="lifting" aria-labelledby="lifting-heading" className="scroll-mt-20 lg:scroll-mt-40">
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <h2 id="lifting-heading" className="text-base font-bold text-[#111] sm:text-lg">
                    {liftingEvent.title}
                  </h2>
                  <p className="text-xs font-medium text-[#444] sm:text-[13px]">{liftingEvent.periodText}</p>
                </div>

                <LiftingPriceTable isEvent={showLifting} />

                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-[#555]">{liftingEvent.footnote}</p>
                  <Link
                    href="/lifting"
                    className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#333] underline underline-offset-4 hover:text-[#111]"
                  >
                    상세 안내
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </section>
            ) : null}

            {showSeol ? (
              <section id="seol" aria-labelledby="seol-heading" className="scroll-mt-20 lg:scroll-mt-40">
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <h2 id="seol-heading" className="text-base font-bold text-[#111] sm:text-lg">
                    {seolHerbEvent.title}
                  </h2>
                  <p className="text-xs font-medium text-[#444] sm:text-[13px]">{seolHerbEvent.periodText}</p>
                </div>

                <div className="border-y border-[#111] bg-white">
                  <div className="grid grid-cols-2 divide-x divide-[#e5e5e5] border-b border-[#e5e5e5]">
                    <div className="px-3 py-3.5 text-center sm:px-4">
                      <p className="text-xs font-medium text-[#555]">1박스</p>
                      <p className="mt-1 text-base font-bold text-[#111] sm:text-lg">20% 할인</p>
                    </div>
                    <div className="px-3 py-3.5 text-center sm:px-4">
                      <p className="text-xs font-medium text-[#555]">4박스 (3+1)</p>
                      <p className="mt-1 text-base font-bold text-[#111] sm:text-lg">최대 25% 할인</p>
                    </div>
                  </div>

                  <dl className="divide-y divide-[#e5e5e5] text-[13px] sm:text-sm">
                    {seolHerbProducts.map(({ category, items }) => (
                      <div key={category} className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:gap-3">
                        <dt className="shrink-0 font-semibold text-[#111] sm:w-28">{category}</dt>
                        {items.length > 0 ? (
                          <dd className="break-keep text-[#333]">{items.join(" · ")}</dd>
                        ) : null}
                      </div>
                    ))}
                  </dl>
                </div>

                <p className="mt-2 break-keep text-xs text-[#555]">{seolHerbEvent.footnote}</p>
              </section>
            ) : null}

            {showCosmetics ? (
              <section id="cosmetics" aria-labelledby="cosmetics-heading" className="scroll-mt-20 lg:scroll-mt-40">
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <h2 id="cosmetics-heading" className="text-base font-bold text-[#111] sm:text-lg">
                    화장품 토닝 세트
                  </h2>
                  <p className="text-xs font-medium text-[#444] sm:text-[13px]">
                    {ratiologyToningKitEvent.periodText}
                  </p>
                </div>

                <p className="mb-2.5 break-keep text-xs text-[#555] sm:text-[13px]">
                  {ratiologyToningKitEvent.brand ? `${ratiologyToningKitEvent.brand} · ` : ""}
                  {ratiologyToningKitEvent.subtitle}
                </p>

                <ul className="divide-y divide-[#e5e5e5] border-y border-[#111]">
                  {ratiologyToningKitEvent.offers.map((offer) => (
                    <li key={offer.slug} className="py-3.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <p className="break-keep text-[14px] font-bold leading-snug text-[#111] sm:text-[15px]">
                            {offer.name}
                          </p>
                          {offer.note ? (
                            <p className="mt-0.5 break-keep text-xs leading-relaxed text-[#555]">{offer.note}</p>
                          ) : null}
                        </div>
                        <p className="shrink-0 whitespace-nowrap text-[15px] font-bold tabular-nums text-[#111] sm:text-base">
                          {formatEventOfferPrice(offer)}
                        </p>
                      </div>

                      {offer.photos?.length ? (
                        <div className="mt-2.5 flex gap-1.5">
                          {offer.photos.map((photo) => (
                            <span
                              key={photo.src}
                              className="relative block h-12 min-w-0 max-w-14 flex-1 overflow-hidden border border-[#e6e8ec] bg-white sm:h-14"
                            >
                              <Image
                                src={photo.src}
                                alt={photo.alt}
                                fill
                                sizes="(min-width: 640px) 56px, 16vw"
                                className="origin-[50%_52%] scale-[1.22] object-cover object-[50%_52%]"
                              />
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </li>
                  ))}
                </ul>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                  <p className="break-keep text-xs text-[#555]">{ratiologyToningKitEvent.footnote}</p>
                  <Link
                    href="/cosmetics"
                    className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#333] underline underline-offset-4 hover:text-[#111]"
                  >
                    화장품 안내
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </section>
            ) : null}
          </div>
        )}

        <div className="mt-8 grid grid-cols-2 gap-2.5 text-center text-[13px] font-semibold sm:text-sm">
          <a
            href={siteContact.phoneHref}
            className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-lg border border-[#111] bg-white px-2 py-2.5 text-[#111] hover:bg-[#f5f5f5] sm:px-3"
          >
            전화 {siteContact.phone}
          </a>
          <a
            href={NAVER_BOOKING_SKIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-lg bg-[#111] px-2 py-2.5 text-white hover:bg-[#333] sm:px-3"
          >
            네이버 예약
          </a>
        </div>
      </div>
    </main>
  );
}
