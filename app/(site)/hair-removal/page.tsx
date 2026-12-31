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

interface PriceSubgroup {
  title: string;
  rows: PriceRow[];
}

const WOMEN_EXCLUDED = new Set(["비키니", "여 브라질리언(항문 포함)"]);

const FACE_NAMES = new Set([
  "남 얼굴 전체",
  "남 인중·턱끝",
  "여 얼굴(이마 제외)",
  "여 인중",
  "이마·헤어라인",
  "미간",
  "볼",
  "구레나룻",
  "턱라인",
  "앞목",
  "뒷목",
]);

const UPPER_NAMES = new Set([
  "남 겨드랑이",
  "남 팔 상·하완",
  "남 팔 전체",
  "여 겨드랑이",
  "여 팔 상·하완",
  "여 팔 전체",
  "가슴",
  "배",
  "배꼽 라인",
  "등(상부 또는 하부)",
  "손등+손가락",
]);

const LEG_NAMES = new Set([
  "남 종아리",
  "남 허벅지",
  "남 다리 전체",
  "여 종아리",
  "여 허벅지",
  "여 다리 전체",
  "발등+발가락",
]);

const formatWon = (value: number) => `${value.toLocaleString("ko-KR")}원`;
const stripGenderPrefix = (name: string) => name.replace(/^[남여] /, "");

function groupRows(group: "남성" | "여성", excluded?: Set<string>): PriceSubgroup[] {
  const source = (hairRemovalPrices[group] ?? []).filter(([name]) => !excluded?.has(name));
  const other = hairRemovalPrices["기타 부위"] ?? [];
  const allRows = [...source, ...other];

  const face: PriceRow[] = [];
  const upper: PriceRow[] = [];
  const legs: PriceRow[] = [];
  const rest: PriceRow[] = [];

  for (const row of allRows) {
    const [name] = row;
    if (FACE_NAMES.has(name)) {
      face.push(row);
    } else if (UPPER_NAMES.has(name)) {
      upper.push(row);
    } else if (LEG_NAMES.has(name)) {
      legs.push(row);
    } else {
      rest.push(row);
    }
  }

  const restTitle = rest.some(([name]) => name.includes("브라질리언")) ? "브라질리언·기타" : "기타";

  return [
    { title: "얼굴·목", rows: face },
    { title: "상체·팔", rows: upper },
    { title: "다리", rows: legs },
    { title: restTitle, rows: rest },
  ].filter((section) => section.rows.length > 0);
}

function PriceTable({
  label,
  subgroups,
  isEvent,
}: {
  label: string;
  subgroups: PriceSubgroup[];
  isEvent: boolean;
}) {
  return (
    <table
      aria-label={label}
      className="w-full table-fixed border-y border-t-[#111] border-b-[#e5e5e5] text-right text-[13px] tabular-nums sm:text-sm"
    >
      <thead className="border-b border-[#d4d4d4] text-xs text-[#555]">
        <tr>
          <th className="w-[44%] py-2 pr-1 text-left font-medium">부위</th>
          <th className="w-[26%] whitespace-nowrap px-1 py-2 font-medium">1회</th>
          <th className="w-[30%] whitespace-nowrap pl-1 py-2 font-medium">1년권</th>
        </tr>
      </thead>
      {subgroups.map(({ title, rows }) => (
        <tbody key={title} className="divide-y divide-[#e5e5e5]">
          <tr className="border-t border-[#e5e5e5] bg-[#f5f5f5]">
            <th
              colSpan={3}
              scope="colgroup"
              className="px-2 py-1.5 text-left text-xs font-semibold text-[#454545]"
            >
              {title}
            </th>
          </tr>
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
                      <del className="block text-[11px] font-normal leading-tight text-[#5f5f5f]">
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
      ))}
    </table>
  );
}

export default function HairRemovalPage() {
  const isEvent = isEventActive(laserHairRemovalEvent);
  const poster = isEvent ? laserHairRemovalEvent.poster : undefined;
  const menGroups = groupRows("남성");
  const womenGroups = groupRows("여성", WOMEN_EXCLUDED);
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

        <nav
          aria-label="성별 바로가기"
          className="mb-4 flex items-center gap-2 text-xs font-semibold sm:text-sm"
        >
          <a
            href="#men"
            className="inline-flex min-h-9 items-center justify-center rounded-full border border-[#111] bg-white px-4 py-1.5 text-[#111] transition-colors hover:bg-[#111] hover:text-white"
          >
            남성
          </a>
          <a
            href="#women"
            className="inline-flex min-h-9 items-center justify-center rounded-full border border-[#111] bg-white px-4 py-1.5 text-[#111] transition-colors hover:bg-[#111] hover:text-white"
          >
            여성
          </a>
        </nav>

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

        <section id="men" aria-labelledby="men-heading" className="scroll-mt-20 lg:scroll-mt-40">
          <div className="mb-2 flex items-baseline justify-between gap-2">
            <h2 id="men-heading" className="text-base font-bold text-[#111] sm:text-lg">
              남성
            </h2>
            <a
              href="#women"
              className="text-xs font-medium text-[#5f5f5f] underline underline-offset-4 hover:text-[#111]"
            >
              여성 바로가기 ↓
            </a>
          </div>
          <PriceTable label="남성 레이저 제모 가격표" subgroups={menGroups} isEvent={isEvent} />
        </section>

        <section id="women" aria-labelledby="women-heading" className="mt-8 scroll-mt-20 lg:scroll-mt-40">
          <div className="mb-2 flex items-baseline justify-between gap-2">
            <h2 id="women-heading" className="text-base font-bold text-[#111] sm:text-lg">
              여성
            </h2>
            <a
              href="#men"
              className="text-xs font-medium text-[#5f5f5f] underline underline-offset-4 hover:text-[#111]"
            >
              남성 바로가기 ↑
            </a>
          </div>
          <PriceTable label="여성 레이저 제모 가격표" subgroups={womenGroups} isEvent={isEvent} />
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
