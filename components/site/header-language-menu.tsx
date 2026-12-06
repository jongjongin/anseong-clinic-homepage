"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { clearGoogTransCookie } from "@/components/site/language-selector";
import {
  getGuideLanguageFromPath,
  guideLanguages,
} from "@/lib/guide-i18n";

type HeaderLanguageMenuProps = {
  solid: boolean;
  compact?: boolean;
};

export default function HeaderLanguageMenu({
  solid,
  compact = false,
}: HeaderLanguageMenuProps) {
  const pathname = usePathname();
  const detailsRef = useRef<HTMLDetailsElement>(null);

  const activeGuideLang = getGuideLanguageFromPath(pathname);
  const currentLabel = activeGuideLang ? activeGuideLang.label : "한국어";

  useEffect(() => {
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
  }, [pathname]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        detailsRef.current?.open &&
        !detailsRef.current.contains(event.target as Node)
      ) {
        detailsRef.current.open = false;
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && detailsRef.current?.open) {
        detailsRef.current.open = false;
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSelectKorean = () => {
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
    clearGoogTransCookie();
    window.location.assign("/");
  };

  const closeMenu = () => {
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
  };

  return (
    <details
      ref={detailsRef}
      translate="no"
      className="notranslate group relative inline-block text-left"
    >
      <summary
        translate="no"
        aria-label="Language"
        className={`notranslate inline-flex cursor-pointer list-none items-center gap-1 rounded-full border transition-colors [&::-webkit-details-marker]:hidden ${
          compact ? "px-2 py-1 text-xs" : "px-2.5 py-1.5 text-xs sm:text-[13px]"
        } ${
          solid
            ? "border-slate-200 bg-white/90 text-slate-800 hover:border-slate-400 hover:text-slate-950"
            : "border-white/35 bg-black/20 text-white hover:border-white/60 hover:bg-black/35"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0"
        >
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
        <span
          translate="no"
          className="notranslate max-w-[82px] truncate whitespace-nowrap font-medium sm:max-w-none"
        >
          {currentLabel}
        </span>
        <span
          aria-hidden="true"
          className="text-[10px] opacity-75 transition-transform group-open:rotate-180"
        >
          ▾
        </span>
      </summary>

      <div
        translate="no"
        className="notranslate absolute right-0 z-50 mt-2 w-40 rounded-xl border border-slate-200 bg-white py-1.5 text-slate-800 shadow-lg"
      >
        <ul className="flex flex-col">
          <li>
            <button
              type="button"
              translate="no"
              onClick={handleSelectKorean}
              className={`notranslate flex w-full cursor-pointer items-center justify-between px-3.5 py-2 text-left text-sm transition-colors hover:bg-teal-50 hover:text-teal-700 ${
                !activeGuideLang
                  ? "font-semibold text-teal-700"
                  : "text-slate-700"
              }`}
            >
              <span translate="no" className="notranslate">
                한국어
              </span>
              {!activeGuideLang ? (
                <span aria-hidden="true" className="text-xs">
                  ✓
                </span>
              ) : null}
            </button>
          </li>
          {guideLanguages.map(({ code, label }) => {
            const isActive = activeGuideLang?.code === code;
            return (
              <li key={code}>
                <Link
                  href={`/${code}`}
                  translate="no"
                  onClick={closeMenu}
                  className={`notranslate flex w-full items-center justify-between px-3.5 py-2 text-sm transition-colors hover:bg-teal-50 hover:text-teal-700 ${
                    isActive
                      ? "font-semibold text-teal-700"
                      : "text-slate-700"
                  }`}
                >
                  <span translate="no" className="notranslate">
                    {label}
                  </span>
                  {isActive ? (
                    <span aria-hidden="true" className="text-xs">
                      ✓
                    </span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </details>
  );
}
