import type { Metadata } from "next";
import RootShell, { rootMetadata } from "@/components/site/root-shell";

export const metadata: Metadata = rootMetadata;

export default function SiteRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RootShell lang="ko">{children}</RootShell>;
}
