/**
 * 피부 미용 가격표 — 환자용 「상담 안내」(2026.08) 최종본 기준.
 * 부가세 포함 금액 · 병변 상태에 따라 비용이 달라질 수 있음.
 */
import { formatWon, getResolvedMenuItem, menuCategories } from "@/lib/menu-items";

export type BeautyPriceItem = {
  name: string;
  note?: string;
  prices: { label: string; price: string; original?: string }[];
};

export type BeautyMenuCategory = {
  key: string;
  title: string;
  subtitle: string;
  hashtags: string[];
  items: BeautyPriceItem[];
  footnotes?: string[];
};

export const beautyMenuUpdated = "2026.08";

function priceItemFromMenu(
  slug: string,
  now: number,
  name?: string,
  labels?: string[],
): BeautyPriceItem {
  const item = getResolvedMenuItem(slug, now);
  if (!item) throw new Error(`시술 누락: ${slug}`);
  const matched = labels
    ? item.options.filter((option) => labels.includes(option.label))
    : item.options;
  return {
    name: name ?? item.title,
    prices: matched
      .filter((option): option is typeof option & { price: number } => typeof option.price === "number")
      .map((option) => ({
        label: option.label.replace(/ 1년권$/, ""),
        price: formatWon(option.price),
        ...(option.original ? { original: formatWon(option.original) } : {}),
      })),
  };
}

function buildDynamicCategories(now: number): BeautyMenuCategory[] {
  return [
    {
      key: "lifting",
      title: "리프팅",
      subtitle: "슈링크 · 볼뉴머 · 볼링크",
      hashtags: ["#슈링크", "#볼뉴머", "#볼링크"],
      items: [
        priceItemFromMenu("shurink", now),
        priceItemFromMenu("volnewmer", now),
        priceItemFromMenu("volink", now),
      ],
    },
    {
      key: "hair",
      title: "제모",
      subtitle: "남성 · 여성 부위별 1년권 · 4주 간격",
      hashtags: ["#남성제모", "#여성제모", "#수염제모", "#겨드랑이제모"],
      items: [
        priceItemFromMenu("hair-removal-men", now, "남성 1년권", [
          "얼굴 전체 1년권",
          "인중·턱끝 1년권",
          "겨드랑이 1년권",
        ]),
        priceItemFromMenu("hair-removal-women", now, "여성 1년권", [
          "얼굴(이마 제외) 1년권",
          "겨드랑이 1년권",
          "인중 1년권",
        ]),
      ],
      footnotes: ["4주 간격 · 다른 부위와 1회 가격은 자세히 보기"],
    },
  ];
}

const staticBeautyMenuCategories: BeautyMenuCategory[] = [
  {
    key: "toning",
    title: "색소 · 미백",
    subtitle: "기미 · 잡티 · 주근깨 · 흑자",
    hashtags: ["#기미", "#잡티", "#주근깨", "#흑자", "#칙칙한톤"],
    items: [
      {
        name: "듀얼토닝",
        note: "10회권은 4회차에 흑자 제거 서비스",
        prices: [
          { label: "1회", price: "89,000원" },
          { label: "10회", price: "590,000원", original: "890,000원" },
          { label: "20회", price: "1,090,000원", original: "1,780,000원" },
        ],
      },
      {
        name: "레이저토닝",
        prices: [
          { label: "1회", price: "65,000원" },
          { label: "10회", price: "490,000원", original: "650,000원" },
        ],
      },
      {
        name: "제네시스",
        prices: [
          { label: "1회", price: "69,000원" },
          { label: "10회", price: "520,000원", original: "690,000원" },
        ],
      },
    ],
    footnotes: ["매회 물방울초음파 6분 + 팩 마무리 포함"],
  },
  {
    key: "co2",
    title: "점 · 쥐젖 · 사마귀 · 검버섯",
    subtitle: "CO2 레이저 · 부위권 개수 무제한 · 리터치 1회 무료",
    hashtags: ["#점", "#쥐젖", "#편평사마귀", "#한관종", "#검버섯"],
    items: [
      {
        name: "점 · 쥐젖 · 사마귀 · 한관종 (부위별)",
        note: "개수 무제한 · 리터치 1회 무료 · 2회차부터 반값",
        prices: [
          { label: "얼굴 전체", price: "220,000원" },
          { label: "목만", price: "220,000원" },
          { label: "얼굴 + 목", price: "330,000원" },
          { label: "겨드랑이", price: "220,000원" },
          { label: "가슴~골반", price: "440,000원" },
          { label: "등~허리", price: "440,000원" },
        ],
      },
      {
        name: "검버섯 (크기별)",
        prices: [
          { label: "5mm 이하 · 개당", price: "13,000원" },
          { label: "5mm~1cm · 개당", price: "29,000원" },
          { label: "1cm 이상 · 개당", price: "49,000원" },
          { label: "얼굴 전체", price: "330,000원" },
        ],
      },
    ],
  },
  {
    key: "pore",
    title: "모공 · 여드름 · 속건조",
    subtitle: "골드 PTT · 라라필 · 물방울초음파",
    hashtags: ["#모공", "#여드름", "#피지", "#속건조", "#홍조"],
    items: [
      {
        name: "골드 PTT",
        prices: [
          { label: "1회", price: "190,000원" },
          { label: "3회", price: "490,000원", original: "570,000원" },
        ],
      },
      {
        name: "라라필",
        prices: [
          { label: "1회", price: "65,000원" },
          { label: "3회", price: "180,000원", original: "195,000원" },
          { label: "+물방울 1회", price: "89,000원" },
          { label: "+물방울 3회", price: "249,000원", original: "267,000원" },
        ],
      },
      {
        name: "물방울초음파",
        prices: [
          { label: "1회", price: "35,000원" },
          { label: "5회", price: "175,000원" },
          { label: "10회", price: "290,000원", original: "350,000원" },
        ],
      },
      {
        name: "크라이오",
        prices: [{ label: "1회", price: "29,000원" }],
      },
    ],
  },
  {
    key: "booster",
    title: "스킨부스터",
    subtitle: "에끌라페 · 미주안 · 셀엑소좀",
    hashtags: ["#속건조", "#잔주름", "#탄력", "#재생", "#모공"],
    items: [
      {
        name: "에끌라페 · 연아",
        prices: [
          { label: "1회", price: "89,000원" },
          { label: "4회", price: "290,000원", original: "356,000원" },
          { label: "10회", price: "700,000원", original: "890,000원" },
        ],
      },
      {
        name: "미주안",
        prices: [
          { label: "1회", price: "165,000원" },
          { label: "10회", price: "1,250,000원", original: "1,650,000원" },
        ],
      },
      {
        name: "셀엑소좀",
        prices: [
          { label: "1회", price: "220,000원" },
          { label: "3회", price: "590,000원", original: "660,000원" },
        ],
      },
      {
        name: "믹스 패키지",
        prices: [
          { label: "미주안 1 + 에끌라페 3", price: "349,000원", original: "432,000원" },
          { label: "셀엑소좀 1 + 미주안 3", price: "590,000원", original: "715,000원" },
        ],
      },
    ],
  },
  {
    key: "program",
    title: "12주 프로그램",
    subtitle: "주 1회 · 12주 · 단품보다 최대 38% 절감",
    hashtags: ["#미백", "#재생탄력", "#주1회"],
    items: [
      {
        name: "12주 미백",
        note: "듀얼토닝 10 + 라라필 2 · 4회차 흑자 서비스",
        prices: [
          { label: "베이직", price: "650,000원", original: "1,020,000원" },
          { label: "스탠다드 (+에끌라페 4회)", price: "850,000원", original: "1,376,000원" },
          { label: "프리미엄 (+미주안 4회)", price: "1,150,000원", original: "1,680,000원" },
        ],
      },
      {
        name: "12주 재생 · 탄력",
        note: "라라필 3 + 듀얼토닝 4 + 물방울 5",
        prices: [
          { label: "베이직", price: "590,000원", original: "726,000원" },
          { label: "스탠다드 (+에끌라페 4회)", price: "790,000원", original: "1,082,000원" },
          { label: "프리미엄 (+미주안 4회)", price: "1,090,000원", original: "1,386,000원" },
        ],
      },
    ],
    footnotes: ["유효기간 6개월 · 6회차에 원장 사진 비교 중간 평가"],
  },
  {
    key: "tattoo",
    title: "문신 · 반영구 제거",
    subtitle: "눈썹 · 아이라인 · 소형 문신 · 4주 간격 5회",
    hashtags: ["#눈썹문신", "#아이라인", "#소형문신"],
    items: [
      {
        name: "반영구 제거 (5회)",
        prices: [
          { label: "눈썹 전체", price: "290,000원" },
          { label: "아이라인 전체", price: "290,000원" },
        ],
      },
      {
        name: "문신 제거 (동전 크기 · 5회)",
        note: "동전 초과 크기는 상담 후 견적",
        prices: [
          { label: "5회", price: "220,000원" },
          { label: "추가 회당", price: "59,000원" },
        ],
      },
    ],
  },
  {
    key: "homecare",
    title: "홈케어 화장품",
    subtitle: "레이시올로지 · 닥터에스떼 · 시술 뒤 집에서 이어 가는 관리",
    hashtags: ["#레이시올로지", "#홈케어", "#시술후관리", "#장벽"],
    items: [
      {
        name: "5:5:5 리페어 크림",
        note: "장벽 리페어 크림 · 시술 뒤 당김·건조·예민한 날 · 저녁 마지막 단계",
        prices: [{ label: "1개", price: "55,000원" }],
      },
      {
        name: "아쿠아 익스프레스 세럼",
        note: "세안 직후 빠른 수분 공급 · 속건조 · 아침·저녁 첫 단계",
        prices: [{ label: "1개", price: "55,000원" }],
      },
      {
        name: "펜타 브라이트닝 세럼",
        note: "칙칙한 톤·기미·잡티 고민에 · 미백 기능성 · 바른 날은 선크림 꼭",
        prices: [{ label: "1개", price: "55,000원" }],
      },
      {
        name: "레티노맥스 1.3% 세럼",
        note: "잔주름·피부 결 · 주름개선 기능성 · 밤에만, 처음엔 격일로",
        prices: [{ label: "1개", price: "55,000원" }],
      },
      {
        name: "12시간 하이드로 쉴드 선크림",
        note: "아침에 한 번 · 가볍고 번들거림이 덜함 · SPF50+ PA++++",
        prices: [{ label: "1개", price: "44,000원" }],
      },
      {
        name: "배리어 리빌드 버블 클렌저",
        note: "쫀쫀한 거품의 저자극 세안 · 판테놀 5%",
        prices: [{ label: "1개", price: "33,000원" }],
      },
      {
        name: "닥터에스떼 시카 펩타 크림",
        note: "시술 뒤 건조하고 예민해진 피부 보습",
        prices: [{ label: "70g", price: "30,000원" }],
      },
      {
        name: "닥터에스떼 EGF 스팟 리커버리",
        note: "시술한 작은 부위 스팟 케어",
        prices: [{ label: "15ml", price: "19,000원" }],
      },
      {
        name: "닥터에스떼 선 프로텍션 울트라 리페어",
        note: "민감 피부용 선크림",
        prices: [{ label: "50ml", price: "36,000원" }],
      },
    ],
    footnotes: [
      "시술 직후에는 원장님 안내에 따라 시작해 주세요",
      "바르는 순서: 클렌저 → 아쿠아 → 펜타 또는 레티노맥스 → 아침 선크림 / 저녁 5:5:5 크림",
      "사진과 자세한 안내는 홈케어 화장품 페이지(/cosmetics)",
    ],
  },
];

const categoryOrder = new Map(menuCategories.map((category, index) => [category.key, index]));

export function getBeautyMenuCategories(now: number = Date.now()): BeautyMenuCategory[] {
  return [...staticBeautyMenuCategories, ...buildDynamicCategories(now)].sort(
    (a, b) =>
      (categoryOrder.get(a.key) ?? menuCategories.length) -
      (categoryOrder.get(b.key) ?? menuCategories.length),
  );
}

export const beautyMenuCategories: BeautyMenuCategory[] = getBeautyMenuCategories();
