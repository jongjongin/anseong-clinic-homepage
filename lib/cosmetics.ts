/**
 * 원내 판매 화장품 — 레이시올로지 6종 + 닥터에스떼 3종 (정가, 부가세 포함).
 * 이벤트·세트 할인가는 여기 넣지 않는다(이벤트는 lib/events.ts).
 * 효과 문구는 환자용 「바르는 순서와 제품 효과」 안내지와 같은 표현만 쓴다(판매 가이드 수치 금지).
 */

export type CosmeticItem = {
  slug: string;
  name: string;
  nameEn: string;
  headline: string;
  lines: string[];
  when: string;
  tags?: string[];
  volume?: string;
  price: string;
  image: string;
};

export type CosmeticBrand = {
  key: string;
  brand: string;
  brandKo: string;
  intro: string;
  items: CosmeticItem[];
};

export const cosmeticBrands: CosmeticBrand[] = [
  {
    key: "ratiology",
    brand: "RATIOLOGY",
    brandKo: "레이시올로지",
    intro: "시술 뒤 집에서 이어 가는 홈케어 라인",
    items: [
      {
        slug: "cleanser",
        name: "배리어 리빌드 버블 클렌저",
        nameEn: "Barrier Rebuild Bubble Cleanser",
        headline: "저자극 세안",
        lines: ["쫀쫀한 거품으로 문지르지 않고 씻어요", "판테놀 5% — 씻는 동안 당김 덜하게"],
        when: "아침·저녁 1단계",
        price: "33,000원",
        image: "/cosmetics/ratiology-cleanser.jpg",
      },
      {
        slug: "aqua",
        name: "아쿠아 익스프레스 세럼",
        nameEn: "Aqua Express Serum",
        headline: "빠른 수분 공급",
        lines: ["세안 직후 마르기 전에 바로", "속건조까지 채우는 수분 베이스"],
        when: "세안 후 첫 단계",
        tags: ["미백·주름개선 기능성"],
        price: "55,000원",
        image: "/cosmetics/ratiology-aqua.jpg",
      },
      {
        slug: "penta",
        name: "펜타 브라이트닝 세럼",
        nameEn: "Penta Brightening Serum",
        headline: "브라이트 = 밝게",
        lines: ["칙칙한 톤 · 기미 · 잡티 고민에", "바른 날은 선크림 꼭"],
        when: "아침 (펜타만 쓰면 아침·저녁)",
        tags: ["미백 기능성"],
        price: "55,000원",
        image: "/cosmetics/ratiology-penta.jpg",
      },
      {
        slug: "retinomax",
        name: "레티노맥스 1.3% 세럼",
        nameEn: "Retinomax 1.3% Serum",
        headline: "레티놀 = 잔주름",
        lines: ["잔주름 · 피부 결 · 탄력 고민에", "처음엔 격일로, 익숙해지면 매일", "처음엔 당기거나 화끈할 수 있어요"],
        when: "밤에만",
        tags: ["주름개선 기능성"],
        price: "55,000원",
        image: "/cosmetics/ratiology-retino.jpg",
      },
      {
        slug: "sun",
        name: "12시간 하이드로 쉴드 선크림",
        nameEn: "12hrs Hydro Shield Suncream",
        headline: "한 번에 12시간",
        lines: ["아침에 한 번 바르는 선크림", "가볍고 번들거림이 덜해요", "땀·물에 닦였으면 덧바르기"],
        when: "아침 마지막 단계",
        tags: ["SPF50+ PA++++", "미백 기능성"],
        price: "44,000원",
        image: "/cosmetics/ratiology-sun.jpg",
      },
      {
        slug: "repair",
        name: "5:5:5 리페어 크림",
        nameEn: "5:5:5 Repair Cream",
        headline: "장벽 리페어 크림",
        lines: ["세라마이드·콜레스테롤·지방산 장벽 성분", "시술 뒤 당김 · 건조 · 예민한 날에"],
        when: "저녁 마지막 단계",
        tags: ["미백·주름개선 기능성"],
        price: "55,000원",
        image: "/cosmetics/ratiology-555.jpg",
      },
    ],
  },
  {
    key: "dresthe",
    brand: "Dr.esthé",
    brandKo: "닥터에스떼",
    intro: "시술 뒤 원내에서 함께 쓰는 진정·보호 제품",
    items: [
      {
        slug: "cica-pepta",
        name: "시카 펩타 크림",
        nameEn: "Cica Pepta Cream",
        headline: "시술 뒤 보습 크림",
        lines: ["시술 뒤 건조하고 예민해진 피부에", "얼굴 전체에 넉넉하게"],
        when: "원장님 안내에 따라",
        volume: "70g",
        price: "30,000원",
        image: "/cosmetics/dresthe-cica.jpg",
      },
      {
        slug: "egf-spot",
        name: "EGF 스팟 리커버리",
        nameEn: "EGF Spot Recovery",
        headline: "작은 부위 스팟 케어",
        lines: ["시술한 작은 부위에 콕 집어 바르는 크림"],
        when: "원장님 안내에 따라",
        volume: "15ml",
        price: "19,000원",
        image: "/cosmetics/dresthe-egf.jpg",
      },
      {
        slug: "sun-ultra-repair",
        name: "선 프로텍션 울트라 리페어",
        nameEn: "Sun Protection Ultra Repair",
        headline: "민감 피부용 선크림",
        lines: ["시술 뒤 예민한 피부의 자외선 차단"],
        when: "아침 마지막 단계",
        volume: "50ml",
        price: "36,000원",
        image: "/cosmetics/dresthe-sun.jpg",
      },
    ],
  },
];

export const cosmeticRoutine = {
  am: ["클렌저", "아쿠아 세럼", "펜타 브라이트닝", "선크림"],
  pm: ["클렌저", "아쿠아 세럼", "펜타 또는 레티노맥스", "5:5:5 크림"],
};
