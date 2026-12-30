import type { Metadata } from "next";
import Link from "next/link";
import { hairRemovalGuide } from "@/app/(site)/warning/data";
import ReserveCtaButton from "@/components/site/reserve-cta-button";
import { laserHairRemovalEvent } from "@/lib/events";
import { hairRemovalPrices } from "@/lib/hair-removal";
import { siteContact } from "@/lib/site-nav";

const siteUrl = "https://anseong365.com";
const description = "남녀 부위별 레이저 제모 1회·1년권 가격과 마취·진정 비용, 시술 전후 주의사항을 확인하세요.";

export const metadata: Metadata = {
  title: "레이저 제모 | 부위별 가격 및 시술 안내",
  description,
  alternates: { canonical: "/hair-removal" },
  openGraph: {
    title: "레이저 제모 | 안성경희365한의원",
    description,
    url: `${siteUrl}/hair-removal`,
    type: "website",
  },
};

export default function HairRemovalPage() {
  return (
    <main className="bg-white pb-24 pt-8 text-[#181818] lg:pt-12">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <nav className="hidden items-center gap-2 py-5 text-xs text-[#5f5f5f] sm:flex">
          <Link href="/" className="hover:text-teal-700">홈</Link>
          <span aria-hidden>›</span>
          <Link href="/menu" className="hover:text-teal-700">시술메뉴</Link>
          <span aria-hidden>›</span>
          레이저 제모
        </nav>
        <header className="mx-auto max-w-[640px] py-10 text-center sm:py-16">
          <p className="text-xs tracking-[0.5em] text-[#6b6b6b]">LASER HAIR REMOVAL</p>
          <h1 className="mt-6 text-[28px] font-light text-[#141414] sm:text-[40px]">{hairRemovalGuide.title}</h1>
          <p className="mt-5 text-sm font-semibold text-teal-700">1년권 이벤트 · {laserHairRemovalEvent.periodText}</p>
          <p className="mt-3 break-keep text-sm leading-7 text-[#454545]">
            결제일부터 1년 동안 4주 이상 간격으로 최대 13회까지 받으실 수 있습니다. 방문 1회에 부위당 1회 시술합니다.
          </p>
          <a href="#warning" className="mt-5 inline-block border-b text-sm hover:text-teal-700">제모 전·후 주의사항 ↓</a>
        </header>

        <div className="mx-auto max-w-[880px]">
          {Object.entries(hairRemovalPrices).map(([group, rows]) => {
            const hasEvent = rows.some((row) => row[3] !== undefined);
            return (
              <section key={group} className="mb-12">
                <h2 className="text-[22px] font-light sm:text-[28px]">{group}</h2>
                <p className="mt-2 text-xs leading-5 text-[#5f5f5f]">
                  {hasEvent ? `1년권 이벤트가 적용 기간 · ${laserHairRemovalEvent.periodText}` : "이벤트 할인 제외"}
                  <br />원 · 부가세 포함
                </p>
                <table aria-label={group + " 가격표"} className="mt-4 w-full table-fixed border-t border-[#181818] text-right text-xs tabular-nums sm:text-base">
                  <thead className="text-[#5f5f5f]">
                    <tr>
                      <th className="w-[34%] py-3 text-left">{group === "마취·진정" ? "선택 사항" : "부위"}</th>
                      <th>1회</th>
                      <th>1년권 정가</th>
                      {hasEvent && <th className="text-teal-700">이벤트가</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map(([name, single, annual, event]) => {
                      const pending = name === "비키니" || name === "여 브라질리언(항문 포함)";
                      return (
                        <tr key={name} className={`border-y border-[#e5e5e5]${pending ? " text-gray-500" : ""}`}>
                          <th scope="row" className="break-keep py-4 pr-1 text-left font-medium leading-relaxed">
                            {name.replace(/^[남여] /, "").split(/(?=\()/).map((part) => <span key={part} className="block sm:inline">{part}</span>)}
                            {pending && " (준비중)"}
                          </th>
                          {pending ? (
                            <td colSpan={hasEvent ? 3 : 2} className="text-center">준비중</td>
                          ) : (
                            <>
                              <td>{single.toLocaleString("ko-KR")}</td>
                              <td>{annual.toLocaleString("ko-KR")}</td>
                              {hasEvent && <td className="bg-teal-50 font-semibold text-teal-800">{event?.toLocaleString("ko-KR") ?? "–"}</td>}
                            </>
                          )}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </section>
            );
          })}
          <p className="-mt-6 break-keep text-sm leading-7 text-[#454545]">
            마취·진정은 제모 당일 선택할 수 있습니다. 중도 해지 환불은 사용한 회차를 1회 정가로 차감하고 위약금 10%를 뺀 뒤 돌려 드립니다.
          </p>
          <div className="my-12 flex flex-wrap justify-center gap-3 text-sm">
            <ReserveCtaButton className="bg-[#181818] px-6 py-3 text-white hover:bg-teal-700">상담 예약</ReserveCtaButton>
            <a href={siteContact.phoneHref} className="border border-[#181818] px-5 py-3 hover:text-teal-700">{siteContact.phone}</a>
          </div>
          <section id="warning" className="scroll-mt-28 break-keep">
            <h2 className="mb-8 text-center text-[22px] font-light sm:text-[28px]">제모 전·후 주의사항</h2>
            {hairRemovalGuide.sections.map(({ title, items, tone }) => (
              <div key={title} className="border-t border-[#e5e5e5] py-6">
                <h3 className={tone === "urgent" ? "font-semibold text-rose-800" : "font-semibold"}>{title}</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#454545]">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </section>
        </div>
      </div>
    </main>
  );
}
