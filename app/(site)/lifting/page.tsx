import type { Metadata } from "next";
import Link from "next/link";
import ReserveCtaButton from "@/components/site/reserve-cta-button";
import { isEventActive } from "@/lib/event-time";
import { liftingEvent } from "@/lib/events";
import { siteContact } from "@/lib/site-nav";

export const revalidate = 3600;

const siteUrl = "https://anseong365.com";
const description = "볼링크·슈링크·볼뉴머 리프팅 샷별 가격 안내(부가세 포함).";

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

  return (
    <main className="bg-white pb-24 pt-8 text-[#181818] lg:pt-12">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <nav className="hidden items-center gap-2 py-5 text-xs text-[#5f5f5f] sm:flex">
          <Link href="/" className="hover:text-teal-700">홈</Link>
          <span aria-hidden>›</span>
          <Link href="/menu" className="hover:text-teal-700">시술메뉴</Link>
          <span aria-hidden>›</span>
          리프팅
        </nav>
        <header className="mx-auto max-w-[640px] py-10 text-center sm:py-16">
          <p className="text-xs tracking-[0.5em] text-[#6b6b6b]">LIFTING</p>
          <h1 className="mt-6 text-[28px] font-light text-[#141414] sm:text-[40px]">리프팅</h1>
          {isEvent && (
            <p className="mt-5 text-sm font-semibold text-teal-700">
              {liftingEvent.title} · {liftingEvent.periodText}
            </p>
          )}
        </header>

        <div className="mx-auto max-w-[880px]">
          <section className="mb-12">
            <h2 className="text-[22px] font-light sm:text-[28px]">리프팅 가격표</h2>
            <p className="mt-2 text-xs leading-5 text-[#5f5f5f]">
              {isEvent && (
                <>
                  이벤트가 적용 기간 · {liftingEvent.periodText}
                  <br />
                </>
              )}
              원 · {liftingEvent.footnote}
            </p>
            <table
              aria-label="리프팅 가격표"
              className="mt-4 w-full table-fixed border-t border-[#181818] text-right text-xs tabular-nums sm:text-base"
            >
              <thead className="text-[#5f5f5f]">
                <tr>
                  <th className={`${isEvent ? "w-[36%]" : "w-[48%]"} py-3 pr-1.5 text-left`}>시술</th>
                  <th className={`${isEvent ? "w-[20%]" : "w-[26%]"} whitespace-nowrap px-1 py-3 sm:px-2`}>샷</th>
                  <th className={`${isEvent ? "w-[22%]" : "w-[26%]"} whitespace-nowrap px-1.5 py-3 sm:px-3`}>정가</th>
                  {isEvent && (
                    <th className="w-[22%] whitespace-nowrap px-1.5 py-3 text-teal-700 sm:px-3">이벤트가</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {liftingEvent.offers.map((offer) => (
                  <tr key={offer.slug} className="border-y border-[#e5e5e5]">
                    <th scope="row" className="break-keep py-4 pr-1.5 text-left font-medium leading-relaxed">
                      {offer.name.split(/(?=\()/).map((part) => (
                        <span key={part} className="block sm:inline">
                          {part}
                        </span>
                      ))}
                    </th>
                    <td className="whitespace-nowrap px-1 py-4 sm:px-2">{offer.optionLabel}</td>
                    <td className="whitespace-nowrap px-1.5 py-4 sm:px-3">
                      {(offer.original ?? offer.price).toLocaleString("ko-KR")}
                    </td>
                    {isEvent && (
                      <td className="whitespace-nowrap bg-teal-50 px-1.5 py-4 font-semibold text-teal-800 sm:px-3">
                        {offer.price.toLocaleString("ko-KR")}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <ul className="-mt-6 space-y-1 break-keep text-sm leading-7 text-[#454545]">
            <li>효과와 유지 기간은 개인차가 있습니다.</li>
            <li>시술 후 붉어짐·부기 등이 생길 수 있어 상담 후 진행합니다.</li>
          </ul>

          <div className="my-12 flex flex-wrap justify-center gap-3 text-sm">
            <ReserveCtaButton className="bg-[#181818] px-6 py-3 text-white hover:bg-teal-700">
              상담 예약
            </ReserveCtaButton>
            <a href={siteContact.phoneHref} className="border border-[#181818] px-5 py-3 hover:text-teal-700">
              {siteContact.phone}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
