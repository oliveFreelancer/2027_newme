import localFont from "next/font/local";
import { SiteHeader } from "./_components/SiteHeader";
import { SiteFooter } from "./_components/SiteFooter";

// 마루부리 (sample3 에서만 사용)
const maruBuri = localFont({
  src: [
    { path: "../../../public/font/MaruBuri-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../../public/font/MaruBuri-Bold.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  fallback: ["serif"],
});

/*
  sample3 (병원 홈페이지) 공통 레이아웃
  헤더 · 푸터 · 본문 바로가기
  - 굵기: font-extralight(200) · font-normal(400) · font-bold(700)
    font-light(300) 는 가장 가까운 ExtraLight 로 보여요.
*/
export default function Sample3Layout({ children }) {
  return (
    <div className={`${maruBuri.className} min-h-dvh break-keep bg-white text-[#1f2d2b]`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded focus:bg-neutral-900 focus:px-4 focus:py-2 focus:text-white"
      >
        본문 바로가기
      </a>

      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}
