import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cosmeticBrands, cosmeticRoutine } from "@/lib/cosmetics";
import { siteContact } from "@/lib/site-nav";

const siteUrl = "https://anseong365.com";

export const metadata: Metadata = {
  title: "홈케어 화장품 | 레이시올로지 · 닥터에스떼",
  description:
    "안성경희365한의원에서 시술 뒤 함께 쓰는 홈케어 화장품. 레이시올로지 클렌저·아쿠아·펜타 브라이트닝·레티노맥스·선크림·5:5:5 리페어 크림과 닥터에스떼 시카 펩타 크림·EGF 스팟 리커버리·선 프로텍션 울트라 리페어 (부가세 포함).",
  alternates: { canonical: "/cosmetics" },
  openGraph: {
    title: "홈케어 화장품 | 안성경희365한의원",
    description: "시술 뒤 집에서 이어 가는 홈케어 — 바르는 순서와 제품 안내.",
    url: `${siteUrl}/cosmetics`,
    type: "website",
  },
};

function Routine({ label, en, steps }: { label: string; en: string; steps: string[] }) {
  return (
    <div className="flex flex-col gap-4 border-t border-[#e5e5e5] py-6 sm:flex-row sm:items-center sm:gap-10">
      <div className="w-24 shrink-0">
        <p className="text-[11px] tracking-[0.35em] text-[#8a8a8a]">{en}</p>
        <p className="mt-1 text-[15px] font-semibold text-[#181818]">{label}</p>
      </div>
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] text-[#333]">
        {steps.map((step, i) => (
          <li key={step} className="flex items-center gap-3">
            <span className="flex items-center gap-2">
              <span className="text-[11px] tracking-[0.2em] text-[#9a9a9a]">0{i + 1}</span>
              {step}
            </span>
            {i < steps.length - 1 && (
              <span aria-hidden className="text-[#c4c4c4]">
                —
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function CosmeticsPage() {
  return (
    <main className="bg-white pb-24 pt-8 lg:pt-12">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <nav className="hidden items-center gap-2 py-5 text-xs text-[#5f5f5f] sm:flex">
          <Link href="/" className="transition-colors hover:text-teal-700">
            홈
          </Link>
          <span aria-hidden>›</span>
          <span className="text-[#464646]">홈케어 화장품</span>
        </nav>

        <header className="mx-auto max-w-[640px] py-10 text-center sm:py-16">
          <p className="text-[12px] tracking-[0.6em] text-[#6b6b6b]">HOME CARE</p>
          <h1 className="mt-6 break-keep text-[28px] font-light leading-[1.35] tracking-[-0.01em] text-[#141414] sm:text-[40px]">
            시술이 끝난 뒤,
            <br />
            집에서 이어 가는 관리
          </h1>
          <p className="mt-6 break-keep text-[15px] leading-[1.8] text-[#5a5a5a]">
            안쪽은 시술이, 바깥쪽은 매일 바르는 화장품이 돕습니다.
            <br className="hidden sm:block" /> 원내에서 함께 쓰는 제품을 소개합니다.
          </p>
        </header>

        {cosmeticBrands.map((brand) => (
          <section key={brand.key} id={brand.key} className="scroll-mt-24 pt-14 sm:pt-20">
            <div className="flex flex-col items-center text-center">
              <p className="text-[20px] tracking-[0.55em] text-[#181818] sm:text-[24px]">{brand.brand}</p>
              <p className="mt-3 text-[13px] text-[#7a7a7a]">
                {brand.brandKo} · {brand.intro}
              </p>
            </div>

            <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 sm:mt-14 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8">
              {brand.items.map((item) => (
                <li key={item.slug} id={`${brand.key}-${item.slug}`} className="flex flex-col">
                  <div className="relative aspect-square overflow-hidden bg-[#fafafa]">
                    <Image
                      src={item.image}
                      alt={`${brand.brandKo} ${item.name}`}
                      fill
                      sizes="(min-width: 1024px) 380px, 50vw"
                      className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-5 flex flex-1 flex-col">
                    <p className="text-[10px] tracking-[0.3em] text-[#9a9a9a] sm:text-[11px]">{item.nameEn.toUpperCase()}</p>
                    <h2 className="mt-2 break-keep text-[15px] font-semibold text-[#181818] sm:text-[17px]">
                      {item.name}
                      {item.volume && <span className="ml-1.5 text-[12px] font-normal text-[#8a8a8a]">{item.volume}</span>}
                    </h2>
                    <p className="mt-3 break-keep text-[14px] font-medium text-[#2b2b2b] sm:text-[15px]">{item.headline}</p>
                    <ul className="mt-2 space-y-1 break-keep text-[12.5px] leading-[1.65] text-[#5f5f5f] sm:text-[13.5px]">
                      {item.lines.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <span className="border border-[#d8d8d8] px-2 py-0.5 text-[11px] text-[#555]">{item.when}</span>
                      {item.tags?.map((tag) => (
                        <span key={tag} className="bg-[#f2f2f2] px-2 py-0.5 text-[11px] text-[#555]">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="mt-auto pt-4 text-[15px] font-semibold tracking-[0.02em] text-[#181818] sm:text-[16px]">
                      {item.price}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="mx-auto mt-24 max-w-[880px]">
          <p className="text-center text-[12px] tracking-[0.6em] text-[#6b6b6b]">ROUTINE</p>
          <h2 className="mt-4 text-center text-[22px] font-light text-[#141414] sm:text-[28px]">바르는 순서</h2>
          <div className="mt-10 border-b border-[#e5e5e5]">
            <Routine label="아침" en="AM" steps={cosmeticRoutine.am} />
            <Routine label="저녁" en="PM" steps={cosmeticRoutine.pm} />
          </div>
          <ul className="mt-6 space-y-1.5 break-keep text-[13px] leading-[1.7] text-[#5f5f5f]">
            <li>· 세럼은 1펌프, 앞 단계가 스며든 뒤 다음 단계 · 있는 제품만 순서대로</li>
            <li>· 시술 직후에는 원장님 안내가 먼저입니다. 진물·딱지 부위에는 바르지 마세요</li>
            <li>· 새 제품은 한 번에 하나씩 더해 보시고, 따갑거나 붉어지면 멈추고 한의원에 알려 주세요</li>
            <li>· 표시 가격은 정가(부가세 포함)입니다. 개인에 따라 차이가 있을 수 있어요</li>
          </ul>
        </section>

        <div className="mt-16 flex flex-col items-center gap-3 text-center">
          <p className="text-[14px] text-[#454545]">제품 상담은 내원 시 데스크에 물어보세요</p>
          <a
            href={siteContact.phoneHref}
            className="border border-[#181818] px-8 py-3 text-[13px] tracking-[0.15em] text-[#181818] transition-colors hover:bg-[#181818] hover:text-white"
          >
            {siteContact.phone}
          </a>
        </div>
      </div>
    </main>
  );
}
