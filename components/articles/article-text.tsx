import type { ReactNode } from "react";
import Link from "next/link";
import { menuItems } from "@/lib/menu-items";
import { safeUrl } from "@/lib/article-rules";

const INLINE_TOKEN_RE =
  /(\{\{price:[^}]*\}\})|(\[([^\]]+)\]\(([^)\s]+)\))|(\*\*([^*\n]+)\*\*)|(\*([^*\n]+)\*)/g;

export function articlePlainText(text: string): string {
  return text
    .replace(/\{\{price:([^}]*)\}\}/g, (_, slug: string) =>
      menuItems.some((item) => item.slug === slug) ? "가격 보기" : "",
    )
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1")
    .replace(/\*\*([^*\n]+)\*\*/g, "$1")
    .replace(/\*([^*\n]+)\*/g, "$1")
    .replace(/`([^`\n]+)`/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^>\s*/gm, "")
    .replace(/^[-*]\s+/gm, "")
    .replace(/\*\*/g, "");
}

function isSafeHref(url: string): boolean {
  return url.startsWith("/") || safeUrl(url);
}

export default function ArticleText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;

  for (const match of text.matchAll(INLINE_TOKEN_RE)) {
    const matchIndex = match.index ?? 0;
    if (matchIndex > lastIndex) {
      nodes.push(text.slice(lastIndex, matchIndex));
    }

    if (match[1]) {
      const slug = match[1].slice(8, -2);
      if (menuItems.some((item) => item.slug === slug)) {
        nodes.push(
          <Link
            key={key++}
            className="underline underline-offset-4"
            href={`/menu/${slug}`}
          >
            가격 보기
          </Link>,
        );
      }
    } else if (match[2]) {
      const label = match[3];
      const href = match[4];
      if (href.startsWith("/")) {
        nodes.push(
          <Link key={key++} className="underline underline-offset-4" href={href}>
            <ArticleText text={label} />
          </Link>,
        );
      } else if (isSafeHref(href)) {
        nodes.push(
          <a
            key={key++}
            className="underline underline-offset-4"
            href={href}
            target="_blank"
            rel="noreferrer"
          >
            <ArticleText text={label} />
          </a>,
        );
      } else {
        nodes.push(<ArticleText key={key++} text={label} />);
      }
    } else if (match[5]) {
      nodes.push(
        <strong key={key++} className="font-semibold text-[#454545]">
          <ArticleText text={match[6]} />
        </strong>,
      );
    } else if (match[7]) {
      nodes.push(
        <em key={key++} className="italic">
          <ArticleText text={match[8]} />
        </em>,
      );
    }

    lastIndex = matchIndex + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return <>{nodes}</>;
}

type Block =
  | { type: "heading"; level: 3 | 4; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "paragraph"; lines: string[] };

const TABLE_SEP_RE = /^\|[\s:|-]+\|$/;

function parseTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function parseBlocks(paragraph: string): Block[] {
  const rawLines = paragraph.split("\n").map((l) => l.trimEnd());
  const blocks: Block[] = [];
  let i = 0;

  while (i < rawLines.length) {
    const line = rawLines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    // Heading ### or ####
    const hMatch = line.match(/^(#{3,4})\s+(.+)$/);
    if (hMatch) {
      blocks.push({
        type: "heading",
        level: hMatch[1].length === 3 ? 3 : 4,
        text: hMatch[2].trim(),
      });
      i++;
      continue;
    }

    // Markdown table
    if (
      line.startsWith("|") &&
      i + 1 < rawLines.length &&
      TABLE_SEP_RE.test(rawLines[i + 1].trim())
    ) {
      const headers = parseTableRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < rawLines.length && rawLines[i].trim().startsWith("|")) {
        rows.push(parseTableRow(rawLines[i]));
        i++;
      }
      blocks.push({ type: "table", headers, rows });
      continue;
    }

    // Unordered list (- or *)
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < rawLines.length && /^[-*]\s+/.test(rawLines[i].trim())) {
        items.push(rawLines[i].trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    // Ordered list (1. 2. ...)
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < rawLines.length && /^\d+\.\s+/.test(rawLines[i].trim())) {
        items.push(rawLines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    // Normal paragraph lines
    const pLines: string[] = [];
    while (i < rawLines.length) {
      const curr = rawLines[i].trim();
      if (
        !curr ||
        /^#{3,4}\s+/.test(curr) ||
        /^[-*]\s+/.test(curr) ||
        /^\d+\.\s+/.test(curr) ||
        (curr.startsWith("|") &&
          i + 1 < rawLines.length &&
          TABLE_SEP_RE.test(rawLines[i + 1].trim()))
      ) {
        break;
      }
      pLines.push(curr);
      i++;
    }
    if (pLines.length > 0) {
      blocks.push({ type: "paragraph", lines: pLines });
    }
  }

  return blocks;
}

export function ArticleSectionBody({ paragraphs }: { paragraphs: string[] }) {
  const blocks = paragraphs.flatMap(parseBlocks);

  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          return block.level === 3 ? (
            <h3
              key={index}
              className="mt-6 break-keep text-xl font-bold leading-snug text-[#454545]"
            >
              <ArticleText text={block.text} />
            </h3>
          ) : (
            <h4
              key={index}
              className="mt-5 break-keep text-lg font-bold leading-snug text-[#454545]"
            >
              <ArticleText text={block.text} />
            </h4>
          );
        }

        if (block.type === "ul") {
          return (
            <ul
              key={index}
              className="mt-4 list-disc space-y-2 pl-5 leading-8 text-[#454545]"
            >
              {block.items.map((item, idx) => (
                <li key={idx}>
                  <ArticleText text={item} />
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === "ol") {
          return (
            <ol
              key={index}
              className="mt-4 list-decimal space-y-2 pl-5 leading-8 text-[#454545]"
            >
              {block.items.map((item, idx) => (
                <li key={idx}>
                  <ArticleText text={item} />
                </li>
              ))}
            </ol>
          );
        }

        if (block.type === "table") {
          return (
            <div
              key={index}
              className="mt-4 overflow-x-auto rounded-xl border border-stone-200"
            >
              <table className="w-full border-collapse text-left text-sm leading-6 sm:text-base sm:leading-7">
                <thead className="bg-stone-100">
                  <tr>
                    {block.headers.map((header, hi) => (
                      <th
                        key={hi}
                        scope="col"
                        className="border-b border-stone-200 px-3.5 py-2.5 font-semibold text-[#454545]"
                      >
                        <ArticleText text={header} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {block.rows.map((row, ri) => (
                    <tr key={ri} className="bg-white">
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className="px-3.5 py-2.5 align-top text-[#454545]"
                        >
                          <ArticleText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        const isStandaloneItalic =
          block.lines.length === 1 &&
          /^\*[^*]+\*$/.test(block.lines[0]);

        return (
          <p
            key={index}
            className={
              isStandaloneItalic
                ? "mt-5 text-sm leading-7 text-[#5f5f5f]"
                : "mt-4 leading-8 text-[#454545]"
            }
          >
            {block.lines.map((line, li) => (
              <span key={li}>
                {li > 0 && <br />}
                <ArticleText text={line} />
              </span>
            ))}
          </p>
        );
      })}
    </>
  );
}
