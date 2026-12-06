"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "zh-CN", label: "中文" },
  { code: "vi", label: "Tiếng Việt" },
  { code: "th", label: "ไทย" },
  { code: "ru", label: "Русский" },
  { code: "uz", label: "Oʻzbekcha" },
  { code: "ja", label: "日本語" },
] as const;

type LanguageCode = (typeof LANGUAGES)[number]["code"];

const LANGUAGE_MAP: Record<LanguageCode, string> = {
  en: "English",
  "zh-CN": "中文",
  vi: "Tiếng Việt",
  th: "ไทย",
  ru: "Русский",
  uz: "Oʻzbekcha",
  ja: "日本語",
};

const INCLUDED_LANGUAGES = LANGUAGES.map((lang) => lang.code).join(",");
const COOKIE_NAME = "googtrans";
const TRANSLATE_SCRIPT_ID = "google-translate-element-script";
const TRANSLATE_CONTAINER_ID = "google_translate_element";
const TRANSLATE_STYLE_ID = "google-translate-override-styles";
const TRANSLATE_CALLBACK_NAME = "googleTranslateElementInit";
const TRANSLATE_SCRIPT_SRC = `https://translate.google.com/translate_a/element.js?cb=${TRANSLATE_CALLBACK_NAME}`;

type GoogleTranslateElementOptions = {
  pageLanguage: string;
  includedLanguages?: string;
  autoDisplay?: boolean;
};

type GoogleTranslateElementConstructor = new (
  options: GoogleTranslateElementOptions,
  elementId: string,
) => unknown;

declare global {
  interface Window {
    google?: {
      translate?: {
        TranslateElement?: GoogleTranslateElementConstructor;
      };
    };
    googleTranslateElementInit?: () => void;
    __anseongTranslateDomPatched?: boolean;
  }
}

function isSupportedLanguage(code: string): code is LanguageCode {
  return Object.prototype.hasOwnProperty.call(LANGUAGE_MAP, code);
}

function getActiveLanguageFromCookie(): LanguageCode | null {
  if (typeof document === "undefined") return null;
  const cookies = document.cookie ? document.cookie.split(";") : [];
  for (const rawCookie of cookies) {
    const separatorIndex = rawCookie.indexOf("=");
    if (separatorIndex === -1) continue;
    const name = rawCookie.slice(0, separatorIndex).trim();
    if (name !== COOKIE_NAME) continue;
    const rawValue = rawCookie.slice(separatorIndex + 1).trim();
    let decoded = rawValue;
    try {
      decoded = decodeURIComponent(rawValue);
    } catch {
      // Keep raw value if malformed URI sequence.
    }
    const match = decoded.match(/^\/(?:ko|auto)\/([^/]+)$/);
    const code = match?.[1];
    if (code && isSupportedLanguage(code)) {
      return code;
    }
  }
  return null;
}

function hasAnyGoogTransCookie(): boolean {
  if (typeof document === "undefined") return false;
  return document.cookie
    .split(";")
    .some((cookie) => cookie.trim().startsWith(`${COOKIE_NAME}=`));
}

function getCookieDomainVariants(hostname: string): string[] {
  if (!hostname || hostname === "localhost") return [];
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(hostname) || hostname.includes(":")) {
    return [];
  }
  const parts = hostname.split(".").filter(Boolean);
  if (parts.length < 2) return [];

  const domains: string[] = [];
  for (let i = 0; i <= parts.length - 2; i += 1) {
    domains.push(`.${parts.slice(i).join(".")}`);
  }
  return domains;
}

export function clearGoogTransCookie() {
  if (typeof document === "undefined") return;
  const expired = "expires=Thu, 01 Jan 1970 00:00:00 GMT; max-age=0";
  const paths = new Set<string>(["/"]);
  const pathname = window.location.pathname;
  if (pathname && pathname !== "/") {
    const segments = pathname.split("/").filter(Boolean);
    let current = "";
    for (const segment of segments) {
      current += `/${segment}`;
      paths.add(current);
    }
  }

  const domains = getCookieDomainVariants(window.location.hostname);
  for (const path of paths) {
    document.cookie = `${COOKIE_NAME}=; ${expired}; path=${path}`;
    for (const domain of domains) {
      document.cookie = `${COOKIE_NAME}=; ${expired}; path=${path}; domain=${domain}`;
    }
  }
}

function setGoogTransCookie(lang: LanguageCode) {
  if (typeof document === "undefined") return;
  clearGoogTransCookie();
  const value = `/ko/${lang}`;
  document.cookie = `${COOKIE_NAME}=${value}; path=/; SameSite=Lax`;
  for (const domain of getCookieDomainVariants(window.location.hostname)) {
    document.cookie = `${COOKIE_NAME}=${value}; path=/; domain=${domain}; SameSite=Lax`;
  }
}

function findDirectFontWrapper(parent: Node, node: Node): Node | null {
  let current: Node | null = node.parentNode;
  let topFont: Node | null = null;
  while (current && current !== parent) {
    if (current.nodeType !== Node.ELEMENT_NODE || current.nodeName !== "FONT") {
      return null;
    }
    topFont = current;
    current = current.parentNode;
  }
  return current === parent ? topFont : null;
}

function installDomTranslationSafetyPatch() {
  if (typeof window === "undefined" || window.__anseongTranslateDomPatched) {
    return;
  }
  window.__anseongTranslateDomPatched = true;

  const originalRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function removeChild<T extends Node>(child: T): T {
    if (child && child.parentNode !== this) {
      const topFont = findDirectFontWrapper(this, child);
      if (topFont && child.parentNode) {
        try {
          let parent: Node | null = child.parentNode;
          originalRemoveChild.call(parent, child);
          while (
            parent &&
            parent !== this &&
            parent.nodeName === "FONT" &&
            parent.childNodes.length === 0
          ) {
            const nextParent: Node | null = parent.parentNode;
            if (!nextParent) break;
            originalRemoveChild.call(nextParent, parent);
            parent = nextParent;
          }
        } catch {
          // Ignore DOM mismatch caused by external translator wrappers.
        }
      }
      return child;
    }
    return originalRemoveChild.call(this, child) as T;
  };

  const originalInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function insertBefore<T extends Node>(
    newNode: T,
    referenceNode: Node | null,
  ): T {
    if (referenceNode && referenceNode.parentNode !== this) {
      const topFont = findDirectFontWrapper(this, referenceNode);
      if (topFont) {
        try {
          return originalInsertBefore.call(this, newNode, topFont) as T;
        } catch {
          return newNode;
        }
      }
      try {
        return originalInsertBefore.call(this, newNode, null) as T;
      } catch {
        return newNode;
      }
    }
    return originalInsertBefore.call(this, newNode, referenceNode) as T;
  };
}

function injectTranslateOverrideStyles() {
  if (document.getElementById(TRANSLATE_STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = TRANSLATE_STYLE_ID;
  style.textContent = `
    .goog-te-banner-frame,
    iframe.skiptranslate,
    .VIpgJd-ZVi9od-ORHb-OEVmcd,
    .VIpgJd-ZVi9od-aZ2wEe-wOHMyf,
    #goog-gt-tt,
    .goog-te-balloon-frame {
      display: none !important;
    }
    body {
      top: 0 !important;
    }
    .goog-text-highlight {
      background-color: transparent !important;
      box-shadow: none !important;
    }
  `;
  document.head.appendChild(style);
}

function ensureTranslateContainer(): HTMLDivElement {
  const existing = document.getElementById(TRANSLATE_CONTAINER_ID);
  if (existing instanceof HTMLDivElement) {
    return existing;
  }
  const container = document.createElement("div");
  container.id = TRANSLATE_CONTAINER_ID;
  container.className = "notranslate";
  container.setAttribute("translate", "no");
  container.setAttribute("aria-hidden", "true");
  Object.assign(container.style, {
    position: "fixed",
    width: "1px",
    height: "1px",
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    opacity: "0",
    pointerEvents: "none",
  });
  document.body.appendChild(container);
  return container;
}

function initGoogleTranslateElement() {
  const TranslateElement = window.google?.translate?.TranslateElement;
  if (!TranslateElement) return;
  const container = ensureTranslateContainer();
  if (container.dataset.initialized === "1") return;

  try {
    new TranslateElement(
      {
        pageLanguage: "ko",
        includedLanguages: INCLUDED_LANGUAGES,
        autoDisplay: false,
      },
      TRANSLATE_CONTAINER_ID,
    );
    container.dataset.initialized = "1";
  } catch {
    // Ignore third-party widget init errors so the site stays usable.
  }
}

function subscribeNoop() {
  return () => {};
}

function getServerLanguage(): LanguageCode | null {
  return null;
}

export default function LanguageSelector() {
  const pathname = usePathname();
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const activeLang = useSyncExternalStore(
    subscribeNoop,
    getActiveLanguageFromCookie,
    getServerLanguage,
  );

  useEffect(() => {
    if (!activeLang) return;

    installDomTranslationSafetyPatch();
    injectTranslateOverrideStyles();
    ensureTranslateContainer();

    window[TRANSLATE_CALLBACK_NAME] = initGoogleTranslateElement;

    if (window.google?.translate?.TranslateElement) {
      initGoogleTranslateElement();
      return;
    }

    if (!document.getElementById(TRANSLATE_SCRIPT_ID)) {
      const script = document.createElement("script");
      script.id = TRANSLATE_SCRIPT_ID;
      script.src = TRANSLATE_SCRIPT_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
  }, [activeLang]);

  useEffect(() => {
    if (!activeLang) return;

    if (getActiveLanguageFromCookie() !== activeLang) {
      setGoogTransCookie(activeLang);
    }

    let cancelled = false;
    let attempts = 0;
    let timerId: number | undefined;

    const syncTranslation = () => {
      if (cancelled) return;
      const combo = document.querySelector<HTMLSelectElement>(
        "select.goog-te-combo",
      );
      if (combo) {
        const hasOption = Array.from(combo.options).some(
          (option) => option.value === activeLang,
        );
        if (hasOption) {
          const isTranslated =
            document.documentElement.classList.contains("translated-ltr") ||
            document.documentElement.classList.contains("translated-rtl");
          if (combo.value !== activeLang) {
            combo.value = activeLang;
            combo.dispatchEvent(new Event("change", { bubbles: true }));
            return;
          }
          if (isTranslated) {
            return;
          }
          if (attempts >= 6) {
            combo.dispatchEvent(new Event("change", { bubbles: true }));
            return;
          }
        }
      }

      attempts += 1;
      if (attempts < 20) {
        timerId = window.setTimeout(syncTranslation, 250);
      }
    };

    timerId = window.setTimeout(syncTranslation, 150);

    return () => {
      cancelled = true;
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, [activeLang, pathname]);

  const handleSelectLanguage = (code: "ko" | LanguageCode) => {
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }

    if (code === "ko") {
      const hadCookie = hasAnyGoogTransCookie();
      clearGoogTransCookie();
      if (hadCookie || activeLang !== null) {
        window.location.reload();
      }
      return;
    }

    setGoogTransCookie(code);
    window.location.reload();
  };

  const activeLabel = activeLang ? LANGUAGE_MAP[activeLang] : null;

  return (
    <details
      ref={detailsRef}
      translate="no"
      className="notranslate group inline-block text-left text-xs text-slate-300"
    >
      <summary
        translate="no"
        className="notranslate inline-flex cursor-pointer list-none items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white [&::-webkit-details-marker]:hidden"
      >
        <span translate="no" className="notranslate">
          {activeLabel ? `Language · ${activeLabel}` : "Language"}
        </span>
        <span
          aria-hidden="true"
          className="text-[10px] text-slate-400 transition-transform group-open:rotate-180"
        >
          ▾
        </span>
      </summary>
      <div
        translate="no"
        className="notranslate mt-2 rounded-lg border border-slate-800 bg-slate-900 p-3"
      >
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          <li>
            <button
              type="button"
              translate="no"
              aria-pressed={activeLang === null}
              onClick={() => handleSelectLanguage("ko")}
              className={`notranslate cursor-pointer underline-offset-4 transition-colors hover:text-white hover:underline ${
                activeLang === null
                  ? "font-semibold text-white underline"
                  : "text-slate-300"
              }`}
            >
              한국어
            </button>
          </li>
          {LANGUAGES.map(({ code, label }) => {
            const isActive = activeLang === code;
            return (
              <li key={code}>
                <button
                  type="button"
                  translate="no"
                  aria-pressed={isActive}
                  onClick={() => handleSelectLanguage(code)}
                  className={`notranslate cursor-pointer underline-offset-4 transition-colors hover:text-white hover:underline ${
                    isActive
                      ? "font-semibold text-white underline"
                      : "text-slate-300"
                  }`}
                >
                  {label}
                </button>
              </li>
            );
          })}
        </ul>
        <p translate="no" className="notranslate mt-2 text-[11px] text-slate-400">
          Machine translation (Google)
        </p>
      </div>
    </details>
  );
}
