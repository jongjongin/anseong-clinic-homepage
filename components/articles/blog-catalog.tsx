"use client";

import { useState } from "react";
import ArticleList, { type ArticleListItem } from "./article-list";

function topCategory(category: string): string {
  return category.split("·")[0].trim();
}

export default function BlogCatalog({
  articles,
}: {
  articles: ArticleListItem[];
}) {
  const [selected, setSelected] = useState<string>("전체");

  const groups = new Map<string, ArticleListItem[]>();
  for (const article of articles) {
    const group = topCategory(article.category);
    const list = groups.get(group);
    if (list) list.push(article);
    else groups.set(group, [article]);
  }
  const categoryNames = [...groups.keys()];

  const visibleGroups =
    selected === "전체"
      ? categoryNames
      : categoryNames.filter((name) => name === selected);

  return (
    <div>
      {categoryNames.length > 1 && (
        <nav
          aria-label="건강정보 분류"
          className="mt-6 flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => setSelected("전체")}
            aria-pressed={selected === "전체"}
            className={
              selected === "전체"
                ? "min-h-10 rounded-full bg-[#454545] px-4 py-2 text-sm font-semibold text-white"
                : "min-h-10 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-[#454545] hover:border-stone-500"
            }
          >
            전체 ({articles.length})
          </button>
          {categoryNames.map((name) => {
            const active = selected === name;
            const count = groups.get(name)?.length ?? 0;
            return (
              <button
                key={name}
                type="button"
                onClick={() => setSelected(name)}
                aria-pressed={active}
                className={
                  active
                    ? "min-h-10 rounded-full bg-[#454545] px-4 py-2 text-sm font-semibold text-white"
                    : "min-h-10 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-[#454545] hover:border-stone-500"
                }
              >
                {name} ({count})
              </button>
            );
          })}
        </nav>
      )}

      {visibleGroups.map((name) => {
        const items = groups.get(name) ?? [];
        return (
          <section key={name} className="mt-9 sm:mt-12">
            <div className="mb-4 flex items-baseline justify-between border-b border-stone-200 pb-2.5 sm:mb-5">
              <h2 className="text-xl font-bold text-[#454545] sm:text-2xl">
                {name}
              </h2>
              <span className="text-sm text-[#5f5f5f]">{items.length}편</span>
            </div>
            <ArticleList articles={items} />
          </section>
        );
      })}
    </div>
  );
}
