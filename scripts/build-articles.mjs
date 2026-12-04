import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const srcDir = path.join(rootDir, "content", "_src_tmp");
const outPath = path.join(rootDir, "content", "articles.json");

// 원장 확인 대기 글 번호 (제외 대상)
const EXCLUDED_NUMBERS = new Set([
  3, 4, 6, 7, 11, 13, 14, 15, 16, 18,
  21, 22, 23, 24, 36, 39, 41, 44, 48,
  54, 56, 58, 61, 71, 76, 79, 82, 88,
  90, 98, 102, 107, 109, 111, 112,
]);

// 원장 지시로 의학적 검토 없이 게시하는 초안 글 번호 (reviewerSlug·reviewedAt 제외)
const UNREVIEWED_DRAFT_NUMBERS = new Set([
  113, 114, 115, 116, 117, 118, 119, 120, 121, 122,
  126, 137, 139, 142, 143, 148, 150,
]);

// 원본 블로그 링크를 넣지 않는 글 번호
const NO_SOURCE_BLOG_NUMBERS = new Set([143]);

// 가격표에 해당 항목이 없어 시술 비용 안내 문장을 제외할 글 slug
const REMOVE_PRICE_TABLE_NOTICE_SLUGS = new Set([
  "common-warts-hands",
  "plantar-warts-treatment",
]);

function normalizeSectionParagraph(paragraph, slug) {
  let text = paragraph.replaceAll(
    "365일 진료합니다.",
    "365일 진료합니다(설·추석 전일과 당일 휴무)."
  );
  if (REMOVE_PRICE_TABLE_NOTICE_SLUGS.has(slug)) {
    text = text
      .replace(/\s*시술 비용은[^.]*가격표[^.]*확인[^.]*\./g, "")
      .trim();
  }
  return text;
}

const NEW_PUBLISHED_AT = "2026-12-05T00:00:00+09:00";

function loadTsModule(relPath, cache = new Map()) {
  const absPath = path.resolve(rootDir, relPath);
  if (cache.has(absPath)) return cache.get(absPath).exports;
  const source = fs.readFileSync(absPath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  });
  const mod = { exports: {} };
  cache.set(absPath, mod);
  const localRequire = (spec) => {
    if (spec.startsWith("@/")) {
      const target = spec.slice(2);
      for (const ext of [".ts", ".tsx", ".js", ".json", ""]) {
        const candidate = target + ext;
        const full = path.resolve(rootDir, candidate);
        if (fs.existsSync(full) && fs.statSync(full).isFile()) {
          if (candidate.endsWith(".json")) {
            return JSON.parse(fs.readFileSync(full, "utf8"));
          }
          return loadTsModule(candidate, cache);
        }
      }
    }
    throw new Error(`Unsupported import in build-articles loader: ${spec}`);
  };
  const fn = new Function("exports", "require", "module", "__filename", "__dirname", outputText);
  fn(mod.exports, localRequire, mod, absPath, path.dirname(absPath));
  return mod.exports;
}

const tsCache = new Map();
const { doctors } = loadTsModule("lib/doctors.ts", tsCache);
const { validateArticle } = loadTsModule("lib/article-rules.ts", tsCache);

const yoonDoctor = doctors.find((d) => d.name === "윤종인");
if (!yoonDoctor) {
  throw new Error("lib/doctors.ts에서 윤종인 원장을 찾을 수 없습니다.");
}
const DIRECTOR_SLUG = yoonDoctor.slug;

function unquote(val) {
  const trimmed = val.trim();
  if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
    try {
      return JSON.parse(trimmed);
    } catch {
      return trimmed.slice(1, -1);
    }
  }
  if (trimmed.startsWith("'") && trimmed.endsWith("'")) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseFrontMatter(fmText) {
  const fm = {};
  for (const line of fmText.split("\n")) {
    if (!line.trim()) continue;
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const rawVal = line.slice(idx + 1).trim();
    if (key === "keywords") {
      const inner = rawVal.replace(/^\[/, "").replace(/\]$/, "");
      fm[key] = inner
        .split(",")
        .map((item) => unquote(item))
        .filter(Boolean);
    } else {
      fm[key] = unquote(rawVal);
    }
  }
  return fm;
}

function parseSingleReference(rawText) {
  const text = rawText.trim();
  const urlMatch = text.match(/https?:\/\/[^\s)]+/);
  if (!urlMatch) {
    return { title: text, url: "" };
  }
  const url = urlMatch[0];
  let title = text;

  // Case 1: "... (https://...)"
  const parenOnlyRegex = new RegExp(`\\s*\\(${url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\)`);
  if (parenOnlyRegex.test(title)) {
    title = title.replace(parenOnlyRegex, "").trim();
  } else {
    // Case 2: "... (설명: https://...)" or "...: https://... (설명)" or "... https://..."
    const escapedUrl = url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const withColonInParen = new RegExp(`:\\s*${escapedUrl}(?=\\))`);
    const withColonOrSpace = new RegExp(`(?::\\s*|\\s+)${escapedUrl}`);
    if (withColonInParen.test(title)) {
      title = title.replace(withColonInParen, "").trim();
    } else {
      title = title.replace(withColonOrSpace, "").trim();
    }
  }

  title = title.replace(/\s{2,}/g, " ").replace(/[:：]\s*$/, "").trim();
  return { title: title || url, url };
}

function parseReferences(lines) {
  const refs = [];
  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) continue;
    const line = trimmed.replace(/^-\s+/, "").trim();
    const urls = line.match(/https?:\/\/[^\s)]+/g) || [];
    if (urls.length > 1 && line.includes(" / ")) {
      const parts = line.split(" / ");
      const prefixMatch = parts[0].match(/^([^—]+—\s*)/);
      const prefix = prefixMatch ? prefixMatch[1] : "";
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i].trim();
        const fullPart = i > 0 && prefix && !part.includes("—") ? `${prefix}${part}` : part;
        refs.push(parseSingleReference(fullPart));
      }
    } else {
      refs.push(parseSingleReference(line));
    }
  }
  return refs;
}

function parseFaq(lines) {
  const faqs = [];
  let current = null;
  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) continue;
    const qMatch = trimmed.match(/^\*\*Q\.\s*(.+?)\*\*$/);
    if (qMatch) {
      if (current) faqs.push(current);
      current = { q: qMatch[1].trim(), a: "" };
      continue;
    }
    const aMatch = trimmed.match(/^A\.\s*(.+)$/);
    if (aMatch && current) {
      current.a = current.a ? `${current.a}\n${aMatch[1].trim()}` : aMatch[1].trim();
      continue;
    }
    if (current) {
      current.a = current.a ? `${current.a}\n${trimmed}` : trimmed;
    }
  }
  if (current) faqs.push(current);
  return faqs;
}

function parseBody(bodyText) {
  const lines = bodyText.split("\n");
  const highlights = [];
  const sections = [];
  let faq = [];
  let references = [];

  const firstH2Idx = lines.findIndex((line) => line.startsWith("## "));
  const preLines = firstH2Idx === -1 ? lines : lines.slice(0, firstH2Idx);

  // Leading "핵심 요약" blockquote list
  const extraPreParagraphs = [];
  for (const rawLine of preLines) {
    const trimmed = rawLine.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith(">")) {
      const inner = trimmed.replace(/^>\s*/, "").trim();
      if (!inner || inner === "**핵심 요약**" || inner === "핵심 요약") continue;
      highlights.push(inner.replace(/^-\s+/, "").trim());
    } else {
      extraPreParagraphs.push(trimmed);
    }
  }

  if (firstH2Idx === -1) {
    return { highlights, sections, faq, references };
  }

  // Group lines by `## ` headings
  const rawSections = [];
  let current = null;
  for (let i = firstH2Idx; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith("## ")) {
      if (current) rawSections.push(current);
      current = { heading: line.slice(3).trim(), lines: [] };
    } else if (current) {
      current.lines.push(line);
    }
  }
  if (current) rawSections.push(current);

  if (extraPreParagraphs.length > 0 && rawSections.length > 0) {
    rawSections[0].lines.unshift(...extraPreParagraphs, "");
  }

  for (const sec of rawSections) {
    if (sec.heading === "자주 묻는 질문") {
      faq = parseFaq(sec.lines);
    } else if (sec.heading === "참고 자료") {
      references = parseReferences(sec.lines);
    } else {
      const paragraphs = sec.lines
        .join("\n")
        .trim()
        .split(/\n{2,}/)
        .map((block) =>
          block
            .split("\n")
            .map((l) => l.trimEnd())
            .join("\n")
            .trim()
        )
        .filter(Boolean);
      sections.push({
        heading: sec.heading,
        paragraphs,
      });
    }
  }

  return { highlights, sections, faq, references };
}

function loadExistingDatesBySlug() {
  const map = new Map();
  if (!fs.existsSync(outPath)) return map;
  const existing = JSON.parse(fs.readFileSync(outPath, "utf8"));
  for (const item of existing) {
    if (item && typeof item.slug === "string" && typeof item.publishedAt === "string") {
      map.set(item.slug, {
        publishedAt: item.publishedAt,
        updatedAt: typeof item.updatedAt === "string" ? item.updatedAt : item.publishedAt,
      });
    }
  }
  return map;
}

function main() {
  const existingDatesBySlug = loadExistingDatesBySlug();

  const files = fs
    .readdirSync(srcDir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const match = file.match(/^(\d+)_/);
      if (!match) throw new Error(`파일명에서 번호를 찾을 수 없습니다: ${file}`);
      return { num: parseInt(match[1], 10), file };
    })
    .sort((a, b) => a.num - b.num);

  const excludedByList = [];
  const excludedByStatus = [];
  const failedValidation = [];
  const publishedArticles = [];

  for (const { num, file } of files) {
    if (EXCLUDED_NUMBERS.has(num)) {
      excludedByList.push(num);
      continue;
    }

    const raw = fs.readFileSync(path.join(srcDir, file), "utf8").replace(/\r\n/g, "\n");
    const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!match) {
      failedValidation.push({ num, file, errors: ["front matter를 파싱할 수 없습니다."] });
      continue;
    }

    const fm = parseFrontMatter(match[1]);
    const isUnreviewedDraft = UNREVIEWED_DRAFT_NUMBERS.has(num);
    if (!isUnreviewedDraft && fm.status !== "approved") {
      excludedByStatus.push({ num, file, status: fm.status || "missing" });
      continue;
    }

    const { highlights, sections: rawSections, faq, references } = parseBody(match[2]);
    const sections = rawSections.map((section) => ({
      ...section,
      paragraphs: section.paragraphs
        .map((paragraph) => normalizeSectionParagraph(paragraph, fm.slug))
        .filter(Boolean),
    }));

    const sourceBlogUrl =
      !NO_SOURCE_BLOG_NUMBERS.has(num) && fm.sourceBlog && fm.sourceLogNo
        ? `https://blog.naver.com/${fm.sourceBlog}/${fm.sourceLogNo}`
        : undefined;

    const existingDates = existingDatesBySlug.get(fm.slug);
    const publishedAt = existingDates ? existingDates.publishedAt : NEW_PUBLISHED_AT;
    const updatedAt = existingDates ? existingDates.updatedAt : NEW_PUBLISHED_AT;

    const article = {
      slug: fm.slug,
      title: fm.title,
      summary: fm.summary,
      category: fm.category,
      keywords: fm.keywords ?? [],
      ...(highlights.length > 0 ? { highlights } : {}),
      sections,
      faq,
      references,
      authorSlug: DIRECTOR_SLUG,
      ...(isUnreviewedDraft
        ? {}
        : {
            reviewerSlug: DIRECTOR_SLUG,
            reviewedAt: fm.reviewedAt,
          }),
      publishedAt,
      updatedAt,
      ...(sourceBlogUrl ? { sourceBlogUrl } : {}),
      version: 1,
    };

    const errors = validateArticle(article);
    if (errors.length > 0) {
      failedValidation.push({ num, file, slug: fm.slug, errors });
      continue;
    }

    publishedArticles.push(article);
  }

  fs.writeFileSync(outPath, `${JSON.stringify(publishedArticles, null, 2)}\n`, "utf8");

  console.log(`빌드 완료: ${publishedArticles.length}편 → ${path.relative(rootDir, outPath)}`);
  console.log(`원장 확인 대기 제외 (${excludedByList.length}편): ${excludedByList.join(", ")}`);
  if (excludedByStatus.length > 0) {
    console.log(
      `비승인 제외 (${excludedByStatus.length}편):`,
      excludedByStatus.map((e) => `#${e.num}(${e.status})`).join(", ")
    );
  }
  if (failedValidation.length > 0) {
    console.log(`검증 실패 (${failedValidation.length}편):`);
    for (const f of failedValidation) {
      console.log(`  - #${f.num} (${f.file}): ${f.errors.join(" / ")}`);
    }
  } else {
    console.log("검증 실패: 0편");
  }
  if (publishedArticles.length > 0) {
    const dates = publishedArticles.map((a) => a.publishedAt).sort();
    const first = dates[0].slice(0, 10);
    const last = dates[dates.length - 1].slice(0, 10);
    console.log(`공개 일정 범위: ${first} ~ ${last}`);
  }
}

main();
