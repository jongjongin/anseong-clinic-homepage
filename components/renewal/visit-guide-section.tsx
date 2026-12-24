import Link from "next/link";

const NAVER_BOOKING_ITEM_BASE =
  "https://m.booking.naver.com/booking/13/bizes/1086311/items";

type VisitGuideItem = {
  itemId: string;
  productName: string;
  label: string;
  question: string;
  guide: string;
  defaultOpen?: boolean;
};

export const VISIT_GUIDE_ITEMS: readonly VisitGuideItem[] = [
  {
    itemId: "6294075",
    productName: "교통사고(자동차보험) / 산재(산업재해)",
    label: "교통사고",
    question: "주말 예약은 어떻게 하나요?",
    guide:
      "아래 예약 버튼에서 토요일이나 일요일의 가능한 시간을 선택해 주세요. 보험사 접수번호가 있으면 방문할 때 접수 데스크에 알려 주세요. 자동차보험으로 진료받으실 경우 데스크에서 보험사의 지급보증 여부를 확인합니다.",
    defaultOpen: true,
  },
  {
    itemId: "5672408",
    productName: "진료 및 치료",
    label: "목·허리 통증",
    question: "무엇을 말씀드리면 되나요?",
    guide:
      "통증이 시작된 시점과 특히 불편한 동작을 알려 주세요. 예를 들어 “어제부터 의자에서 일어날 때 허리가 아파요”처럼 말씀하시면 됩니다.",
  },
  {
    itemId: "6294181",
    productName: "추나요법",
    label: "추나요법",
    question: "먼저 상담할 수 있나요?",
    guide:
      "아픈 부위와 기존 수술 이력을 알려주시면 진료 상담 후 추나요법 진행이 적합한지 판단해 드립니다.",
  },
  {
    itemId: "5672418",
    productName: "한약 상담",
    label: "한약 상담",
    question: "무엇을 준비해 가면 좋을까요?",
    guide:
      "복용 중인 약이 있다면 이름을 메모해 오세요. 이름이 기억나지 않으면 약 봉투를 찍어 오셔도 됩니다.",
  },
  {
    itemId: "5672426",
    productName: "다이어트 및 인바디관리",
    label: "다이어트",
    question: "상담 전 무엇을 정리할까요?",
    guide:
      "최근 몇 달 동안 체중이 얼마나 변했는지 알려 주세요. 복용 중인 약이 있다면 이름도 함께 메모해 오세요.",
  },
  {
    itemId: "7758469",
    productName: "피부/미용",
    label: "피부·미용",
    question: "상담만 받아도 되나요?",
    guide:
      "시술을 미리 정하지 않으셔도 괜찮습니다. 고민되는 부위를 말씀해 주시면 상태를 살펴본 뒤 상담을 안내합니다.",
  },
  {
    itemId: "6294071",
    productName: "산업재해(산재)진료",
    label: "산재 진료",
    question: "무엇을 준비해야 하나요?",
    guide:
      "업무 중 사고 경위를 정리해 오시면 상담에 도움이 됩니다. 필요한 서류는 상황에 따라 다를 수 있으니 내원 전 전화로 문의해 주세요.",
  },
];

export function VisitSummary() {
  return (
    <p className="mt-3 break-keep text-sm leading-6 text-stone-700 sm:text-base">
      예약 환자를 우선 안내합니다. 네이버 예약에서 날짜와 시간을 선택한 뒤
      예약 확정 문자를 확인해 주세요.
    </p>
  );
}

export function VisitAnswer({ item }: { item: VisitGuideItem }) {
  return (
    <>
      <p className="break-keep leading-7 text-stone-700">{item.guide}</p>
      <a
        href={`${NAVER_BOOKING_ITEM_BASE}/${item.itemId}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-700"
      >
        {item.productName} 네이버 예약
      </a>
    </>
  );
}

export function VisitContact() {
  return (
    <div className="flex flex-wrap gap-x-5 py-3 text-sm font-semibold underline underline-offset-4">
      <a className="py-3" href="tel:031-8057-0750">전화 문의 031-8057-0750</a>
      <Link className="py-3" href="/#hours">주차·오시는 길</Link>
    </div>
  );
}

export default function VisitGuideSection() {
  return (
    <section
      id="visit-guide"
      aria-labelledby="visit-guide-heading"
      className="w-full border-t border-stone-200 bg-[#FAF9F6] py-14 text-stone-900"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 id="visit-guide-heading" className="gb-font text-2xl font-bold sm:text-3xl">
          처음 방문하시나요?
        </h2>
        <Link href="/visit" className="inline-block py-3 font-semibold underline underline-offset-4">
          첫 방문 안내 한눈에 보기
        </Link>
        <VisitSummary />
        <div className="mt-6 divide-y divide-stone-300 border-y border-stone-300">
          {VISIT_GUIDE_ITEMS.map((item) => (
            <details key={item.itemId} open={item.defaultOpen} className="group">
              <summary className="flex cursor-pointer list-none items-center gap-2 py-4 text-sm tracking-tight sm:gap-4 sm:text-base [&::-webkit-details-marker]:hidden">
                <span className="w-20 shrink-0 font-semibold sm:w-28">{item.label}</span>
                <span className="min-w-0 flex-1 break-keep">{item.question}</span>
                <span aria-hidden="true" className="group-open:rotate-45">＋</span>
              </summary>
              <div className="pb-5 text-sm sm:text-base">
                <VisitAnswer item={item} />
              </div>
            </details>
          ))}
        </div>
        <VisitContact />
      </div>
    </section>
  );
}
