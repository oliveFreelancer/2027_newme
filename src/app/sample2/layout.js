import { ArrowUp } from "lucide-react";
import { SiteHeader } from "./_components/SiteHeader";
import { SiteFooter } from "./_components/SiteFooter";

/*
  sample2 공통 레이아웃 (메인·서브 모든 페이지)
  헤더 · 푸터 · 본문 바로가기 · 맨 위로 버튼
*/
export default function Sample2Layout({ children }) {
  return (
    <div className="min-h-dvh break-keep bg-white text-neutral-900">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded focus:bg-neutral-900 focus:px-4 focus:py-2 focus:text-white"
      >
        본문 바로가기
      </a>

      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />

      <a
        href="#main"
        aria-label="맨 위로"
        className="fixed right-4 bottom-4 z-30 flex size-12 items-center justify-center rounded-full bg-[#14463a] text-white shadow-lg lg:right-8 lg:bottom-8"
      >
        <ArrowUp className="size-5" />
      </a>
    </div>
  );
}
