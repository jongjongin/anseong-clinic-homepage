import { getPublishedArticles } from "@/lib/articles";
import { articlePlainText } from "@/components/articles/article-text";
import {
  footerContent,
  heroContent,
  infoSectionContent,
} from "@/components/home/content";
import { doctors } from "@/lib/doctors";
import { guideLanguages } from "@/lib/guide-i18n";
import { servicePages } from "@/lib/service-pages";

export const revalidate = 3600;

const siteUrl = "https://anseong365.com";

export async function GET() {
  const articles = await getPublishedArticles();

  const hoursLines = heroContent.stats.map((stat) => {
    const note = stat.label === "365일 진료"
      ? "설·추석 전일과 당일 휴무"
      : stat.note.replace(/\n/g, " ");
    return `- ${stat.label}: ${stat.value.replace(/\n/g, " ")} (${note})`;
  });

  const mainPageLines = [
    `- [홈](${siteUrl}/): ${footerContent.clinicName}`,
    `- [진료 과목](${siteUrl}/services): 진료 과목 안내`,
    ...servicePages.map(
      (service) =>
        `- [${service.title}](${siteUrl}/services/${service.slug}): ${service.summary}`
    ),
    `- [시술·이벤트 안내](${siteUrl}/menu): 시술 및 이벤트 메뉴`,
    `- [피부 자가점검](${siteUrl}/skin-check): 피부 자가점검 안내`,
    `- [건강정보](${siteUrl}/blog): 건강정보 목록`,
    ...doctors.map(
      (doctor) =>
        `- [${doctor.name} ${doctor.role}](${siteUrl}/doctors/${doctor.slug}): ${doctor.summary}`
    ),
  ];

  const articleLines = articles.map(
    (article) =>
      `- [${articlePlainText(article.title)}](${siteUrl}/blog/${article.slug}): ${articlePlainText(article.summary)}`
  );

  const guideLines = guideLanguages.map(
    ({ code, label }) => `- ${label}: ${siteUrl}/${code}`
  );

  const lines = [
    `# ${footerContent.clinicName}`,
    "",
    "## 한의원 안내",
    `- 이름: ${footerContent.clinicName}`,
    `- 주소: ${infoSectionContent.address}`,
    `- 전화: ${infoSectionContent.contact}`,
    `- 주차: ${infoSectionContent.parking}`,
    "",
    "## 진료시간",
    ...hoursLines,
    "",
    "## 주요 페이지",
    ...mainPageLines,
    "",
    "## 외국어 안내",
    ...guideLines,
    "",
    `## 건강정보 (${articles.length}편)`,
    ...articleLines,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
