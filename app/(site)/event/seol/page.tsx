import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { isEventActive } from "@/lib/event-time";
import { seolHerbEvent } from "@/lib/events";
import { siteContact } from "@/lib/site-nav";

export const revalidate = 600;

const siteUrl = "https://anseong365.com";
const description =
  "안성경희365한의원 설 공진단·경옥고·녹용관절고 이벤트 전체 가격표 안내. 1박스 20% 할인, 4박스(3+1) 25% 할인(3+1은 같은 품목만 · 총명공진단 제외).";
const NAVER_BOOKING_HERB_URL = "https://m.booking.naver.com/booking/13/bizes/1086311/items/5672418";

export const metadata: Metadata = {
  title: "설 공진단·경옥고 이벤트 | 전체 가격 안내",
  description,
  alternates: { canonical: "/event/seol" },
  openGraph: {
    title: "설 공진단·경옥고 이벤트 | 안성경희365한의원",
    description,
    url: `${siteUrl}/event/seol`,
    type: "website",
  },
};

const PRICE_SHEETS = [
  {
    id: "discount-20",
    heading: "1박스 20% 할인 전체 가격표",
    src: "/events/seol-price-20-202701.jpg",
    width: 1080,
    height: 1350,
    alt: "설 이벤트 1박스 20% 할인 전체 가격표. 원방공진단 10환 54만4천원·30환 156만원, 사향공진단 10환 36만원·30환 103만2천원, 사향공진단 라이트 10환 25만6천원·30환 72만8천원, 침향공진단 10환 17만6천원·30환 50만4천원, 녹용공진단 10환 16만원·30환 45만6천원, 녹용경옥고 30포 15만6천원, 경옥고 30포 14만원, 녹용관절고 30포 14만4천원.",
  },
  {
    id: "bundle-31",
    heading: "4박스 3+1 세트 25% 할인 전체 가격표",
    src: "/events/seol-price-31-202701.jpg",
    width: 1080,
    height: 1350,
    alt: "설 이벤트 4박스 3+1 세트 25% 할인 전체 가격표. 원방공진단 40환 204만원·120환 585만원, 사향공진단 40환 135만원·120환 387만원, 사향공진단 라이트 40환 96만원·120환 273만원, 침향공진단 40환 66만원·120환 189만원, 녹용공진단 40환 60만원·120환 171만원, 녹용경옥고 120포 58만5천원, 경옥고 120포 52만5천원, 녹용관절고 120포 54만원.",
  },
] as const;

export default function SeolEventPricePage() {
  const isEvent = isEventActive(seolHerbEvent);

  return (
    <main className="bg-white pb-16 pt-3 text-[#111] lg:pt-6">
      <div className="mx-auto w-full max-w-[720px] px-4 sm:px-6">
        <header className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
          <h1 className="text-lg font-bold tracking-tight text-[#111] sm:text-2xl">
            {seolHerbEvent.title}
          </h1>
          {isEvent ? (
            <p className="text-xs font-medium text-[#444] sm:text-sm">
              이벤트 · {seolHerbEvent.periodText}
            </p>
          ) : null}
        </header>

        {isEvent ? (
          <>
            <p className="mb-3 text-xs text-[#5f5f5f]">
              가격표를 누르면 원본 이미지가 새 창으로 열립니다.
            </p>

            <div className="space-y-4 sm:space-y-6">
              {PRICE_SHEETS.map((sheet, index) => (
                <section key={sheet.id} aria-labelledby={`${sheet.id}-heading`}>
                  <h2 id={`${sheet.id}-heading`} className="sr-only">
                    {sheet.heading}
                  </h2>
                  <a
                    href={sheet.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${sheet.heading} 원본 이미지 새 창으로 보기`}
                    className="block overflow-hidden rounded-xl border border-[#ececec] bg-white transition hover:border-[#bbb]"
                  >
                    <Image
                      src={sheet.src}
                      width={sheet.width}
                      height={sheet.height}
                      alt={sheet.alt}
                      sizes="(min-width: 768px) 720px, 100vw"
                      className="h-auto w-full"
                      preload={index === 0}
                    />
                  </a>
                </section>
              ))}
            </div>

            <p className="mt-3 text-xs text-[#555] sm:text-sm">
              3+1은 같은 품목만 · 총명공진단 제외
            </p>
          </>
        ) : (
          <section className="border-y border-[#e5e5e5] py-10 text-center">
            <p className="text-sm text-[#444]">종료된 이벤트입니다.</p>
            <p className="mt-1.5 text-xs text-[#666]">
              공진단·경옥고 처방 및 가격은 전화 또는 네이버 예약으로 문의해 주세요.
            </p>
            <Link
              href="/event"
              className="mt-4 inline-flex min-h-10 items-center justify-center rounded-lg border border-[#111] px-4 py-2 text-xs font-semibold text-[#111] hover:bg-[#f5f5f5] sm:text-sm"
            >
              진행 중 이벤트 보기
            </Link>
          </section>
        )}

        <div className="mt-6 grid grid-cols-2 gap-2.5 text-center text-[13px] font-semibold sm:text-sm">
          <a
            href={siteContact.phoneHref}
            className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-lg border border-[#111] bg-white px-3 py-2.5 text-[#111] hover:bg-[#f5f5f5]"
          >
            전화 {siteContact.phone}
          </a>
          <a
            href={NAVER_BOOKING_HERB_URL}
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
