import type { Metadata } from "next";
import Image from "next/image";
import { isEventActive } from "@/lib/event-time";
import { liftingEvent } from "@/lib/events";
import { siteContact } from "@/lib/site-nav";

export const revalidate = 3600;

const siteUrl = "https://anseong365.com";
const description = "볼링크·슈링크·볼뉴머 리프팅 300샷·600샷 가격 안내(부가세 포함).";
const NAVER_BOOKING_SKIN_URL = "https://m.booking.naver.com/booking/13/bizes/1086311/items/7758469";

export const metadata: Metadata = {
  title: "리프팅 | 가격 안내",
  description,
  alternates: { canonical: "/lifting" },
  openGraph: {
    title: "리프팅 | 안성경희365한의원",
    description,
    url: `${siteUrl}/lifting`,
    type: "website",
  },
};

export default function LiftingPage() {
  const isEvent = isEventActive(liftingEvent);
  const poster = liftingEvent.poster;

  return (
    <main className="bg-white pb-16 pt-3 text-[#111] lg:pt-6">
      <div className="mx-auto w-full max-w-[720px] px-4 sm:px-6">
        <header className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
          <h1 className="text-lg font-bold tracking-tight text-[#111] sm:text-2xl">리프팅</h1>
          {isEvent ? (
            <p className="text-xs font-medium text-[#444] sm:text-sm">
              이벤트 · {liftingEvent.periodText}
            </p>
          ) : null}
        </header>

        {poster ? (
          <div className="overflow-hidden rounded-xl border border-[#ececec] bg-white">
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

        <p className="mt-3 text-xs text-[#555]">{liftingEvent.footnote}</p>

        <ul className="mt-3 space-y-1 break-keep text-xs leading-6 text-[#333] sm:text-sm">
          <li>원장 상담 후 진행합니다</li>
          <li>시술 후 붉어짐·부기 등이 생길 수 있습니다</li>
          <li>효과와 유지 기간은 개인차가 있습니다</li>
        </ul>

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
