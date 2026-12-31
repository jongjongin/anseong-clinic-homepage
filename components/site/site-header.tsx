"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import HeaderLanguageMenu from "@/components/site/header-language-menu";
import MobileDrawer from "@/components/site/mobile-drawer";
import SiteLogo from "@/components/site/site-logo";
import { isGuidePath } from "@/lib/guide-i18n";
import { siteContact, siteNavItems } from "@/lib/site-nav";

export default function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const desktopNavRef = useRef<HTMLElement>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpenMenu(null);
  }

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (
      document.activeElement instanceof HTMLElement &&
      desktopNavRef.current?.contains(document.activeElement)
    ) {
      document.activeElement.blur();
    }
  }, [pathname]);

  const handleDesktopNavLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.blur();
    setOpenMenu(null);
  };

  // 어두운 히어로가 있는 메인에서만 투명 오버레이 모드로 시작
  const isHome = pathname === "/";
  const isGuidePage = isGuidePath(pathname);
  const solid = isScrolled || !isHome;

  return (
    <>
      {/* 모바일 헤더 */}
      <header
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-2 px-3 py-2.5 transition-all duration-200 lg:hidden ${
          solid ? "bg-white/95 shadow-sm backdrop-blur" : "bg-transparent"
        }`}
      >
        {!isGuidePage ? (
          <button
            type="button"
            aria-label="메뉴 열기"
            aria-expanded={isDrawerOpen}
            onClick={() => setIsDrawerOpen(true)}
            className={`shrink-0 p-1 text-left ${solid ? "text-slate-900" : "text-white"}`}
          >
            <span className="inline-flex flex-col gap-1.5 p-1">
              <span className="block h-0.5 w-6 bg-current" />
              <span className="block h-0.5 w-6 bg-current" />
              <span className="block h-0.5 w-6 bg-current" />
            </span>
          </button>
        ) : null}
        <Link
          href="/"
          className={`flex min-w-0 shrink-0 ${
            isGuidePage ? "justify-start" : "flex-1 justify-center"
          }`}
        >
          <SiteLogo
            className="h-9 w-[126px] sm:h-10 sm:w-[170px]"
            inverted={!solid}
          />
        </Link>
        <div className="flex shrink-0 items-center justify-end gap-1">
          <HeaderLanguageMenu solid={solid} compact />
          <a
            href={siteContact.phoneHref}
            aria-label="전화하기"
            className={`p-1.5 ${solid ? "text-slate-900" : "text-white"}`}
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden>
              <path
                d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </header>

      {/* 데스크톱 헤더 */}
      <header
        className={`fixed inset-x-0 top-0 z-40 hidden flex-col items-center transition-all duration-200 lg:flex ${
          isGuidePage ? "pb-4" : "pb-5"
        } ${
          solid
            ? "bg-white/95 pt-4 text-slate-900 shadow-sm backdrop-blur"
            : "bg-transparent pt-10 text-white"
        }`}
      >
        <div className="absolute right-6 top-4 flex items-center gap-2">
          <HeaderLanguageMenu solid={solid} />
          {isGuidePage ? (
            <a
              href={siteContact.phoneHref}
              aria-label="전화하기"
              className={`rounded-full p-1.5 transition-colors ${
                solid
                  ? "text-slate-800 hover:bg-slate-100 hover:text-slate-950"
                  : "text-white hover:bg-white/15"
              }`}
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
                <path
                  d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          ) : null}
        </div>
        <Link href="/" className="flex justify-center">
          <SiteLogo className="h-14 w-[260px]" inverted={!solid} />
        </Link>
        {!isGuidePage ? (
          <nav
            ref={desktopNavRef}
            className={`flex items-center gap-6 text-[15px] font-semibold tracking-wide xl:gap-9 xl:text-[17px] ${
              solid ? "mt-4" : "mt-8"
            }`}
          >
            {siteNavItems.map((item) => {
              if (!item.children) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`whitespace-nowrap break-keep py-2 transition-colors ${
                      solid ? "hover:text-teal-700" : "hover:text-gray-300"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isOpen = openMenu === item.label;

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.label)}
                  onMouseLeave={(event) => {
                    if (!event.currentTarget.querySelector(":focus-visible")) {
                      setOpenMenu((prev) =>
                        prev === item.label ? null : prev,
                      );
                    }
                  }}
                  onFocus={(event) => {
                    if (
                      event.target instanceof HTMLElement &&
                      event.target.matches(":focus-visible")
                    ) {
                      setOpenMenu(item.label);
                    }
                  }}
                  onBlur={(event) => {
                    if (
                      !event.currentTarget.contains(
                        event.relatedTarget as Node | null,
                      )
                    ) {
                      setOpenMenu((prev) =>
                        prev === item.label ? null : prev,
                      );
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Escape" && isOpen) {
                      setOpenMenu(null);
                      if (
                        document.activeElement instanceof HTMLElement &&
                        event.currentTarget.contains(document.activeElement)
                      ) {
                        document.activeElement.blur();
                      }
                    }
                  }}
                >
                  <Link
                    href={item.href}
                    aria-expanded={isOpen}
                    onClick={handleDesktopNavLinkClick}
                    className={`whitespace-nowrap break-keep py-2 transition-colors ${
                      solid ? "hover:text-teal-700" : "hover:text-gray-300"
                    }`}
                  >
                    {item.label}
                  </Link>
                  <div
                    className={`absolute left-1/2 top-full z-50 -translate-x-1/2 rounded-xl border border-slate-200/60 bg-white/95 px-3 py-3 text-slate-800 shadow-xl backdrop-blur transition-opacity duration-200 ${
                      isOpen
                        ? "pointer-events-auto visible opacity-100"
                        : "pointer-events-none invisible opacity-0"
                    }`}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        onClick={handleDesktopNavLinkClick}
                        className="block whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-teal-50 hover:text-teal-700"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </nav>
        ) : null}
      </header>

      {/* 고정 헤더 아래 콘텐츠 밀기 (오버레이 모드인 홈 제외) */}
      {!isHome ? (
        <div
          aria-hidden
          className={isGuidePage ? "h-14 lg:h-[88px]" : "h-16 lg:h-[150px]"}
        />
      ) : null}

      {!isGuidePage ? (
        <MobileDrawer
          open={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
        />
      ) : null}
    </>
  );
}
