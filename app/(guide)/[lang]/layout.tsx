import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RootShell, { rootMetadata } from "@/components/site/root-shell";
import { getGuideLanguageInfo, guideLanguages } from "@/lib/guide-i18n";

export const metadata: Metadata = rootMetadata;

export const dynamicParams = false;

export function generateStaticParams() {
  return guideLanguages.map(({ code }) => ({ lang: code }));
}

type Props = Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>;

export default async function GuideRootLayout({ children, params }: Props) {
  const { lang } = await params;
  const info = getGuideLanguageInfo(lang);
  if (!info) notFound();

  return <RootShell lang={info.htmlLang}>{children}</RootShell>;
}
