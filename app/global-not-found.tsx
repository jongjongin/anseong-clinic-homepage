import type { Metadata } from "next";
import NotFoundView from "@/components/site/not-found-view";
import RootShell, { rootMetadata } from "@/components/site/root-shell";

export const metadata: Metadata = {
  ...rootMetadata,
  title: "페이지를 찾을 수 없습니다 | 안성경희365한의원",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <RootShell lang="ko">
      <NotFoundView />
    </RootShell>
  );
}
