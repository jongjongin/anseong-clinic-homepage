/**
 * 기간 한정 이벤트 — 홈 팝업·이벤트 띠·시술 상세 카드·자가 감별 결과에 쓴다.
 * 시술 이름·정가는 원장 가격표(lib/menu-items.ts)에서 가져오고,
 * 이벤트가는 원장이 확정한 값만 적는다(출처를 주석으로 남길 것).
 * 기간이 지나면 화면에서 자동으로 사라진다(서버는 1시간마다 다시 그리고, 브라우저도 시각을 확인).
 */
import { isEventActive, type EventOffer, type SiteEvent } from "@/lib/event-time";
import { hairRemovalPrices } from "@/lib/hair-removal";
import {
  getMenuItem,
  hairRemovalEventPeriod,
  liftingEventPeriod,
  liftingPrices,
} from "@/lib/menu-items";

export type { EventOffer, SiteEvent };

const stripPrefix = (title: string) => title.replace(/^\[[^\]]*\]\s*/, "");

/** 가격표의 시술·옵션에 이벤트가를 붙인다. 할인율은 가격표 정가(original) 기준. */
function offer(slug: string, optionLabel: string, price: number, note?: string): EventOffer {
  const item = getMenuItem(slug);
  const option = item?.options.find((candidate) => candidate.label === optionLabel);

  if (!item || !option) {
    throw new Error(`이벤트 시술을 가격표에서 찾을 수 없습니다: ${slug} / ${optionLabel}`);
  }

  const original = option.original ?? option.price;

  return {
    slug,
    name: stripPrefix(item.title),
    optionLabel,
    price,
    original,
    discount: original && original > price ? Math.round((1 - price / original) * 100) : undefined,
    note,
  };
}

/**
 * 가을 피부 이벤트 — 2026.9.1 ~ 10.31
 * 이벤트가는 원장이 10/16 보낸 단체 문자(제목 「공진단 기미토닝 이벤트 마감」) 그대로:
 * 듀얼토닝 10회 490,000원(스킨부스터 1회) · 라라필+물방울초음파 3회 199,000원.
 */
export const autumnSkinEvent: SiteEvent = {
  id: "autumn-skin-202610",
  title: "가을 피부 이벤트",
  subtitle: "기미엔 듀얼토닝 · 피부결엔 라라필",
  startsAt: "2026-09-01T00:00:00+09:00",
  endsAt: "2026-10-31T23:59:59+09:00",
  periodText: "10월 31일(토)까지",
  href: "/menu",
  offers: [offer("dual-toning", "10회", 490000, "스킨부스터 1회 포함"), offer("lala-peel", "+물방울 3회", 199000)],
  footnote: "부가세 포함 · 듀얼토닝은 매회 물방울초음파 6분 + 팩 마무리",
  inquiry: "가을 피부 이벤트(듀얼토닝·라라필) 상담을 원합니다.",
};

/**
 * 연말 토닝 세트 2026.12.14~12.31.
 * 가격·구성은 원장이 발송한 단체 문자(20261217)와 원내 게시 포스터(20261223) 기준.
 * 화장품 정가에는 토닝이 없어 할인율은 넣지 않는다.
 */
export const ratiologyToningKitEvent: SiteEvent = {
  id: "ratiology-toning-kit-202612",
  brand: "RATIOLOGY",
  title: "연말 토닝 세트",
  subtitle: "처음 시작하시는 분도, 받고 계신 분도",
  startsAt: "2026-12-14T00:00:00+09:00",
  endsAt: "2026-12-31T23:59:59+09:00",
  periodText: "12월 31일(목)까지",
  href: "/menu",
  offers: [
    {
      slug: "ratiology-kit-a",
      name: "토닝 1회 + 브라이트닝 세트",
      optionLabel: "",
      price: 69300,
      note: "펜타 브라이트닝 세럼 + 선크림",
      href: "/cosmetics",
      photos: [
        { src: "/cosmetics/ratiology-penta.jpg", alt: "펜타 브라이트닝 세럼" },
        { src: "/cosmetics/ratiology-sun.jpg", alt: "선크림" },
      ],
    },
    {
      slug: "ratiology-kit-b",
      name: "토닝 2회 + 마스터 세트",
      optionLabel: "",
      price: 178200,
      note: "레이시올로지 화장품 전 제품 6종",
      href: "/cosmetics",
      photos: [
        { src: "/cosmetics/ratiology-penta.jpg", alt: "펜타 브라이트닝 세럼" },
        { src: "/cosmetics/ratiology-sun.jpg", alt: "선크림" },
        { src: "/cosmetics/ratiology-555.jpg", alt: "555 리페어 크림" },
        { src: "/cosmetics/ratiology-aqua.jpg", alt: "아쿠아 익스프레스 세럼" },
        { src: "/cosmetics/ratiology-retino.jpg", alt: "레티노맥스 세럼" },
        { src: "/cosmetics/ratiology-cleanser.jpg", alt: "버블 클렌저" },
      ],
    },
  ],
  footnote: "브라이트닝 = 펜타 브라이트닝 세럼 + 선크림 · 마스터 = 화장품 전 제품 6종 · 부가세 포함",
  inquiry: "토닝 + 레이시올로지 세트 상담을 원합니다.",
  poster: {
    src: "/events/ratiology-toning-set-202612.png",
    width: 893,
    height: 1175,
    alt: "토닝 + 레이시올로지 화장품 세트 이벤트, 12월 14일~31일. 토닝 1회 + 브라이트닝 세트 69,300원, 토닝 2회 + 마스터 세트 178,200원. 토닝을 처음 시작하시는 분도, 받고 계신 분도 참여 가능.",
  },
};

// .prices.txt의 1년권 정가와 이벤트가를 안내 페이지·시술메뉴와 공유한다.
const featuredAreas = new Map<string, string>([
  ["남 얼굴 전체", "men-face"],
  ["여 얼굴(이마 제외)", "women-face"],
  ["여 겨드랑이", "women-underarms"],
  ["남 겨드랑이", "men-underarms"],
  ["남 브라질리언(항문 포함)", "men-brazilian"],
]);

export const laserHairRemovalEvent: SiteEvent = {
  id: "laser-hair-removal-202701",
  title: "레이저 제모 이벤트",
  subtitle: "부위별 1년권 · 4주 간격",
  // 화면에는 12/30부터 보이고(12/31 안내 문자), 이벤트 적용 기간은 periodText 그대로.
  startsAt: hairRemovalEventPeriod.startsAt,
  endsAt: hairRemovalEventPeriod.endsAt,
  periodText: hairRemovalEventPeriod.periodText,
  href: "/hair-removal",
  offers: Object.values(hairRemovalPrices).flat().flatMap(([name, , original, price]) => {
    const area = featuredAreas.get(name);
    if (!area || price === undefined) return [];
    return [
      {
        slug: `hair-removal-${area}`,
        name,
        optionLabel: "1년권",
        original,
        price,
        href: "/hair-removal",
      },
    ];
  }),
  footnote: "4주 간격 · 부위당 1회 · 부가세 포함",
  inquiry: "레이저 제모 이벤트 상담을 원합니다.",
  poster: {
    src: "/events/laser-hair-removal-202701-v2.png",
    width: 1157,
    height: 1638,
    alt: "레이저 제모 이벤트 2027년 1월 1일~2월 28일. 부위별 1년권 4주 간격. 남성 얼굴 390,000원, 인중·턱끝 116,000원, 겨드랑이 107,000원. 여성 겨드랑이 80,000원, 얼굴 290,000원, 다리 전체 530,000원.",
  },
};

const liftingEventOrder: (keyof typeof liftingPrices)[] = ["volink", "shurink", "volnewmer"];

export const liftingEvent: SiteEvent = {
  id: "lifting-202701",
  title: "리프팅 이벤트",
  subtitle: "볼링크 · 슈링크 · 볼뉴머",
  startsAt: liftingEventPeriod.startsAt,
  endsAt: liftingEventPeriod.endsAt,
  periodText: liftingEventPeriod.periodText,
  href: "/lifting",
  offers: liftingEventOrder.flatMap((slug) => {
    const item = getMenuItem(slug);
    if (!item) {
      throw new Error(`리프팅 시술을 가격표에서 찾을 수 없습니다: ${slug}`);
    }
    const name = stripPrefix(item.title);
    return liftingPrices[slug].map(({ label, price: original, eventPrice: price }) => ({
      slug: `lifting-${slug}-${label.replace(/[^0-9]/g, "")}`,
      name,
      optionLabel: label,
      price,
      original,
      discount: Math.round((1 - price / original) * 100),
      href: "/lifting",
    }));
  }),
  footnote: "부가세 포함",
  inquiry: "리프팅 이벤트 상담을 원합니다.",
  poster: {
    src: "/events/lifting-202701-v3.png",
    width: 1080,
    height: 2052,
    alt: "리프팅 이벤트 2027년 1월 1일~2월 28일. 볼링크(볼뉴머+슈링크 각각) 300샷 420,000원(정가 490,000원)·600샷 750,000원(정가 850,000원), 슈링크 300샷 99,000원(정가 149,000원)·600샷 169,000원(정가 249,000원), 볼뉴머 300샷 350,000원(정가 390,000원)·600샷 620,000원(정가 690,000원). 부가세 포함.",
  },
};

export const seolHerbProducts = [
  { category: "공진단 5종", items: ["원방", "사향", "사향 라이트", "침향", "녹용"] },
  { category: "경옥고 2종", items: ["녹용경옥고", "경옥고"] },
  { category: "녹용관절고", items: [] },
] as const;

export const seolHerbEvent: SiteEvent = {
  id: "seol-herb-202701",
  title: "설 공진단·경옥고 이벤트",
  subtitle: "공진단 5종 · 경옥고 2종 · 녹용관절고",
  startsAt: "2026-12-31T00:00:00+09:00",
  endsAt: "2027-02-28T23:59:59+09:00",
  periodText: "2027년 1월 1일 ~ 2월 28일",
  href: "/event#seol",
  offers: [
    {
      slug: "seol-herb-1box",
      name: "1박스",
      optionLabel: "",
      discount: 20,
      note: "공진단 5종 · 경옥고 2종 · 녹용관절고",
      href: "/event#seol",
    },
    {
      slug: "seol-herb-4box",
      name: "4박스(3+1)",
      optionLabel: "",
      discount: 25,
      priceLabel: "최대 25% 할인",
      note: "같은 품목만 · 총명공진단 제외",
      href: "/event#seol",
    },
  ],
  footnote: "3+1은 같은 품목만, 총명공진단 제외",
  inquiry: "설 공진단·경옥고 이벤트 상담을 원합니다.",
  poster: {
    src: "/events/seol-herb-202701.png",
    width: 1080,
    height: 1460,
    alt: "설 공진단·경옥고 이벤트 2027년 1월 1일~2월 28일. 1박스 20% 할인, 4박스(3+1) 최대 25% 할인. 공진단 5종(원방·사향·사향 라이트·침향·녹용), 경옥고 2종(녹용경옥고·경옥고), 녹용관절고. 3+1은 같은 품목만, 총명공진단 제외.",
  },
};

export const siteEvents: SiteEvent[] = [
  autumnSkinEvent,
  laserHairRemovalEvent,
  liftingEvent,
  seolHerbEvent,
  ratiologyToningKitEvent,
];

/** 지금 진행 중인 모든 이벤트 (순서대로) */
export function getActiveEvents(now: number = Date.now()) {
  return siteEvents.filter((event) => isEventActive(event, now));
}

/** 지금 진행 중인 첫 이벤트 (없으면 null) */
export function getActiveEvent(now: number = Date.now()) {
  return siteEvents.find((event) => isEventActive(event, now)) ?? null;
}

/** 이 시술 상세 페이지가 진행 중 이벤트에 들어 있으면 그 이벤트를 돌려준다 */
export function getActiveEventForMenu(slug: string, now: number = Date.now()) {
  return siteEvents.find((event) => isEventActive(event, now) && event.offers.some((o) => o.slug === slug)) ?? null;
}
