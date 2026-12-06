import type { Metadata } from "next";
import NotFoundView from "@/components/site/not-found-view";

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없습니다",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundView />;
}
