"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { formatEventOfferPrice, isEventActive, type EventOffer, type SiteEvent } from "@/lib/event-time";
import { track } from "@/lib/analytics";

/** 1분마다 시각을 다시 확인 — 마감 시각이 지나면 바로 사라지게 */
const subscribe = (onChange: () => void) => {
  const timer = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(timer);
};

type EventRibbonProps = {
  event: SiteEvent;
  /** strip: 홈 히어로 아래 띠 · card: 시술메뉴/상세 페이지 안 */
  variant?: "strip" | "card";
  /** 상세 페이지에서 그 시술의 이벤트 가격만 보여 줄 때 */
  slug?: string;
};

type CardTheme = {
  card: string;
  header: string;
  headerCompact: string;
  meta: string;
  brand: string;
  period: string;
  title: string;
  titleCompact: string;
  list: string;
  itemLink: string;
  photosPair: string;
  photosGrid: string;
  photoPairTile: string;
  photoGridTile: string;
  itemBody: string;
  copy: string;
  offerName: string;
  offerNote: string;
  priceArea: string;
  discount: string;
  priceGroup: string;
  price: string;
  priceUnit: string;
  arrow: string;
  detailBody: string;
  detailInner: string;
  detailPhotos: string;
  detailPhotoTile: string;
  detailContent: string;
  detailOption: string;
  detailNote: string;
  detailPriceArea: string;
  detailPrice: string;
};

const theme: CardTheme = {
  card: "break-keep border-t-2 border-[#111621] bg-white text-[#111621]",
  header: "border-b border-[#111621] py-3",
  headerCompact: "border-b border-[#111621] py-2.5",
  meta: "flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5",
  brand: "text-[10px] font-semibold leading-[1.4] tracking-[0.28em] text-[#111621]",
  period: "whitespace-nowrap text-[11px] font-medium leading-[1.4] tracking-[0.02em] text-[#454545]",
  title: "mt-1.5 text-[20px] font-bold leading-[1.3] tracking-[-0.025em] text-[#111621]",
  titleCompact: "mt-1 text-[16px] font-bold leading-[1.3] tracking-[-0.025em] text-[#111621]",
  list: "divide-y divide-[#111621] border-b border-[#111621]",
  itemLink:
    "group flex flex-col py-3.5 transition-colors hover:bg-[#f7f8fa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111621]",
  photosPair: "order-2 mt-[11px] flex gap-1.5",
  photosGrid: "order-2 mt-[11px] flex gap-1.5",
  photoPairTile: "relative block h-14 min-w-0 max-w-14 flex-1 overflow-hidden border border-[#e6e8ec] bg-white",
  photoGridTile: "relative block h-14 min-w-0 max-w-14 flex-1 overflow-hidden border border-[#e6e8ec] bg-white",
  itemBody: "order-1 flex items-start justify-between gap-3",
  copy: "min-w-0 flex-1",
  offerName: "block text-[14px] font-bold leading-[1.35] tracking-[-0.015em] text-[#111621]",
  offerNote: "mt-[3px] block text-[12px] font-normal leading-[1.45] text-[#454545]",
  priceArea: "flex shrink-0 flex-col items-end pt-[1px]",
  discount: "order-2 mt-0.5 whitespace-nowrap text-[11px] font-semibold leading-[1.3] text-[#454545]",
  priceGroup: "order-1 inline-flex items-baseline gap-1",
  price: "whitespace-nowrap text-[19px] font-bold leading-[1.2] tracking-[-0.03em] tabular-nums text-[#111621]",
  priceUnit: "ml-[1px] text-[13px] font-semibold tracking-normal",
  arrow:
    "shrink-0 text-[14px] font-semibold text-[#454545] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#111621]",
  detailBody: "border-b border-[#111621] py-3",
  detailInner: "flex flex-col",
  detailPhotos: "order-2 mt-2.5 flex gap-1.5",
  detailPhotoTile: "relative block h-[50px] min-w-0 max-w-[50px] flex-1 overflow-hidden border border-[#e6e8ec] bg-white",
  detailContent: "order-1 flex items-start justify-between gap-3",
  detailOption: "block text-[14px] font-bold leading-[1.35] tracking-[-0.015em] text-[#111621]",
  detailNote: "mt-[3px] block text-[12px] font-normal leading-[1.45] text-[#454545]",
  detailPriceArea: "flex shrink-0 flex-col items-end",
  detailPrice: "whitespace-nowrap text-[17px] font-bold leading-[1.2] tracking-[-0.03em] tabular-nums text-[#111621]",
};

const PHOTO_IMG_CLASS = "origin-[50%_52%] scale-[1.22] object-cover object-[50%_52%]";

const offerText = (offer: EventOffer) =>
  [offer.name, offer.optionLabel, formatEventOfferPrice(offer)].filter(Boolean).join(" ");
const discountText = (offer: EventOffer) =>
  offer.price !== undefined && offer.discount ? `(${offer.discount}% 할인)` : "";

/**
 * 진행 중 이벤트 안내 띠. 서버는 기간 안일 때만 그리고(페이지는 1시간마다 갱신),
 * 브라우저에서도 마감 시각을 확인해 지난 이벤트는 숨긴다.
 */
export default function EventRibbon({ event, variant = "strip", slug }: EventRibbonProps) {
  const active = useSyncExternalStore(subscribe, () => isEventActive(event), () => true);

  if (!active) return null;

  const selectPromotion = () => {
    track("select_promotion", {
      promotion_id: event.id,
      promotion_name: event.title,
      creative_slot: variant === "strip" ? "home_strip" : "menu_card",
    });
  };

  if (variant === "strip") {
    return (
      <Link href={event.href} onClick={selectPromotion} className="group block bg-[#0f3d3a] text-white">
        <div className="mx-auto flex max-w-[1200px] items-center gap-3 px-5 py-3.5 sm:px-8 lg:gap-5 lg:py-4">
          <span className="hidden shrink-0 rounded-full bg-white px-2.5 py-1 text-[11px] font-extrabold tracking-wider text-[#0f3d3a] lg:inline-block">
            EVENT
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 lg:hidden">
              <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold tracking-wider text-[#0f3d3a]">
                EVENT
              </span>
              <span className="break-keep text-[15px] font-bold">{event.title}</span>
              <span className="whitespace-nowrap text-[12px] font-medium text-white/85">{event.periodText}</span>
            </div>
            <div className="mt-2 space-y-1 lg:hidden">
              {event.offers.map((offer) => (
                <p
                  key={offer.slug}
                  className="flex items-baseline justify-between gap-2 text-[13px] leading-snug text-white/90"
                >
                  <span className="min-w-0 break-keep">
                    {offer.name}
                    {offer.optionLabel ? ` ${offer.optionLabel}` : ""}
                  </span>
                  <span className="shrink-0 whitespace-nowrap font-semibold tabular-nums text-white">
                    {formatEventOfferPrice(offer)}
                  </span>
                </p>
              ))}
            </div>
            <p className="hidden flex-wrap items-baseline gap-x-2.5 gap-y-1 break-keep text-base font-bold lg:flex">
              <span className="shrink-0">{event.title}</span>
              {event.offers.map((offer) => (
                <span key={offer.slug} className="whitespace-nowrap text-[14px] font-medium text-white/85">
                  · {offerText(offer)}
                </span>
              ))}
            </p>
          </div>
          <span className="hidden shrink-0 whitespace-nowrap text-sm text-white/85 lg:inline">{event.periodText}</span>
          <span aria-hidden className="shrink-0 text-lg transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </div>
      </Link>
    );
  }

  const offer = slug ? event.offers.find((candidate) => candidate.slug === slug) : undefined;

  const renderHeader = (compact: boolean) => (
    <header className={compact ? theme.headerCompact : theme.header}>
      <div className={theme.meta}>
        {event.brand ? <span className={theme.brand}>{event.brand}</span> : null}
        <span className={theme.period}>EVENT · {event.periodText}</span>
      </div>
      <p className={compact ? theme.titleCompact : theme.title}>{event.title}</p>
    </header>
  );

  // 상세 페이지: 그 시술의 이벤트 가격만 (시술 옵션 + 가격 + 할인율 + note, 세트 이름 name 은 안 보임)
  if (offer) {
    const discount = discountText(offer);

    return (
      <div className={theme.card}>
        {renderHeader(true)}
        <div className={theme.detailBody}>
          <div className={theme.detailInner}>
            {offer.photos?.length ? (
              <div className={theme.detailPhotos}>
                {offer.photos.map((photo) => (
                  <span key={photo.src} className={theme.detailPhotoTile}>
                    <Image src={photo.src} alt={photo.alt} fill sizes="80px" className={PHOTO_IMG_CLASS} />
                  </span>
                ))}
              </div>
            ) : null}
            <div className={theme.detailContent}>
              {offer.optionLabel || offer.note ? (
                <div className={theme.copy}>
                  {offer.optionLabel ? <span className={theme.detailOption}>{offer.optionLabel}</span> : null}
                  {offer.note ? <span className={theme.detailNote}>{offer.note}</span> : null}
                </div>
              ) : null}
              <div className={theme.detailPriceArea}>
                {discount ? <span className={theme.discount}>{discount}</span> : null}
                <span className={theme.detailPrice}>
                  {offer.price !== undefined ? (
                    <>
                      {offer.price.toLocaleString("ko-KR")}
                      <span className={theme.priceUnit}>원</span>
                    </>
                  ) : (
                    formatEventOfferPrice(offer)
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 시술메뉴: 이벤트 시술 전부, 줄마다 상세 페이지로
  return (
    <div className={theme.card}>
      {renderHeader(false)}
      <ul className={theme.list}>
        {event.offers.map((item) => {
          const isPair = (item.photos?.length ?? 0) <= 2;
          const discount = discountText(item);

          return (
            <li key={item.slug}>
              <Link href={item.href ?? `/menu/${item.slug}`} onClick={selectPromotion} className={theme.itemLink}>
                {item.photos?.length ? (
                  <div className={isPair ? theme.photosPair : theme.photosGrid}>
                    {item.photos.map((photo) => (
                      <span key={photo.src} className={isPair ? theme.photoPairTile : theme.photoGridTile}>
                        <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 640px) 96px, 20vw" className={PHOTO_IMG_CLASS} />
                      </span>
                    ))}
                  </div>
                ) : null}
                <div className={theme.itemBody}>
                  <div className={theme.copy}>
                    <span className={theme.offerName}>
                      {item.name}
                      {item.optionLabel ? ` ${item.optionLabel}` : ""}
                    </span>
                    {item.note ? <span className={theme.offerNote}>{item.note}</span> : null}
                  </div>
                  <div className={theme.priceArea}>
                    {discount ? <span className={theme.discount}>{discount}</span> : null}
                    <span className={theme.priceGroup}>
                      <span className={theme.price}>
                        {item.price !== undefined ? (
                          <>
                            {item.price.toLocaleString("ko-KR")}
                            <span className={theme.priceUnit}>원</span>
                          </>
                        ) : (
                          formatEventOfferPrice(item)
                        )}
                      </span>
                      <span aria-hidden className={theme.arrow}>
                        →
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
