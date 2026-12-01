import { SITE, footerLinks } from "../_data/menus";

// sample2 공통 푸터 (메인·서브 모든 페이지)
export function SiteFooter() {
  return (
    <footer className="bg-[#333] py-12 text-neutral-300">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 lg:flex-row lg:items-end lg:gap-20 lg:px-10">
        <p className="shrink-0 text-2xl font-bold text-white">
          {SITE.name}
          <span className="block text-[10px] font-normal tracking-wide text-neutral-400">
            {SITE.nameEn}
          </span>
        </p>
        <div>
          <ul className="flex flex-wrap gap-6 text-white">
            {footerLinks.map((link, i) => (
              <li key={link.label}>
                <a href={link.href} className={i === 0 ? "font-bold" : ""}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          {/* globals.css 의 ul 초기화 때문에 ul 에 mb 를 주면 안 먹어서, 아래 요소에 mt */}
          <address className="mt-5 space-y-1.5 leading-relaxed not-italic">
            <p>
              Tel : 038-1022-3109
              <span className="mx-3 text-neutral-500">|</span> E-mail :
              mail@society.org
            </p>
            <p>
              상호명 : {SITE.name}
              <span className="mx-3 text-neutral-500">|</span> 대표자 : 김동희
              <span className="mx-3 text-neutral-500">|</span> 사업자등록번호 :
              32038-1022-3109
            </p>
            <p>세종특별자치시 분당시 192 선원7길, 460호 (우편번호: 304102)</p>
          </address>
          <p className="mt-3">
            COPYRIGHT © 2026 {SITE.nameEn} ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
