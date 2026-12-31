import type { Metadata } from "next";
import Image from "next/image";
import { hairRemovalGuide } from "@/app/(site)/warning/data";
import { isEventActive } from "@/lib/event-time";
import { laserHairRemovalEvent } from "@/lib/events";
import { hairRemovalPrices } from "@/lib/hair-removal";
import { siteContact } from "@/lib/site-nav";

export const revalidate = 3600;

const siteUrl = "https://anseong365.com";
const description = "남성·여성 부위별 레이저 제모 1회·1년권 가격과 마취·진정 비용, 시술 전·후 주의사항 안내(부가세 포함).";
const NAVER_BOOKING_SKIN_URL = "https://m.booking.naver.com/booking/13/bizes/1086311/items/7758469";

export const metadata: Metadata = {
  title: "레이저 제모 | 가격 안내",
  description,
  alternates: { canonical: "/hair-removal" },
  openGraph: {
    title: "레이저 제모 | 안성경희365한의원",
    description,
    url: `${siteUrl}/hair-removal`,
    type: "website",
  },
};

type PriceRow = (typeof hairRemovalPrices)[string][number];

const MEN_FEATURED = [
  "남 얼굴 전체",
  "남 인중·턱끝",
  "남 겨드랑이",
  "남 브라질리언(항문 포함)",
  "남 다리 전체",
] as const;

const WOMEN_FEATURED = [
  "여 겨드랑이",
  "여 인중",
  "여 얼굴(이마 제외)",
  "여 팔 전체",
  "여 다리 전체",
] as const;

const WOMEN_EXCLUDED = new Set(["비키니", "여 브라질리언(항문 포함)"]);

const formatWon = (value: number) => `${value.toLocaleString("ko-KR")}원`;
const stripGenderPrefix = (name: string) => name.replace(/^[남여] /, "");

function splitRows(group: "남성" | "여성", featuredOrder: readonly string[], excluded?: Set<string>) {
  const source = (hairRemovalPrices[group] ?? []).filter(([name]) => !excluded?.has(name));
  const byName = new Map(source.map((row) => [row[0], row]));
  const featuredSet = new Set(featuredOrder);

  const featured: PriceRow[] = [];
  for (const name of featuredOrder) {
    const row = byName.get(name);
    if (row) featured.push(row);
  }

  const remaining = source.filter(([name]) => !featuredSet.has(name));
  const other = hairRemovalPrices["기타 부위"] ?? [];

  return { featured, more: [...remaining, ...other] };
}

function PriceTable({
  label,
  rows,
  isEvent,
  hideHeader = false,
}: {
  label: string;
  rows: PriceRow[];
  isEvent: boolean;
  hideHeader?: boolean;
}) {
  return (
    <table
      aria-label={label}
      className={`w-full table-fixed text-right text-[13px] tabular-nums sm:text-sm ${
        hideHeader ? "border-t border-[#e5e5e5]" : "border-t border-[#111]"
      }`}
    >
      <thead className={hideHeader ? "sr-only" : "border-b border-[#d4d4d4] text-xs text-[#555]"}>
        <tr>
          <th className="w-[42%] py-2 pr-1 text-left font-medium">부위</th>
          <th className="w-[26%] whitespace-nowrap px-1 py-2 font-medium">1회</th>
          <th className="w-[32%] whitespace-nowrap pl-1 py-2 font-medium">1년권</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-[#e5e5e5]">
        {rows.map(([name, single, annual, event]) => {
          const showEvent = isEvent && event !== undefined;
          const displayName = stripGenderPrefix(name);
          return (
            <tr key={name}>
              <th scope="row" className="break-keep py-2.5 pr-1 text-left font-medium leading-snug text-[#111]">
                {displayName.split(/(?=\()/).map((part) => (
                  <span key={part} className="inline-block">
                    {part}
                  </span>
                ))}
              </th>
              <td className="whitespace-nowrap px-1 py-2.5 text-[#333]">{formatWon(single)}</td>
              <td className="whitespace-nowrap pl-1 py-2.5">
                {showEvent ? (
                  <>
                    <del className="block text-[11px] font-normal leading-tight text-[#767676]">
                      {formatWon(annual)}
                    </del>
                    <strong className="block font-bold leading-tight text-[#111]">{formatWon(event)}</strong>
                  </>
                ) : (
                  <span className="font-semibold text-[#111]">{formatWon(annual)}</span>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default function HairRemovalPage() {
  const isEvent = isEventActive(laserHairRemovalEvent);
  const poster = isEvent ? laserHairRemovalEvent.poster : undefined;
  const men = splitRows("남성", MEN_FEATURED);
  const women = splitRows("여성", WOMEN_FEATURED, WOMEN_EXCLUDED);
  const anesthesiaRows = hairRemovalPrices["마취·진정"] ?? [];

  return (
    <main className="bg-white pb-16 pt-3 text-[#111] lg:pt-6">
      <div className="mx-auto w-full max-w-[720px] px-4 sm:px-6">
        <header className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
          <h1 className="text-lg font-bold tracking-tight text-[#111] sm:text-2xl">레이저 제모</h1>
          {isEvent ? (
            <p className="text-xs font-medium text-[#444] sm:text-sm">
              이벤트 · {laserHairRemovalEvent.periodText}
            </p>
          ) : null}
        </header>

        {poster ? (
          <div className="mb-6 overflow-hidden rounded-xl border border-[#ececec] bg-white">
            <Image
              src={poster.src}
              width={poster.width}
              height={poster.height}
              alt={poster.alt}
              sizes="(min-width: 768px) 720px, 100vw"
              className="h-auto w-full"
              preload
            />
          </div>
        ) : null}

        <section aria-labelledby="men-heading">
          <h2 id="men-heading" className="mb-1.5 text-sm font-bold text-[#111] sm:text-base">
            남성
          </h2>
          <PriceTable label="남성 레이저 제모 가격표" rows={men.featured} isEvent={isEvent} />
          <details className="group border-y border-[#e5e5e5]">
            <summary className="flex cursor-pointer list-none items-center justify-between py-2.5 text-xs font-medium text-[#333] sm:text-sm [&::-webkit-details-marker]:hidden">
              <span>다른 부위 더보기</span>
              <span aria-hidden className="text-sm text-[#666] group-open:hidden">+</span>
              <span aria-hidden className="hidden text-sm text-[#666] group-open:inline">−</span>
            </summary>
            <div className="pb-2">
              <PriceTable label="남성 다른 부위 가격표" rows={men.more} isEvent={isEvent} hideHeader />
            </div>
          </details>
        </section>

        <section aria-labelledby="women-heading" className="mt-5">
          <h2 id="women-heading" className="mb-1.5 text-sm font-bold text-[#111] sm:text-base">
            여성
          </h2>
          <PriceTable label="여성 레이저 제모 가격표" rows={women.featured} isEvent={isEvent} />
          <details className="group border-y border-[#e5e5e5]">
            <summary className="flex cursor-pointer list-none items-center justify-between py-2.5 text-xs font-medium text-[#333] sm:text-sm [&::-webkit-details-marker]:hidden">
              <span>다른 부위 더보기</span>
              <span aria-hidden className="text-sm text-[#666] group-open:hidden">+</span>
              <span aria-hidden className="hidden text-sm text-[#666] group-open:inline">−</span>
            </summary>
            <div className="pb-2">
              <PriceTable label="여성 다른 부위 가격표" rows={women.more} isEvent={isEvent} hideHeader />
            </div>
          </details>
        </section>

        <section aria-label="마취·진정 및 안내" className="mt-5 text-xs leading-6 text-[#333] sm:text-sm">
          <h2 className="font-semibold text-[#111]">마취·진정</h2>
          <ul className="mt-1 space-y-0.5 tabular-nums">
            {anesthesiaRows.map(([name, single, annual]) => (
              <li key={name}>
                {name} · 1회 {formatWon(single)} / 1년권 {formatWon(annual)}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[#444]">1년권 · 4주 간격 · 부위당 1회 · 부가세 포함</p>
        </section>

        <details className="group mt-4 border-y border-[#e5e5e5]">
          <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-xs font-semibold text-[#111] sm:text-sm [&::-webkit-details-marker]:hidden">
            <span>시술 전·후 주의사항</span>
            <span aria-hidden className="text-sm font-normal text-[#666] group-open:hidden">+</span>
            <span aria-hidden className="hidden text-sm font-normal text-[#666] group-open:inline">−</span>
          </summary>
          <div className="divide-y divide-[#eee] pb-3">
            {hairRemovalGuide.sections.map(({ title, items }) => (
              <div key={title} className="py-3">
                <h3 className="text-xs font-semibold text-[#111] sm:text-sm">{title}</h3>
                <ul className="mt-1.5 list-disc space-y-1 break-keep pl-4 text-xs leading-6 text-[#333] sm:text-sm">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>

        <div className="mt-6 grid grid-cols-2 gap-2.5 text-center text-[13px] font-semibold sm:text-sm">
          <a
            href={siteContact.phoneHref}
            className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-lg border border-[#111] bg-white px-3 py-2.5 text-[#111] hover:bg-[#f5f5f5]"
          >
            전화 {siteContact.phone}
          </a>
          <a
            href={NAVER_BOOKING_SKIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-lg bg-[#111] px-3 py-2.5 text-white hover:bg-[#333]"
          >
            네이버 예약
          </a>
        </div>
      </div>
    </main>
  );
}
