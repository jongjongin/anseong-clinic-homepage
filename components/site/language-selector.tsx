"use client";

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

const TRANSLATE_ORIGIN = "https://anseong365-com.translate.goog";

export default function LanguageSelector() {
  const pathname = usePathname();
  const currentPath = pathname && pathname.startsWith("/") ? pathname : "/";

  return (
    <details
      translate="no"
      className="notranslate group inline-block text-left text-xs text-slate-300"
    >
      <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white">
        <span>Language</span>
        <span
          aria-hidden="true"
          className="text-[10px] text-slate-400 transition-transform group-open:rotate-180"
        >
          ▾
        </span>
      </summary>
      <div className="mt-2 rounded-lg border border-slate-800 bg-slate-900 p-3">
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {LANGUAGES.map(({ code, label }) => {
            const href = `${TRANSLATE_ORIGIN}${currentPath}?_x_tr_sl=ko&_x_tr_tl=${code}&_x_tr_hl=${code}`;
            return (
              <li key={code}>
                <a
                  href={href}
                  rel="nofollow"
                  className="text-slate-200 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
        <p className="mt-2 text-[11px] text-slate-400">
          Machine translation (Google)
        </p>
      </div>
    </details>
  );
}
