import { getDoctor } from "@/lib/doctors";
import type { Article } from "@/lib/articles";

export const BANNED = ["완치", "100%", "최고의", "무조건", "반드시 좋아", "즉시 해결", "치료 보장", "치료를 보장", "타 병원보다", "다른 병원보다", "부작용 없", "부작용이 없", "1등", "유일한"];
export const validSlug = (value: unknown): value is string => typeof value === "string" && value.length <= 80 && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value);
export function safeUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;
  try { return ["https:", "http:"].includes(new URL(value).protocol); } catch { return false; }
}
const record = (value: unknown): value is Record<string, unknown> => !!value && typeof value === "object" && !Array.isArray(value);
const text = (value: unknown): value is string => typeof value === "string" && value.trim().length > 0;
const image = (value: unknown) => record(value) && text(value.alt) && typeof value.src === "string" && value.src.startsWith("https://img.anseong365.com/") && (value.caption === undefined || typeof value.caption === "string");
export function validateArticle(value: unknown): string[] {
  if (!record(value)) return ["article 객체가 필요합니다."];
  const errors: string[] = [];
  if (!validSlug(value.slug)) errors.push("slug 형식이 올바르지 않습니다.");
  for (const key of ["title", "summary", "category", "authorSlug"]) {
    if (!text(value[key])) errors.push(`${key} 필드가 필요합니다.`);
  }
  if (typeof value.summary === "string" && value.summary.length > 160) errors.push("summary는 160자 이하여야 합니다.");
  if (typeof value.authorSlug !== "string" || !getDoctor(value.authorSlug)) errors.push("authorSlug 의료진이 없습니다.");
  if (value.reviewerSlug !== undefined && (typeof value.reviewerSlug !== "string" || !getDoctor(value.reviewerSlug))) errors.push("reviewerSlug 의료진이 없습니다.");
  for (const key of ["publishedAt", "updatedAt"]) {
    if (typeof value[key] !== "string" || !/^\d{4}-\d{2}-\d{2}T/.test(value[key] as string) || !Number.isFinite(Date.parse(value[key] as string))) errors.push(`${key} ISO 날짜가 필요합니다.`);
  }
  if (value.reviewedAt !== undefined && (typeof value.reviewedAt !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value.reviewedAt) || !Number.isFinite(Date.parse(value.reviewedAt)) || new Date(value.reviewedAt).toISOString().slice(0, 10) !== value.reviewedAt)) errors.push("reviewedAt 날짜가 올바르지 않습니다.");
  if (!Array.isArray(value.keywords) || !value.keywords.every(text)) errors.push("keywords 문자열 배열이 필요합니다.");
  if (value.highlights !== undefined && (!Array.isArray(value.highlights) || !value.highlights.every(text))) errors.push("highlights 문자열 배열이 필요합니다.");
  if (!Array.isArray(value.sections) || value.sections.length < 3 || !value.sections.every((s) => record(s) && text(s.heading) && Array.isArray(s.paragraphs) && s.paragraphs.length > 0 && s.paragraphs.every(text) && (s.image === undefined || image(s.image)))) errors.push("섹션은 3개 이상이며 제목과 문단, 올바른 이미지가 필요합니다.");
  if (!Array.isArray(value.faq) || !value.faq.every((f) => record(f) && text(f.q) && text(f.a))) errors.push("FAQ 형식이 올바르지 않습니다.");
  if (!Array.isArray(value.references) || !value.references.every((r) => record(r) && text(r.title) && (r.url === "" || safeUrl(r.url)))) errors.push("참고문헌 형식이 올바르지 않습니다.");
  if (value.heroImage !== undefined && !image(value.heroImage)) errors.push("대표 이미지 주소 또는 대체 텍스트가 올바르지 않습니다.");
  if (value.sourceBlogUrl !== undefined && !safeUrl(value.sourceBlogUrl)) errors.push("블로그 URL이 올바르지 않습니다.");
  // 모든 표시 문자열을 검사하여 제목 이외의 필드로 우회하지 못하게 한다.
  const strings: string[] = [];
  function collect(item: unknown) {
    if (typeof item === "string") strings.push(item);
    else if (Array.isArray(item)) item.forEach(collect);
    else if (record(item)) Object.values(item).forEach(collect);
  }
  collect(value);
  const content = strings.join("\n").replace(/\{\{price:[^}]*\}\}/g, "");
  if (/부가세\s*(면제|면세|없)|면세\s*(시술|진료)/.test(content)) errors.push("부가세 면제·면세 문구는 사용할 수 없습니다.");
  // "3원칙"·"1원장" 같은 낱말은 빼고 "30,000원으로"처럼 조사가 붙은 값은 잡는다(원내 rules.py RE_PRICE 와 같게)
  if (/\d[\d,]*\s*(만\s*)?원(?![칙장인리형래활점])/.test(content)) errors.push("가격 숫자 대신 가격 토큰을 사용하세요.");
  if (BANNED.some((word) => content.includes(word))) errors.push("사용할 수 없는 의료 광고 표현이 있습니다.");
  return errors;
}
export function isArticle(value: unknown): value is Omit<Article, "version"> {
  return validateArticle(value).length === 0;
}
