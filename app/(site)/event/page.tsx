import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { isEventActive, type SiteEvent } from "@/lib/event-time";
import {
  laserHairRemovalEvent,
  liftingEvent,
  ratiologyToningKitEvent,
  seolHerbEvent,
} from "@/lib/events";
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

type PosterSection = {
  id: string;
  heading: string;
  quickLabel: string;
  event: SiteEvent;
  note?: string;
  link?: { href: string; label: string };
};

const POSTER_SECTIONS: PosterSection[] = [
  {
    id: "hair",
    heading: laserHairRemovalEvent.title,
    quickLabel: "제모",
    event: laserHairRemovalEvent,
    link: { href: "/hair-removal", label: "전체 부위 가격 보기" },
  },
  {
    id: "lifting",
    heading: liftingEvent.title,
    quickLabel: "리프팅",
    event: liftingEvent,
    link: { href: "/lifting", label: "리프팅 상세 안내" },
  },
  {
    id: "seol",
    heading: seolHerbEvent.title,
    quickLabel: "공진단 경옥고",
    event: seolHerbEvent,
    note: "3+1은 같은 품목만 · 총명공진단 제외",
    link: { href: "/event/seol", label: "전체 가격 보기" },
  },
  {
    id: "cosmetics",
    heading: "화장품 토닝 세트",
    quickLabel: "화장품",
    event: ratiologyToningKitEvent,
    link: { href: "/cosmetics", label: "화장품 안내" },
  },
];

export default function EventPage() {
  const activeSections = POSTER_SECTIONS.filter(
    (section) => isEventActive(section.event) && section.event.poster !== undefined,
  );

  return (
    <main className="bg-white pb-16 pt-3 text-[#111] lg:pt-6">
      <div className="mx-auto w-full max-w-[720px] px-4 sm:px-6">
        <header className="mb-5">
          <h1 className="text-lg font-bold tracking-tight text-[#111] sm:text-2xl">진행 중 이벤트</h1>
          {activeSections.length > 0 ? (
            <nav aria-label="이벤트 바로가기" className="mt-3 flex flex-wrap gap-1.5 sm:gap-2">
              {activeSections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="inline-flex min-h-9 items-center justify-center whitespace-nowrap rounded-full border border-[#d4d4d4] bg-white px-3 py-1.5 text-xs font-semibold text-[#111] transition hover:border-[#111] hover:bg-[#f5f5f5] sm:px-3.5 sm:text-[13px]"
                >
                  {section.quickLabel}
                </a>
              ))}
            </nav>
          ) : null}
        </header>

        {activeSections.length === 0 ? (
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
          <div className="space-y-8 sm:space-y-10">
            {activeSections.map((section, index) => {
              const poster = section.event.poster!;
              return (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className="scroll-mt-20 lg:scroll-mt-40"
                >
                  <h2 id={`${section.id}-heading`} className="sr-only">
                    {section.heading}
                  </h2>

                  <div className="overflow-hidden rounded-xl border border-[#ececec] bg-white">
                    <Image
                      src={poster.src}
                      width={poster.width}
                      height={poster.height}
                      alt={poster.alt}
                      sizes="(min-width: 768px) 720px, 100vw"
                      className="h-auto w-full"
                      preload={index === 0}
                    />
                  </div>

                  {section.note ? (
                    <p className="mt-2 text-xs text-[#5f5f5f]">{section.note}</p>
                  ) : null}

                  {section.link ? (
                    <div className="mt-3 flex justify-end">
                      <Link
                        href={section.link.href}
                        className="inline-flex min-h-9 items-center gap-1 whitespace-nowrap rounded-lg border border-[#111] px-3.5 py-1.5 text-xs font-semibold text-[#111] transition hover:bg-[#f5f5f5] sm:text-[13px]"
                      >
                        {section.link.label}
                        <span aria-hidden>→</span>
                      </Link>
                    </div>
                  ) : null}
                </section>
              );
            })}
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
